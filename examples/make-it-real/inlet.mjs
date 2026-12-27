// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
const rnd=new Float32Array(65536);
let seed=352;
for(let i=0;i<rnd.length;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  rnd[i]=seed/4294967296;
}
function sample(x,y) {return rnd[(x&255)+((y&255)<<8)];}
function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y);
  let a=x-u,b=y-v;
  a=a*a*(3-2*a); b=b*b*(3-2*b);
  return (1-b)*((1-a)*sample(u,v)+a*sample(u+1,v))+b*((1-a)*sample(u,v+1)+a*sample(u+1,v+1));
}
function channel(z){return 112*Math.sin(z*.006)+73*Math.sin(z*.013);}
function baseHeight(x,z){
  const edge=Math.abs(x-channel(z));
  const coast=180+135*noise(x*.003,z*.005);
  const a=Math.max(0,edge-coast+54*(noise(x*.022,z*.013)-.5)+16*(noise(x*.074,z*.056)-.5));
  let u=x*.00151+15,v=z*.00151+22;
  u+=noise(u*1.9,v)*.34;
  v+=noise(u,v*1.9)*.31;
  let h=0,w=1,amp=.54;
  for(let i=0;i<9;i++){
    let ridge=1-Math.abs(2*noise(u,v)-1);
    ridge=ridge*ridge*w;
    w=Math.min(1,ridge*1.8+.23);
    h+=amp*ridge;
    amp*=.508;
    const t=u; u=1.59*t-1.275*v; v=1.275*t+1.59*v;
  }
  const barrier=.19*Math.min(1,Math.max(0,(-z-3400)/1600));
  const folds=(noise(x*.024,z*.027)-.5)*19+(noise(x*.094,z*.09)-.5)*7;
  return -16+Math.min(1,a/125)*18+Math.min(1,a/55)*folds+(1-Math.exp(-a/1240)+barrier)*(.26+h*1.37)*655;
}
export {baseHeight,channel,noise,rnd};
