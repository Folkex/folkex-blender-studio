// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {lane} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("port traffic stays on the quays and launches clear the pylons",()=>{
  for(let i=0;i<46;i++)for(let t=0;t<20;t+=.5){
    const [x,,z]=lane(t,i);assert.ok(Math.abs(x)>60&&Math.abs(x)<68&&z<=-322&&z>=-1274);
    assert.ok(Math.abs(lane(t,i,true)[0])<=36);
    assert.deepEqual(lane(t,i,true),lane(t,i,true));
  }
});

import {streetPlan} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("promenade planting and lamps leave bridge crossings clear",()=>{
  for(const side of [-1,1]){
    const p=streetPlan(side);
    assert.ok(p.trees.length>40&&p.lights.length>20&&p.stops.length>2);
    for(const [x,z] of [...p.trees,...p.lights,...p.rails]){
      assert.ok(x*side>=54&&x*side<59);
      for(const d of [404,740,1076])assert.ok(Math.abs(-z-d)>=10);
    }
  }
});

import {bridgeDeck} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("Bridge rails and kerbs stay inside the span, clear of the aircraft",()=>{
  for(const z of [-404,-740,-1076]){
    const items=Object.values(bridgeDeck(z)).flat();
    assert.ok(items.length>100);
    for(const [x,y,d,w,h,l] of items){
      assert.ok(Math.abs(x)+w*.5<=54&&Math.abs(d-z)+l*.5<6.3);
      assert.ok(y+.5*h<8.3);
    }
  }
});

import {quayKit} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
import {districtPlan} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Quay doors meet thresholds, bridge bases reach water and piles miss launch lanes",()=>{
  const kit=quayKit(districtPlan().lots);
  assert.equal(kit.doors.length,29);
  for(const [x,y,z,w,h] of kit.doors){
    assert.ok(Math.abs(x)>67);
    const sill=kit.steps.find(a=>Math.abs(a[0]-x)<1&&a[2]===z);
    assert.ok(Math.abs(y-h/2-sill[1]-sill[4]/2)<.00001);
  }
  for(const [x,y,z,w,h,l] of kit.timber){
    assert.ok(Math.abs(x)-w/2>38&&y-h/2<0&&y+h/2<3);
    assert.ok([-404,-740,-1076].every(d=>Math.abs(z-d)>7+l/2));
  }
  assert.equal(kit.footings.length,12);
  assert.equal(kit.stone.filter(v=>v[4]===3.1).length,336);
});

import {quayFeet} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("Shore contact geometry leaves the navigation lane open",()=>{
  const kit=quayFeet([{x:85,z:-500,w:22,row:0,l:24,zone:"business"}]);
  assert.equal(kit.ties.length,40);
  for(const batch of Object.values(kit))for(const [x,y,z,w,h,l] of batch){
    assert.ok(Math.abs(x)-w/2>40&&Number.isFinite(y+z)&&w>0&&h>0&&l>0);
  }
});

import {landingPlan} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("pier, workshop doors and promenade join outside the channel and before the bridge",()=>{
  const {parts,shrubs,doors}=landingPlan();
  assert.equal(doors.length,4);
  for(const [x,y,z,w,h,l] of [...parts,...shrubs]){
    assert.ok(x+w/2< -49&&z-l/2> -303&&y+h/2<18);
  }
  for(const [x,y,z] of doors){
    const deck=parts.find(([px,py,pz,w,h,l])=>pz===z&&py<4&&px+w/2>=-56.35&&px-w/2<x&&Math.abs(py+h/2-y)<.05);
    assert.ok(deck);
  }
});

import {shopRows} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
import {districtPlan as shopPlan,plotProfile as plotShop} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("service shutters, sills and shop counters keep the quay traffic corridor clear",()=>{
  const {trim,glass,lights,docks,crowns}=shopRows(shopPlan().lots.map(plotShop));
  assert.ok(crowns.length>0&&crowns.length%8===0);
  assert.ok(crowns.every(([x,y,z])=>Math.abs(x)>69.5&&y>5.3&&z< -292));
  assert.equal(docks.length,40);
  assert.ok(trim.length>200&&lights.length<glass.length&&lights.length>20);
  for(const [x,y,,w,h,,,,roll=0] of [...trim,...glass,...lights]){
    const half=.5*(Math.abs(Math.cos(roll))*w+Math.abs(Math.sin(roll))*h);
    assert.ok(Math.abs(x)-half>=68.5);
    assert.ok(y-h/2>=2.59);
  }
});

import {woodlandWalk} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("The coastal walk starts on the landing and connects all three thresholds",()=>{
  const {timber,line,corners,rooms}=woodlandWalk();
  const pier=landingPlan().parts[0];
  assert.equal(line[0][0],pier[0]);
  assert.ok(Math.abs(line[0][1]-pier[2])<pier[5]/2);
  const decks=timber.filter(row=>Math.abs(row[1]+row[4]/2-4)<.001);
  const doors=timber.filter(row=>row[1]===5.41);
  assert.equal(doors.length,3);
  for(const [j,door] of doors.entries()){
    let gap=Infinity;
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[x1,z1]=line[i];
      for(let k=0;k<=40;k++){
        const along=k/40,dx=x+(x1-x)*along-rooms[j].x,dz=z+(z1-z)*along-rooms[j].z;
        gap=Math.min(gap,Math.hypot(Math.max(0,Math.abs(dx)-rooms[j].w/2),Math.max(0,Math.abs(dz)-rooms[j].l/2)));
      }
    }
    assert.ok(gap>1&&gap<5&&door[0]>rooms[j].x);
  }
  for(const [x,,z] of doors)assert.ok(decks.some(r=>Math.abs(r[0]-x)<r[3]/2&&Math.abs(r[2]-z)<r[5]/2));
  for(const [x,y,z] of corners){
    assert.equal(y,4);
    assert.ok(decks.some(([a,,b,w,,l,r])=>Math.abs(Math.cos(r)*(x-a)-Math.sin(r)*(z-b))<=w*.5&&
      Math.abs(Math.sin(r)*(x-a)+Math.cos(r)*(z-b))<=l*.5+.01));
  }
  for(const [x,,,w,,l,r] of timber)assert.ok(Math.abs(x)-.5*(Math.abs(w*Math.cos(r))+Math.abs(l*Math.sin(r)))>43);
});

import {skyline as massing} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("District additions keep the podium, support the upper floors and preserve landmarks",()=>{
  let changed=0,kept=0;
  for(const lot of shopPlan().lots){
    const before=massing(lot,"plots"),after=massing(lot,"yards");
    assert.deepEqual(before.sections[0],after.sections[0]);
    if(before.landmark){assert.deepEqual(before,after);kept++;continue}
    if(JSON.stringify(before)===JSON.stringify(after))continue;
    changed++;
    const [base,...roof]=after.sections;
    for(const p of roof){
      assert.ok(p.w>0&&p.h>0&&p.l>0);
      assert.ok(Math.abs(p.x-base.x)+p.w/2<=base.w/2+1e-6);
      assert.ok(Math.abs(p.z-base.z)+p.l/2<=base.l/2+1e-6);
      assert.ok(after.sections.some(q=>Math.abs(q.y+q.h/2-p.y+p.h/2)<1e-5&&
        Math.abs(p.x-q.x)<q.w/2&&Math.abs(p.z-q.z)<q.l/2));
    }
  }
  assert.ok(changed>40&&kept>=3);
});

import {publicRealm} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("Quay paving, door surrounds and tree beds stay outside the traffic lanes",()=>{
  const tiles=publicRealm(shopPlan().lots.map(plotShop));
  for(const parts of Object.values(tiles)){
    assert.ok(parts.length>40);
    for(const [x,y,z,w,h,d] of parts){
      assert.ok(w>0&&h>0&&d>0&&Number.isFinite(z)&&y>2);
      assert.ok(Math.abs(x)+w/2<=59.5||Math.abs(x)-w/2>=68.5);
    }
  }
});

test("Street slabs reach the quay and planting rims sit on the tree bases",()=>{
  const {paving,shade}=publicRealm(shopPlan().lots.map(plotShop));
  const beds=shade.filter(([,y])=>y>3);
  assert.ok(beds.length>80);
  let rims=0,slabs=0;
  for(const [x,y,z,w,h,d] of paving){
    if(y>3){
      assert.ok(y-h/2<=3.02&&y+h/2>3.11);
      assert.ok(beds.some(([a,b,c])=>Math.abs(x-a)+w/2<=1.35&&Math.abs(z-c)+d/2<=1.55&&b>3.02));
      rims++;
    }else{
      assert.ok(y-h/2<=2.6&&y+h/2>2.7);
      slabs++;
    }
  }
  assert.equal(rims,beds.length*4);assert.ok(slabs>1000);
});

import * as THREE from "three";
import {waterfront} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("A coastal return restores the full promenade without moving or reallocating any tile",()=>{
  const lots=shopPlan().lots.map(plotShop),land=waterfront(THREE,lots);
  const flags={life:true,city:true,quayPaving:true,shops:true,streets:true,quay:true,quays:true};
  const pieces=[];
  land.update(0,flags);
  land.root.traverseVisible(o=>{
    if(o.isInstancedMesh&&o.material.roughness===.84&&o.material.metalness===.035)
      pieces.push({o,slots:o.instanceMatrix.array,copy:o.instanceMatrix.array.slice()});
  });
  assert.equal(pieces.length,3);
  for(const z of [-320,-1140,-705,-925,0]){
    land.update(6.5,flags,z,162);
    for(const {o,slots,copy} of pieces){
      assert.equal(o.instanceMatrix.array,slots);
      assert.deepEqual(slots,copy);
      for(let i=0;i<slots.length/16;i++)assert.equal(i<o.count,slots[16*i+14]<=z+162);
      if(z===-1140)assert.ok(o.count>0&&o.count<o.instanceMatrix.count);
    }
  }
  land.update(6.5,flags,-1140);
  for(const {o} of pieces)assert.equal(o.count,o.instanceMatrix.count);
  land.dispose();
});

import {facadeStations,harbour,revealSet} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("One lot selects its window grid as a unit, including rows beyond the projected cutoff",()=>{
  const groups=districtPlan().lots.map(lot=>({lot,parts:revealSet(lot,"yards")}));
  const rows=groups.flatMap(({parts})=>parts.fins).sort((a,b)=>b[2]-a[2]);
  const stations=facadeStations(rows,groups,"fins");
  const refs=new Map(rows.map((r,i)=>[r,stations[i]]));
  assert.ok(stations.length>200);
  for(const {lot,parts} of groups){
    for(const row of parts.fins)assert.equal(refs.get(row),Math.fround(lot.z+lot.l/2));
  }
  const city=harbour(THREE,{districts:true});
  const options={quarters:true,shapes:true,districtForm:true,beacon:true,parcels:true,yards:true,
    reveals:true,depthBays:true,wraps:true,cladding:true};
  function sample(wholeFront,z){
    city.update({...options,wholeFront},z,89,6.5);
    const result=[];
    city.root.traverseVisible(m=>{if(m.isInstancedMesh)result.push(m.count)});
    return result;
  }
  const a=sample(true,-632);
  sample(false,-632);sample(true,-1100);assert.deepEqual(sample(true,-632),a);
  city.dispose();
});

test("Workshop planting has measured support behind every door and clear of the dock",async()=>{
  const api=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {roots,plants,beds,timber}=api.workshopYards(),plan=api.woodlandWalk();
  assert.equal(beds.length,3);assert.equal(roots.length,18);
  for(const [x,y,z,i] of roots){
    const [a,h,b,w,l]=beds[i],room=plan.rooms[i];
    assert.ok(Math.abs(x-a)<w/2&&Math.abs(z-b)<l/2&&h===y&&x<room.x-room.w/2);
    assert.ok(timber.some(row=>row[0]===x&&row[2]===z&&row[1]-row[4]/2<=h));
  }
  assert.ok(plants.every(r=>r[0]+r[3]<-43));
  assert.ok(timber.every(r=>r[0]<-43));
});

test("Street depth is inside the lot frontage and spares the quay road",async()=>{
  const api=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {districtPlan}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {trim,shade,trees}=api.shopDepth(districtPlan().lots);
  assert.ok(trim.length>50&&shade.length>15&&trees.length>10);
  for(const [x,y,z,w,h,l] of trim.concat(shade,trees)){
    assert.ok(Math.abs(x)-w*.5>68.7&&y-h*.5>2.6&&z<0&&l>0);
  }
});
