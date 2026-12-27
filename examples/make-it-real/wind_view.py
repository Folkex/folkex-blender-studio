# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Offscreen ParaView view and editable state, with calibrated wind colours."""
import argparse
import json
from pathlib import Path

import paraview.simple as pv

p=argparse.ArgumentParser(description=__doc__)
p.add_argument("case",type=Path)
p.add_argument("folder",type=Path)
args=p.parse_args()
case=args.case.resolve()
out=args.folder.resolve()
out.mkdir(parents=True,exist_ok=False)
steps=json.loads((case/"config.json").read_text())["iterations"]
pv._DisableFirstRenderCameraReset()
def region(name):
    r=pv.OpenFOAMReader(FileName=str(case/"NorthPassage.foam"))
    r.MeshRegions=[name]
    r.CellArrays=["U","p","k"]
    r.UpdatePipeline(time=steps)
    return r
mesh=region("internalMesh")
land=region("patch/relief")
pv.GetAnimationScene().AnimationTime=steps
v=pv.CreateView("RenderView")
v.ViewTime=steps
v.ViewSize=[1760,1080]
v.OrientationAxesVisibility=0
v.UseColorPaletteForBackground=0
v.Background=[.035,.074,.13]
terrain=pv.Show(land,v)
pv.ColorBy(terrain,None)
terrain.DiffuseColor=[.32,.4,.48]
terrain.Ambient=.26
terrain.Diffuse=.8
terrain.Specular=.14
lut=pv.GetColorTransferFunction("U")
lut.RGBPoints=[0,.21,.36,.8,4,.04,.67,.87,8,.19,1,.88,12,.98,.84,.36,18,1,.36,.12,24,.98,.15,.08]
lut.ColorSpace="RGB"
lut.AutomaticRescaleRangeMode="Never"
lut.RescaleTransferFunction(0,24)
for index,h in enumerate([275,410,560,690]):
    trace=pv.StreamTracer(Input=mesh,SeedType="Line")
    trace.Vectors=["POINTS","U"]
    trace.SeedType.Point1=[-1830,-905,h]
    trace.SeedType.Point2=[-1830,3280,h]
    trace.SeedType.Resolution=33
    trace.IntegrationDirection="FORWARD"
    trace.MaximumStreamlineLength=5600.
    trace.MaximumSteps=800
    trace.UpdatePipeline(time=steps)
    print(h,trace.GetDataInformation().GetNumberOfPoints(),flush=True)
    tubes=pv.Tube(Input=trace)
    tubes.Radius=3.4
    tubes.NumberofSides=7
    t=pv.Show(tubes,v)
    pv.ColorBy(t,("POINTS","U","Magnitude"))
    t.LookupTable=lut
    t.Ambient=.65
    t.Diffuse=.45
    t.SetScalarBarVisibility(v,True)
bar=pv.GetScalarBar(lut,v)
bar.Title="Wind speed"
bar.ComponentTitle="m/s"
bar.Orientation="Horizontal"
bar.WindowLocation="Any Location"
bar.Position=[.32,.036]
bar.ScalarBarLength=.36
bar.LabelFontSize=17
bar.TitleFontSize=18
bar.TitleColor=[.95,.98,1.]
bar.LabelColor=[.8,.88,.94]
v.CameraParallelProjection=1
v.CameraPosition=[2490,-5970,5670]
v.CameraFocalPoint=[0,1180,375]
v.CameraViewUp=[0,0,1]
v.CameraParallelScale=2260
pv.Render(v)
pv.SaveScreenshot(str(out/"Wind.png"),v,ImageResolution=[1760,1080])
pv.SaveState(str(out/"NorthPassage.pvsm"))
