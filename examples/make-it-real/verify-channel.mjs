// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Run with the pinned example version of Three.js from the local Node installation.
import assert from "node:assert/strict";
import * as T from "three";
import {aircraft} from "./plane.mjs";
import {jetTrim} from "./trim-data.mjs";
import {driver} from "./track.mjs";
import {trim} from "../../skills/folkex-blender-studio/scripts/trim.mjs";
import {quayAccess,streetPlan} from "../../skills/folkex-blender-studio/scripts/waterfront.mjs";
import {plotProfile,skyline,districtPlan,crossing,signalGallery,bankProfile} from "../../skills/folkex-blender-studio/scripts/harbour.mjs";

const jet=aircraft();
trim(T,jet,jetTrim);
const {pose}=driver(),box=new T.Box3(),{lots}=districtPlan();
assert.equal(lots.length,169);
assert.equal(lots.filter(l=>skyline(l,"districts").landmark).length,3);
const access=quayAccess(lots.map(plotProfile));
assert.equal(new Set(access.routes.map(p=>p.side)).size,2);
for(const p of access.routes){
  assert.ok(streetPlan(p.side).trees.every(([,z])=>Math.abs(z-p.along)>2.6));
  assert.ok([404,740,1076].every(d=>Math.abs(d+p.along)>10));
}
for(const [x,y,z,w] of [...access.stone,...access.plants]){
  assert.ok(Math.abs(x)-w/2>54&& (Math.abs(x)+w/2<=59.6||Math.abs(x)-w/2>=68.85));
}
console.log(JSON.stringify({routes:access.routes.length,kerbs:access.cuts.length}));
const water=bankProfile(lots,18,54,"districts",5);
let profiles=0;
for(const lot of lots){
  const sections=skyline(lot,"districts").sections;
  for(const p of sections){
    assert.ok(p.h>0&&p.w>0&&p.l>0&&Math.abs(p.x)-p.w/2>=54);
    const col=Math.round((-p.z-292)*64/56);
    const row=(lot.x<0?0:5)+lot.row;
    const expected=Math.min(255,Math.round((p.y+p.h*.5)*.78));
    assert.ok(water.pixels[(row*water.width+col)*4]>=expected);
    profiles++;
  }
}
console.log(JSON.stringify({plots:lots.length,squares:180-lots.length,profiles}));
const side=Math.min(...lots.flatMap(l=>{
  const {sections,landmark}=skyline(l,"districts");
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
