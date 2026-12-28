# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Build an offline exposure comparison from one Folkex mosaic pair."""

import argparse
import base64
import json
from pathlib import Path

import numpy as np

PAGE = """<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Latitude · Exposure viewer</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;padding:22px 16px 30px;max-width:1200px;font:16px/1.5 "Segoe UI",system-ui,sans-serif;background:#09141f;color:#fffcf2}
header,.row,nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{letter-spacing:.14em;font-weight:600;font-size:12px;color:#accde1;border-bottom:1px solid #354654;padding-bottom:12px}header b{color:#ffcc86}
h1{font:clamp(30px,4.4vw,57px)/1.1 Georgia,serif;margin:20px 0 10px}
p{margin:8px 0 16px;color:#b9cedb;max-width:84ch}
figure{margin:0;position:relative;line-height:0;overflow:hidden;border-radius:10px}
canvas{width:100%;height:auto}figure b{font-size:clamp(12px,1.45vw,16px);line-height:1.1;position:absolute;left:1.5%;top:3%;background:#09141fd9;padding:7px 12px;border-radius:4px;color:#d7ebff;pointer-events:none}
figure b+b{left:auto;right:1.5%;color:#ffd097}
#handle{position:absolute;top:0;bottom:0;background:#ffe2ae;box-shadow:0 0 6px #09141f;width:2px;pointer-events:none}
#handle:before{content:'↔';font-size:21px;color:#0f1a27;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:grid;place-items:center;width:35px;height:35px;border-radius:50%;background:#ffe2ae}
#cut{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:none}
figure:focus-within{outline:2px solid #ffd097}
.row{margin:18px 0 12px;background:#112534;padding:12px;border-radius:8px}
#ev{flex:1;min-width:80px;accent-color:#ffd097}
output{font-weight:600;font-variant-numeric:tabular-nums;min-width:75px;text-align:right;color:#ffdbab}
button{border:1px solid #345367;background:#112534;color:#e9f5fc;padding:7px 14px;border-radius:7px;font:inherit;cursor:pointer}
button[aria-pressed=true]{color:#0c1925;background:#ffcd88}
nav{justify-content:flex-start;gap:7px}small{color:#9fb7c9;font-size:14px}
@media(max-width:550px){.row{gap:5px;font-size:14px}button{font-size:13px;padding:6px 8px}figure b{padding:5px}header{font-size:10px}}
</style>
<header><b>FOLKEX STUDIO</b><span>MAKE IT REAL &nbsp; / &nbsp; LATITUDE</span></header>
<h1>What survives the exposure?</h1>
<p>Slide across the frame to compare the two readings. Lower the print exposure to look inside bright reflections. Both sides use the same film curve.</p>
<figure><canvas id="screen"></canvas><b>Long only</b><b>Dual exposure</b><div id="handle"></div>
<input id="cut" aria-label="Reveal the long exposure" type="range" min="0" max="1000" value="500"></figure>
<div class="row"><label for="ev">Print exposure</label><input id="ev" type="range" min="-7" max="3" value="-2" step="0.25"><output id="meter" for="ev"></output></div>
<nav><button data-ev="-6">Reflections</button><button data-ev="-4">Highlights</button><button data-ev="-2">Sky</button><button data-ev="0">Normal</button><button data-ev="2">Shadows</button></nav>
<p id="spec"></p>
<small>Developed locally from two embedded 14-bit RGGB arrays. Exposure here changes the print after capture. No new light is sampled. This interactive preview uses SDR.</small>
<script>
'use strict';
const [w,h,ratio,black,white] = METADATA;
const unpack=s=>new Uint16Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const a=unpack('RAW_LONG'), b=unpack('RAW_SHORT'), n=w*h;
const $=k=>document.getElementById(k),canvas=$('screen'),slider=$('ev'),cut=$('cut');
canvas.width=w;canvas.height=h;
const ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h);
const raw=new Float32Array(n),merged=new Float32Array(n);
for(let i=0;i<n;i++){
 const x=Math.max(0,a[i]-black)/(white-black),y=ratio*Math.max(0,b[i]-black)/(white-black);
 const t=Math.min(1,Math.max(0,(x-.71)/.24));
 raw[i]=x;merged[i]=x+t*t*(3-2*t)*(y-x);
}
function interpolate(s){
 const result=new Float32Array(3*n);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const p=y*w+x,i=3*p;
  const l=x?p-1:p+1,r=x<w-1?p+1:p-1,u=y?-w:w,d=y<h-1?w:-w;
  const horizontal=(s[l]+s[r])*.5,vertical=(s[p+u]+s[p+d])*.5,odd=y%2;
  if(odd===x%2){
   result[i+odd*2]=s[p]; result[i+1]=(horizontal+vertical)*.5;
   result[i+2-odd*2]=(s[l+u]+s[r+u]+s[l+d]+s[r+d])*.25;
  }else{
   result[i+1]=s[p]; result[i+odd*2]=horizontal;result[i+2-odd*2]=vertical;
  }
 }
 return result;
}
const left=interpolate(raw),right=interpolate(merged),cache=[new Uint8ClampedArray(4*n),new Uint8ClampedArray(4*n)];
const lut=[0,1,2].map((k)=>Uint8ClampedArray.from({length:65536},(_,i)=>{
 const stops=i/2048-20;
 return 255*([.009,.014,.029][k]+[.984,.977,.957][k]/(1+Math.exp(-(stops+[.057,0,-.032][k]-.44)*[.675,.661,.625][k])));
}));
const log=Float32Array.from({length:65536},(_,i)=>2048*(Math.log2(Math.max(1e-9,i/65535)/.18)+20));
function develop(src,dst,ev){
 const scale=2**ev;
 for(let p=0;p<n;p++){
  const i=p*3,j=p*4,y=(.2126*src[i]+.7152*src[i+1]+.0722*src[i+2])*scale;
  const bleach=.045+.48*y/(y+5);
  for(let k=0;k<3;k++){
   const x=src[i+k]*scale*(1-bleach)+bleach*y;
   const index=x<1?log[Math.round(x*65535)]:2048*(Math.log2(x/.18)+20);
   dst[j+k]=lut[k][Math.max(0,Math.min(65535,Math.round(index)))];
  }
  dst[j+3]=255;
 }
}
function show(){
 const x=Math.round(w*cut.value/1000);
 im.data.set(cache[1]);
 for(let y=0;y<h;y++)im.data.set(cache[0].subarray(4*y*w,4*(y*w+x)),4*y*w);
 ctx.putImageData(im,0,0);$('handle').style.left=(cut.value/10)+'%';
}
function refresh(){
 const v=Number(slider.value);
 $('meter').value=(v>0?'+':'')+v.toFixed(2)+' EV';
 for(const btn of document.querySelectorAll('button'))btn.setAttribute('aria-pressed',Number(btn.dataset.ev)===v);
 develop(left,cache[0],v);develop(right,cache[1],v);show();
}
let queued=0;
slider.oninput=()=>{cancelAnimationFrame(queued);queued=requestAnimationFrame(refresh)};
cut.oninput=show;
for(const btn of document.querySelectorAll('button'))btn.onclick=()=>{slider.value=btn.dataset.ev;refresh()};
$('spec').textContent=w+' × '+h+'   /   '+Math.log2(ratio).toFixed(2)+' stops between captures   /   '+n.toLocaleString('en-US')+' photosites';
refresh();
</script></html>
"""


def build(path, dest):
    with np.load(path, allow_pickle=False) as z:
        a, b = z["long"], z["short"]
        ratio, black, white = (float(z[key]) for key in ("ratio", "black", "white"))
        if (
            a.shape != b.shape
            or a.ndim != 2
            or min(a.shape) < 4
            or any(k % 2 for k in a.shape)
            or a.dtype != np.uint16
            or b.dtype != np.uint16
            or not 2 <= ratio <= 512
            or (black, white) != (512, 16383)
            or str(z["cfa"]) != "RGGB"
        ):
            raise ValueError("Expected two Folkex RGGB planes")

        def encode(x):
            return base64.b64encode(x.astype("<u2").tobytes()).decode("ascii")

        meta = json.dumps([*a.shape[::-1], ratio, black, white])
        html = (
            PAGE.replace("METADATA", meta)
            .replace("RAW_LONG", encode(a))
            .replace("RAW_SHORT", encode(b))
        )
        with dest.open("x", encoding="utf-8") as out:
            out.write(html)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mosaic", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(args.mosaic, args.output)
