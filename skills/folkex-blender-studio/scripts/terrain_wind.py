# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Build a terrain-following, steady neutral-wind OpenFOAM case for North Passage."""
import argparse
import json
import os
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image

NX, NY, NZ = 96, 108, 22
X, Y, TOP = -1920., -960., 1740.
DX = 40.
BOUNDS = (X, Y, X+NX*DX, Y+NY*DX)


def header(name, kind="dictionary"):
    return f"FoamFile\n{{\nversion 2.0;\nformat ascii;\nclass {kind};\nobject {name};\n}}\n"


def load_height(source):
    a = np.asarray(Image.open(source))
    if a.ndim == 3 and np.array_equal(a[:,:,0], a[:,:,1]) and np.array_equal(a[:,:,1], a[:,:,2]):
        a = a[:,:,0]
    if a.shape != (1024, 1024) or a.dtype not in (np.uint8, np.uint16):
        raise ValueError("Use the registered North Passage 1024 square gray Gaea export")
    z = a.astype(float) * (1536 / np.iinfo(a.dtype).max) - 24
    if not (400 < z.max() < 1200 and z[760,512] < 0):
        raise ValueError("Verify the source, channel position, orientation and vertical scale")
    return z


def sample(a, x, y):
    u = np.clip((x+2560)/5, 0, 1022.99)
    v = np.clip((3800-y)/5, 0, 1022.99)
    i, j = u.astype(int), v.astype(int)
    s, t = u-i, v-j
    return (1-t)*((1-s)*a[j,i]+s*a[j,i+1])+t*((1-s)*a[j+1,i]+s*a[j+1,i+1])


def ground(a):
    x,y = np.meshgrid(X+np.arange(NX+1)*DX, Y+np.arange(NY+1)*DX)
    h = sample(a,x,y).clip(0)
    for _ in range(6):
        f = np.pad(h,1,mode="edge")
        h = (4*h + f[1:-1,2:] + f[1:-1,:-2] + f[2:,1:-1] + f[:-2,1:-1])/8
    return h


def write_case(out, a, wind=9.0, steps=220):
    if not 1 <= wind <= 20 or not 1 <= steps <= 1000:
        raise ValueError("Check speed and iteration budget")
    out.mkdir(parents=True,exist_ok=False)
    for sub in ("0","system","constant"):
        (out/sub).mkdir()
    def put(name, body, kind="dictionary"):
        (out/name).write_text(header(Path(name).name,kind)+body+"\n",encoding="ascii")
    x,y,r,s=BOUNDS
    put("system/blockMeshDict", f"""scale 1;
vertices (({x} {y} 0) ({r} {y} 0) ({r} {s} 0) ({x} {s} 0)
 ({x} {y} {TOP}) ({r} {y} {TOP}) ({r} {s} {TOP}) ({x} {s} {TOP}));
blocks (hex (0 1 2 3 4 5 6 7) ({NX} {NY} {NZ}) simpleGrading (1 1 8));
edges ();
boundary
(
 windward {{type patch; faces ((0 4 7 3));}}
 leeward {{type patch; faces ((1 2 6 5));}}
 sides {{type patch; faces ((0 1 5 4)(3 7 6 2));}}
 sky {{type patch; faces ((4 5 6 7));}}
 relief {{type wall; faces ((0 3 2 1));}}
);
mergePatchPairs ();""")
    put("system/controlDict",f"""application simpleFoam;
startFrom startTime; startTime 0; stopAt endTime; endTime {steps};
deltaT 1; writeControl timeStep; writeInterval {steps}; purgeWrite 0;
writeFormat ascii; writePrecision 9; writeCompression off;
timeFormat general; timePrecision 6; runTimeModifiable false;""")
    put("system/fvSchemes","""ddtSchemes {default steadyState;}
gradSchemes {default cellLimited Gauss linear 1;}
divSchemes {
 default none;
 div(phi,U) bounded Gauss upwind;
 div(phi,k) bounded Gauss upwind;
 div(phi,epsilon) bounded Gauss upwind;
 div((nuEff*dev2(T(grad(U))))) Gauss linear;
}
laplacianSchemes {default Gauss linear limited 0.5;}
interpolationSchemes {default linear;}
snGradSchemes {default limited 0.5;}
wallDist {method meshWave;}""")
    put("system/fvSolution", """solvers
{
 p {solver GAMG; tolerance 1e-7; relTol 0.05; smoother GaussSeidel;}
 "(U|k|epsilon)" {solver smoothSolver; smoother symGaussSeidel; tolerance 1e-7; relTol 0.1;}
}
SIMPLE {nNonOrthogonalCorrectors 1; consistent no;}
relaxationFactors {fields {p 0.25;} equations {U 0.64; k 0.55; epsilon 0.55;}}""")
    put("constant/transportProperties","transportModel Newtonian;\nnu [0 2 -1 0 0 0 0] 1.5e-05;")
    put("constant/turbulenceProperties","simulationType RAS;\nRAS {RASModel kEpsilon; turbulence on; printCoeffs on;}")
    for name,dim,value,wall in [
        ("U","1 -1",f"({wind} 0 0)","noSlip"),
        ("p","2 -2","0","zeroGradient"),
        ("k","2 -2","0.8","kqRWallFunction"),
        ("epsilon","2 -3","0.006","epsilonWallFunction"),
        ("nut","2 -1","0","nutkWallFunction")]:
        inlet = f"fixedValue; value uniform {value}"
        outlet = f"inletOutlet; inletValue uniform {value}; value uniform {value}"
        if name=="p":
            inlet,outlet="zeroGradient","fixedValue; value uniform 0"
        if name=="nut":
            inlet=outlet="calculated; value uniform 0"
        if "WallFunction" in wall:
            wall+=f"; value uniform {value}"
        put("0/"+name,f"""dimensions [0 {dim} 0 0 0 0];
internalField uniform {value};
boundaryField
{{
 windward {{type {inlet};}}
 leeward {{type {outlet};}}
 sides {{type slip;}}
 sky {{type slip;}}
 relief {{type {wall};}}
}}""","volVectorField" if name=="U" else "volScalarField")
    np.save(out/"ground.npy",ground(a))
    np.rint((a+24)*255/1536).clip(0,255).astype("u1").tofile(out/"relief.u8")
    (out/"NorthPassage.foam").touch()
    (out/"config.json").write_text(json.dumps(dict(wind=wind,iterations=steps,shape=[NZ,NY,NX],
        axes=["east","north","up"],bounds=BOUNDS,top=TOP),indent=2))


def warp(out):
    path=out/"constant/polyMesh/points"
    data=path.read_text()
    begin=data.index("(",data.index("}"))
    end=data.rindex(")")
    pts=np.fromstring(data[begin+1:end].replace("("," ").replace(")"," "),sep=" ").reshape(-1,3)
    x,y,z=pts.T
    if len(pts)!=(NX+1)*(NY+1)*(NZ+1) or not np.allclose(np.sort(np.unique(z))[[0,-1]],[0,TOP]):
        raise ValueError("Unexpected blockMesh topology")
    h=np.load(out/"ground.npy",allow_pickle=False)
    base=h[np.rint((y-Y)/DX).astype(int),np.rint((x-X)/DX).astype(int)]
    np.save(out/"eta.npy",np.unique(z)/TOP)
    z[:]=base+(1-base/TOP)*z
    body="\n".join("(%g %g %.8f)"%tuple(p) for p in pts)
    path.write_text(data[:begin+1]+"\n"+body+"\n"+data[end:],encoding="ascii")


def run(out,root,mpi):
    root=root.resolve()
    binary=root/"platforms/win64MingwDPInt32Opt/bin"
    env=dict(os.environ,WM_PROJECT="OpenFOAM",WM_PROJECT_VERSION="v2512",WM_PROJECT_DIR=str(root),
             FOAM_ETC=str(root/"etc"))
    env["PATH"]=os.pathsep.join([str(binary),str(mpi.resolve()),env["PATH"]])
    for exe in ("blockMesh","checkMesh","simpleFoam"):
        log=out/(exe+".log")
        with log.open("xb") as file:
            subprocess.run([str(binary/(exe+".exe"))],cwd=out,env=env,stdout=file,stderr=subprocess.STDOUT,check=True)
        if exe=="blockMesh":
            warp(out)
        if exe=="checkMesh" and "Mesh OK." not in log.read_text(errors="replace"):
            raise ValueError("Inspect checkMesh.log before proceeding")


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    for key in ("height","out","root","mpi"):
        p.add_argument(key,type=Path)
    p.add_argument("--wind",type=float,default=9.)
    p.add_argument("--steps",type=int,default=220)
    p.add_argument("--pvpython",type=Path,help="Trusted ParaView executable for automatic sampling")
    p.add_argument("--weather",type=Path,help="Fresh folder for sampled fields")
    args=p.parse_args()
    if bool(args.pvpython)!=bool(args.weather):
        p.error("Use both --pvpython and --weather, or neither")
    if args.pvpython and (not args.pvpython.is_file() or args.pvpython.name.lower()!="pvpython.exe"):
        p.error("Provide the full path to pvpython.exe")
    write_case(args.out,load_height(args.height),args.wind,args.steps)
    run(args.out,args.root,args.mpi)
    if args.pvpython:
        subprocess.run([str(args.pvpython.resolve()),"--force-offscreen-rendering",
                        str(Path(__file__).resolve().with_name("terrain_fields.py")),
                        str(args.out.resolve()),str(args.weather.resolve())],check=True)
