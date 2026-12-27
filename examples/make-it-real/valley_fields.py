# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Synchronized wind and moving-pressure diagnostics, in plan view."""
import argparse
import json
from pathlib import Path
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont


def chart(case,weather,sea,channel,out,regular,bold):
    out.mkdir(exist_ok=False,parents=True)
    air=np.load(weather/"wind.npy",allow_pickle=False)
    height=np.load(case/"ground.npy",allow_pickle=False)
    path=np.array(json.loads((weather/"track.json").read_text()))
    info=json.loads((sea/"response.json").read_text())["values"]
    c=np.array(Image.open(channel))
    nx,ny=880,328
    east,north=np.mgrid[0:ny,0:nx].astype("f")*3.
    east-=492
    north-=260
    imu=lambda a,x,y:cv2.remap(a.astype("f"),x,y,cv2.INTER_LINEAR)
    field=imu(air[0],(east+1920)/40-.5,(north+960)/40-.5)
    hill=imu(height,(east+1920)/40,(north+960)/40)
    bed=imu(c,(east+2560)/5,(3800-north)/5)*1536/65535-24
    shade=np.clip(.54-.24*np.gradient(hill,axis=1)+.26*np.gradient(hill,axis=0),0,1)
    def ramp(colors):
        xs,values=zip(*colors)
        return np.array([np.interp(np.linspace(0,1,256),xs,a) for a in zip(*values)],'u1').T.copy()
    jet=ramp([(0,(15,34,71)),(.22,(25,97,148)),(.46,(50,188,183)),(.72,(214,217,128)),(1,(255,141,69))])
    water=ramp([(0,(65,201,255)),(.32,(45,94,169)),(.5,(12,30,51)),(.7,(177,86,59)),(1,(255,199,122))])
    ws=np.linalg.norm(field[:,:,:3],axis=-1)
    back=(jet[(255*ws/14).clip(0,255).astype('u1')]*(.58+.48*shade[:,:,None])).astype('u1')
    land=(np.array([48,64,81])*(.36+.86*shade[:,:,None])).astype('u1')
    topo=bed>0
    frame=Image.new("RGB",(1920,520),"#091422")
    d=ImageDraw.Draw(frame)
    def text(draw,x,y,s,size=21,color="#AFC7DA",strong=False):
        draw.text((x,y),s,fill=color,font=fonts[(size,strong)],anchor="lt")
    fonts={(p,v):ImageFont.truetype(str(bold if v else regular),p) for p,v in [(29,True),(21,False),(17,False),(23,True)]}
    text(d,40,20,"Wind around the ridges",29,"#ECF4FF",True)
    text(d,1000,20,"Water response to aircraft pressure",29,"#ECF4FF",True)
    text(d,40,62,"OpenFOAM    /    First layer above terrain    /    White marker follows flight",17)
    text(d,1000,62,"Linear gravity waves    /    Assumed 98 kN load    /    Colour shows displacement",17)
    for x,r,values,unit in [(40,jet,["0","3.5","7","10.5","14+"],"m/s"),(1000,water,["-45","-22.5","0","+22.5","+45"],"µm")]:
        frame.paste(Image.fromarray(r[None,:,:]).resize((718,10)),(x,450))
        for i,s in enumerate(values):
            text(d,x+int(i*179.5)-i*4,475,s,17)
        text(d,x+767,449,unit,23,"#EBF7FF",True)
    def marker(img,t):
        x=int((80+102*t+260)/3)
        y=int((72*np.sin(t*.425)+492)/3)
        for w,r in [(3,(8,20,38)),(1,(255,255,255))]:
            cv2.circle(img,(x,y),13,r,w,cv2.LINE_AA)
        cv2.fillPoly(img,[np.int32([[x+8,y],[x-6,y+5],[x-3,y],[x-6,y-5]])],(255,255,255),cv2.LINE_AA)
    rng=np.random.default_rng(29)
    points=rng.random((700,2))*[nx,ny]
    cmd=[imageio_ffmpeg.get_ffmpeg_exe(),"-v","error","-n","-f","rawvideo","-s","1920x520","-pix_fmt","rgb24","-r","24","-i","-",
         "-an","-c:v","libx264","-threads","4","-preset","veryfast","-crf","15","-pix_fmt","yuv420p","-movflags","+faststart",str(out/"Fields.mp4")]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as ff:
        for i in range(480):
            a=frame.copy()
            left=back.copy()
            ij=points.astype(int)
            step=field[ij[:,1],ij[:,0],:2][:,::-1]/72.
            for pt,end in zip(ij,(points+step*95).astype(int)):
                cv2.line(left,tuple(pt),tuple(end),(167,223,235),1,cv2.LINE_AA)
            points=(points+step)%[nx,ny]
            wave=np.fromfile(sea/f"wave-{i:03d}.rgba",dtype="u1").reshape(576,192,4)
            response=(imu(wave[:,:,2],(east+768)/8,(3328-north)/8)-128)*2
            right=water[(127.5+response*127.5/45).clip(0,255).astype("u1")]
            right[topo]=land[topo]
            marker(left,i/24)
            marker(right,i/24)
            a.paste(Image.fromarray(left),(40,99));a.paste(Image.fromarray(right),(1000,99))
            draw=ImageDraw.Draw(a)
            text(draw,605,24,f"At aircraft   {np.linalg.norm(path[i]):.2f} m/s",23,"#83E2E3",True)
            text(draw,1613,24,f"Peak   {info[i][2]*1000:.1f} µm",23,"#FFBD7D",True)
            if i==223:
                a.save(out/"Fields.png")
            ff.stdin.write(a.tobytes())
        ff.stdin.close()
        if ff.wait():
            raise RuntimeError("Check output video")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    for item in ("case","weather","sea","channel","out","regular","bold"):
        parser.add_argument(item,type=Path)
    chart(**vars(parser.parse_args()))
