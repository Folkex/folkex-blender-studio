# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Read a solved North Passage volume and render synchronized, fixed-scale flow slices."""
import argparse
import json
from pathlib import Path
import subprocess

import cv2
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg
import numpy as np


def colors(stops):
    ramp = np.linspace(0, 1, 256)
    positions, rgb = zip(*stops)
    samples = np.array([list(bytes.fromhex(x)) for x in rgb])
    return np.array([np.interp(ramp, positions, s) for s in samples.T]).T.astype("uint8")


SPEED = colors([(0,"100f32"),(.18,"18386e"),(.26,"236293"),(.33,"258f9f"),(.4,"47bab1"),
                (.59,"a9d999"),(.78,"f3cb71"),(.92,"f58b45"),(1,"fff1c7")])
HEAT = colors([(0,"141b37"),(.035,"302859"),(.22,"914491"),(.47,"e5575f"),(.76,"f99e40"),(1,"fff2a2")])
SPIN = colors([(0,"4be2fa"),(.26,"2377b1"),(.5,"121e32"),(.74,"b05838"),(1,"ffc57b")])
INK = "#edf4fc"
MUTED = "#adc3d4"


def render(grid, output, regular, bold, still=67):
    report = json.loads((grid/"report.json").read_text())
    cfg = json.loads((grid/"grid.json").read_text())
    nz,ny,nx = cfg["shape"]
    dx = cfg["spacing"]
    tag = np.load(grid/"solid.npy",allow_pickle=False)
    top = np.any(tag==1,axis=1).T[::-1]
    ztemp, zspin = round(19/dx), round(14/dx)
    if not 0<=still<len(report):
        raise ValueError("Choose a frame in the simulation")
    output.mkdir(exist_ok=False, parents=True)
    canvas = Image.new("RGB",(1600,944),"#091322")
    draw=ImageDraw.Draw(canvas)
    fonts={}
    def text(x,y,t,n=20,col=INK,heavy=False):
        key = (n,heavy)
        if key not in fonts:
            fonts[key] = ImageFont.truetype(str(bold if heavy else regular),n)
        draw.text((x,y),t,font=fonts[key],fill=col,anchor="lt")
    def image(a,w,h,limits,palette,solid=None):
        f=cv2.resize(a.astype(np.float32),(w,h),interpolation=cv2.INTER_LINEAR)
        f=np.clip((f-limits[0])*(255/(limits[1]-limits[0])),0,255)
        rgb=palette[f.astype("uint8")]
        if solid is not None:
            mask=cv2.resize(solid.astype("uint8"),(w,h),interpolation=cv2.INTER_NEAREST)
            rgb[mask>0]=[230,239,242]
        return Image.fromarray(rgb)
    def legend(x,y,w,ramp,limits,unit):
        line=cv2.resize(ramp[None],(w,9))
        canvas.paste(Image.fromarray(line),(x,y))
        for i in range(5):
            value=limits[0]+(limits[1]-limits[0])*i/4
            text(x+i*w/4-(0 if i==0 else 9),y+18,str(round(value)),16,MUTED)
        text(x+w+29,y+7,unit,18,INK,True)
    text(40,27,"FOLKEX     /     NORTH PASSAGE                                      3D FLOW STUDY",17,"#93dfe0",True)
    text(40,62,"Airflow around the aircraft",38,INK,True)
    draw.line((40,122,1560,122),fill="#2f445a",width=2)
    text(40,150,"Air speed",24,INK,True)
    text(186,155,"Top view   /   body frame   /   airframe silhouette in white",18,MUTED)
    text(1000,150,"Exhaust temperature",23,INK,True)
    text(1000,186,"Cross-section about 4 m aft of the exits",17,MUTED)
    text(1000,553,"Streamwise vorticity",23,INK,True)
    text(1000,588,"Opposite rotation at the wing tips   /   z = 4 m",17,MUTED)
    legend(40,808,820,SPEED,(0,320),"m/s")
    legend(1000,485,474,HEAT,(0,800),"°C")
    legend(1000,880,474,SPIN,(-24,24),"1/s")
    text(40,870,f"{nx} × {ny} × {nz} cells     /     {dx:.3f} m spacing     /     24 snapshots per second",18,INK)
    text(40,904,"Illustrative numerical solution   ·   Fixed scales with clipped extremes   ·   Exploratory visualization",16,MUTED)
    header=canvas.copy()
    cmd=[imageio_ffmpeg.get_ffmpeg_exe(),"-n","-v","error","-f","rawvideo","-pix_fmt","rgb24","-video_size",
         "1600x944","-framerate","24","-i","pipe:0","-an","-c:v","libx264","-threads","5","-preset","veryfast",
         "-crf","15","-pix_fmt","yuv420p","-movflags","+faststart",str(output/"Fields.mp4")]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as video:
        for i in range(len(report)):
            f=np.load(grid/f"field-{i:04d}.npy",mmap_mode="r",allow_pickle=False)
            speed=np.linalg.norm(f[1:4,:,ny//2,:].astype("f"),axis=0)
            data=f[:,ztemp-1:ztemp+1].astype("f").mean(axis=1)
            temp=(data[4]+cfg["pressure_Pa"])/(287.05*data[0])-273.15
            u,v=f[1:3,zspin-1:zspin+1].astype("f").mean(axis=1)
            spin=(np.gradient(v,axis=1)-np.gradient(u,axis=0))/dx
            canvas=header.copy()
            draw=ImageDraw.Draw(canvas)
            text(1244,58,f"{i/24:05.2f} s",32,"#ffcb89",True)
            text(1408,67,f"Frame {i:03d}",20,MUTED)
            canvas.paste(image(speed.T[::-1],886,590,(0,320),SPEED,top),(40,198))
            canvas.paste(image(temp[3*ny//4:ny//4:-1,nx//4:3*nx//4],560,248,(0,800),HEAT),(1000,217))
            canvas.paste(image(spin[::-1],560,248,(-24,24),SPIN,tag[zspin,::-1,:]==1),(1000,620))
            if i==still:
                canvas.save(output/"Fields.png")
            video.stdin.write(canvas.tobytes())
        video.stdin.close()
        if video.wait():
            raise RuntimeError("The video encoder failed")


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    for name in ("grid","output","regular","bold"):
        p.add_argument(name,type=Path)
    p.add_argument("--still",type=int,default=67)
    render(**vars(p.parse_args()))
