// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Run with the pinned example version of Three.js from the local Node installation.
import assert from "node:assert/strict";
import * as T from "three";
import {aircraft} from "./plane.mjs";
import {jetTrim} from "./trim-data.mjs";
import {driver} from "./track.mjs";
import {trim} from "../../skills/folkex-blender-studio/scripts/trim.mjs";
import {skyline,districtPlan,crossing,signalGallery} from "../../skills/folkex-blender-studio/scripts/harbour.mjs";

const jet=aircraft();
trim(T,jet,jetTrim);
const {pose}=driver(),box=new T.Box3(),{lots}=districtPlan();
const side=Math.min(...lots.flatMap(l=>{
  const {sections,landmark}=skyline(l,"beacon");
  const widths=sections.map(p=>Math.abs(p.x)-p.w/2);
  if(landmark&&l.zone==="business"){
    const {ribs,lantern}=signalGallery(sections[1]);
    for(const [x,,,w,h,,a=0] of [...ribs,...lantern])
      widths.push(Math.abs(x)-.5*(w*Math.abs(Math.cos(a))+h*Math.abs(Math.sin(a))));
  }
  return widths;
}));
const gates=[-404,-740,-1076].map((z,i)=>{
  const {frame,cables}=crossing(i,z);
  const upper=([,y,,w,h,,r=0])=>y+.5*(w*Math.abs(Math.sin(r))+h*Math.abs(Math.cos(r)));
  return {z,top:Math.max(7,...[...frame,...cables].map(upper)),seen:0,min:Infinity};
});
// The conditioned bank stays outside the 43 m channel on the approach.
// Compare the full aircraft box against that limit as well as the buildings.
let inletGap=Infinity;
let gap=Infinity;
for(let i=0;i<480;i++){
  const p=pose(i/24),{t}=p;
  jet.position.set(11*Math.sin(t*.91)+p.x*2.6,39+7*Math.sin(.68*t)+Math.max(0,t-13)*7,-p.d*3.23);
  jet.rotation.set(.04,-.103*Math.cos(t*.91),.35*Math.sin(t*.91)-.2*p.steer);
  box.setFromObject(jet,true);
  if(box.max.z>=-275)inletGap=Math.min(inletGap,43-Math.max(-box.min.x,box.max.x));
  gap=Math.min(gap,side-Math.max(-box.min.x,box.max.x));
  for(const b of gates)if(box.min.z<=b.z+6&&box.max.z>=b.z-6){
    b.seen++;b.min=Math.min(b.min,box.min.y-b.top);
  }
}
assert.ok(inletGap>0&&Number.isFinite(inletGap));
assert.ok(gap>0&&gates.every(b=>b.seen&&b.min>0));
console.log({gap,inletGap,gates});
