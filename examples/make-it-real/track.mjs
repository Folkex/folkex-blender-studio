// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Deterministic input tape. Visual settings never enter this module.
export const center=d=>12*Math.sin(.024*d)+5*Math.sin(.043*d);
export const slope=d=>.288*Math.cos(.024*d)+.215*Math.cos(.043*d);
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const fresh=()=>({d:0,t:0,speed:26,x:0,steer:0,slip:0,contacts:0});
export function advance(p,dt,gas,steer){
  if(p.t>=20)return;
  dt=Math.min(dt,20-p.t);
  p.speed=clamp(p.speed+(gas*12+(26-p.speed)*.35)*dt,0,48);
  p.t+=dt;p.d+=dt*p.speed;
  p.steer+=(steer-p.steer)*(1-Math.exp(-6*dt));
  p.x+=p.steer*p.speed*dt*.41;
  p.slip=Math.min(1,Math.abs(p.steer)*.75+Math.max(0,-gas)*.6+Math.abs(slope(p.d))*.44);
  if(Math.abs(p.x)>4.4){
    p.x=Math.sign(p.x)*4.4;p.speed*=.76;p.steer=0;p.contacts++;
  }
}
export function tape(){
  const p=fresh(),frames=[{...p}];
  for(let i=0;i<1200;i++){
    const target=1.4*Math.sin(p.t*1.5);
    advance(p,1/60,.16,clamp((target-p.x)*.5,-1,1));
    frames.push({...p});
  }
  return t=>frames[clamp(Math.round(t*60),0,1200)];
}
export function driver(){
  let p=fresh();
  return {pose:tape(),reset:()=>{p=fresh()},player:()=>p,step(dt,keys){
    advance(p,dt,Number(keys.has("ArrowUp"))-Number(keys.has("ArrowDown")),
      Number(keys.has("ArrowRight"))-Number(keys.has("ArrowLeft")));
  }};
}
export function random(seed){
  return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
}
