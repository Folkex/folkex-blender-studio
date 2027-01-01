// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {parcels,harbour} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("seed, frontage, road clearance and local limits",()=>{
  const lots=parcels();assert.equal(lots.length,180);
  assert.deepEqual(lots,parcels(73));assert.notDeepEqual(lots,parcels(74));
  assert.ok(lots.every(l=>Math.abs(l.x)-l.w/2>69&&l.l<45&&l.h>15));
  assert.throws(()=>parcels(1,13));assert.throws(()=>parcels(NaN));
});
test("quays, facades and roads share one layout through reversal",()=>{
  const city=harbour(T),s=new T.Scene();s.add(city.root);
  city.update({city:true,windows:true,bridges:true});
  assert.equal(city.root.children[0].visible,true);
  city.update({});assert.equal(city.root.children[0].visible,false);
  city.dispose();assert.equal(s.children.length,0);
});

import {districtPlan} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("port districts reserve squares and respect street setbacks",()=>{
  const {lots,squares}=districtPlan();
  assert.equal(lots.length+squares.length,180);assert.ok(squares.length>=8);
  assert.equal(new Set(lots.map(l=>l.zone)).size,3);
  for(const lot of lots){
    const {x,z,row,block,w,l}=lot;
    assert.ok(Math.abs(Math.abs(x)-89-row*49)+w/2<20);
    assert.ok(Math.abs(z+320+block*56)+l/2<22.5);
  }
  assert.deepEqual(districtPlan(),{lots,squares});
});

import {skyline} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("architectural profiles fit parcels and keep inhabited street levels",()=>{
  const plans=districtPlan().lots.map(l=>{
    const p=skyline(l);
    for(const s of p.sections){
      assert.ok(s.h>0&&s.y-s.h*.5>2.64);
      assert.ok(Math.abs(s.x-l.x)+s.w/2<=l.w/2+.001);
      assert.ok(Math.abs(s.z-l.z)+s.l/2<=l.l/2+.001);
    }
    return p;
  });
  assert.equal(new Set(plans.map(p=>p.form)).size,5);
  assert.ok(plans.some(p=>p.landmark));
});

test("room shader follows the glass switch and preserves opaque roof caps",()=>{
  const city=harbour(T,{districts:true});
  const sh={vertexShader:"#include <begin_vertex>",fragmentShader:"#include <emissivemap_fragment>",uniforms:{}};
  const mass=city.root.children[0].children.find(o=>o.isInstancedMesh&&o.count===city.lots.length);
  mass.material.onBeforeCompile(sh);
  city.update({city:true,shapes:true,windows:true,rooms:true});
  assert.ok(sh.uniforms.roomDepth.value&&sh.uniforms.windowsOn.value);
  assert.match(sh.fragmentShader,/roomLight/);
  city.update({city:true});assert.equal(sh.uniforms.roomDepth.value,false);city.dispose();
});

import {finishId} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Brick, render, anodized panels and ceramic stay attached to their lots",()=>{
  assert.deepEqual(["old port","business","marina"].map(z=>finishId(z,.29)),[0,2,3]);
  assert.equal(finishId("marina",.7),1);assert.throws(()=>finishId("business",NaN));
});

import {envelope} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Quay reveals have volume and keep out of the flight corridor",()=>{
  const plans=districtPlan().lots.map(envelope);
  for(const name of ["posts","ledges","soffits","plant"]){
    const pieces=plans.flatMap(p=>p[name]);
    assert.ok(pieces.length>12);
    for(const [x,y,z,w,h,l] of pieces){
      assert.ok(Math.abs(x)-w/2>65&&Number.isFinite(z)&&y>2.6);
      assert.ok(Math.min(w,h,l)>0);
    }
  }
});

import {bankProfile} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Reflection atlas differentiates both banks, leaves empty plazas open",()=>{
  const lot=districtPlan().lots.find(l=>l.row===0&&l.x>0);
  const {pixels,width}=bankProfile([lot],18,54);
  assert.equal(pixels.length,16*width);
  assert.ok(!pixels.subarray(0,width*8).some(Boolean));
  const index=4*(width*2+Math.round((-lot.z-292)*64/56));
  assert.ok(pixels[index]>0&&pixels[index+3]===255);
  assert.equal(pixels[index+4*32+3],0);
});

test("Nearby frames restore after a long seek and unbounded inspection",()=>{
  const city=harbour(T,{districts:true}),state={city:true,shapes:true,reveals:true};
  const sizes=()=>{
    const rows=[];
    city.root.traverseVisible(o=>{if(o.isInstancedMesh)rows.push(o.count)});
    return rows;
  };
  city.update(state,-500,213);const near=sizes();
  city.update(state,-2000,213);assert.notDeepEqual(sizes(),near);
  city.update(state);assert.notDeepEqual(sizes(),near);
  city.update(state,-500,213);assert.deepEqual(sizes(),near);city.dispose();
});

import {wallGrid} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("All four sides of each quay wing use the same counts in posts and windows",()=>{
  let sections=0;
  for(const lot of districtPlan().lots.filter(l=>!l.row)){
    let posts=0;
    for(const p of skyline(lot).sections){
      const g=wallGrid(p.w,p.l,p.shape);
      if(p.shape!=="box"){
        assert.equal(g.arc.at(-1),g.wrap);assert.equal(g.arc[0],0);
        assert.ok(g.arc.slice(1).every((v,i)=>v>g.arc[i]));continue;
      }
      sections++;posts+=2*(g.front+g.flank+2);
      assert.ok(p.w/g.front<5&&p.l/g.flank<5);
    }
    assert.equal(envelope(lot,true).posts.filter(a=>a[4]>.12).length,posts);
  }
  assert.equal(sections,77);assert.equal(wallGrid(7,37).flank,11);
  assert.throws(()=>wallGrid(0,4));
});

import {crossing} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Three landmarks and bridge profiles leave room for the low flight",()=>{
  const ids=[];
  for(const lot of districtPlan().lots){
    const {sections,landmark}=skyline(lot,true);
    if(landmark)ids.push(lot.zone);
    for(const p of sections)assert.ok(Math.abs(p.x)-p.w/2>65&&p.h>0);
  }
  assert.deepEqual(ids.sort(),["business","marina","old port"]);
  const plans=[-404,-740,-1076].map((z,i)=>crossing(i,z));
  assert.equal(new Set(plans.map(p=>p.cables.length)).size,3);
  for(const p of plans)for(const [x,y,z,w,h,d,r=0] of [...p.cables,...p.frame]){
    assert.ok(y+Math.abs(Math.sin(r))*w/2+h/2<30.2);
    assert.ok(Math.abs(x)<49&&z<0&&d>0);
  }
});

import {plantRoom} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Services sit on the cap or curb, inside the actual roof and clear of gables",()=>{
  let tested=0;
  for(const lot of districtPlan().lots)for(const part of skyline(lot,true).sections){
    const {plant,grilles}=plantRoom(lot,part),top=part.y+part.h/2+.31;
    if(lot.zone==="old port")assert.equal(plant.length,0);
    for(const [x,y,z,w,h,l] of [...plant,...grilles]){
      assert.ok(y-h/2>=top-.00001&&Math.abs(x-part.x)+w/2<=part.w/2&&Math.abs(z-part.z)+l/2<=part.l/2);
      tested++;
    }
    if(plant.length)assert.ok(Math.abs(plant[1][1]-plant[1][4]/2-plant[0][1]-plant[0][4]/2)<1e-5);
  }
  assert.ok(tested>200);
});

test("The deep reflection lookup has ten populated rows with consistent setbacks",()=>{
  const lots=districtPlan().lots,{width,pixels}=bankProfile(lots,18,54,true,5);
  assert.equal(pixels.length,width*10*4);
  for(let i=0;i<10;i++){
    const row=pixels.slice(i*width*4,(i+1)*width*4);
    const spans=row.filter((v,j)=>j%4===2&&v>0);
    assert.ok(spans.length>0&&Math.min(...spans)>=49*(i%5)+8);
  }
  assert.throws(()=>bankProfile(lots,18,54,true,6));
});

import {portMass} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Three districts keep every occupied section inside its lot with one beacon per district",()=>{
  const ids=[];
  for(const lot of districtPlan().lots){
    const p=portMass(lot),s=skyline(lot,"signature");
    assert.ok(p.w<=lot.w&&p.l<=lot.l&&p.h>0);
    if(s.landmark)ids.push(lot.zone);
    for(const q of s.sections){
      assert.ok(q.h>0&&Math.abs(q.x)-q.w*.5>65);
      assert.ok(Math.abs(q.x-lot.x)+q.w*.5<=lot.w*.5+1e-5);
      assert.ok(Math.abs(q.z-lot.z)+q.l*.5<=lot.l*.5+1e-5);
    }
  }
  assert.deepEqual(ids.sort(),["business","marina","old port"]);
});

import {revealSet} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Measured returns fit all new straight and curved sections and preserve clearances",()=>{
  let walls=0,old=0;
  for(const lot of districtPlan().lots){
    const detail=revealSet(lot);
    for(const group of Object.values(detail))for(const [x,y,z,w,h,l] of group)
      assert.ok(Math.abs(x)-w/2>60&&Number.isFinite(y+z)&&w>0&&h>0&&l>0);
    for(const p of skyline(lot,"signature").sections){
      const g=wallGrid(p.w,p.l,p.shape);
      if(p.shape==="box"){
        assert.equal(g.front,Math.max(1,Math.round(p.w/3.4)));
        assert.equal(g.flank,Math.max(1,Math.round(p.l/3.4)));
        walls+=4;
      }else{
        assert.ok(Math.abs(g.arc.at(-1)-g.wrap)<1e-7);
        assert.ok(g.arc.every((a,i)=>!i||a>g.arc[i-1]));walls++;
      }
    }
    if(lot.row===0)old+=skyline(lot).sections.filter(p=>p.shape==="box").length*4;
  }
  assert.equal(old,308);assert.ok(walls>old);
});

import {quayReflection as reflectionPass,roomShader as glazingRooms} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("Near glazing fades back into the fixed profile with one roof per traffic actor",()=>{
  assert.match(reflectionPass,/traffic\[46\]/);assert.match(reflectionPass,/smoothstep\(92\.,213\.,range\)/);
  assert.match(glazingRooms,/floor\(cell.x\/3\.\)/);
});

import {signalGallery,portProfile,districtPlan as quayPlan,skyline as facePlan} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("one supported harbour beacon, three landmarks and in-parcel setbacks",()=>{
  let beacons=0,n=0;
  for(const lot of quayPlan().lots){
    const p=portProfile(lot),{landmark,sections}=facePlan(lot,"beacon");
    assert.ok(Math.abs(p.x-lot.x)+p.w/2<=lot.w/2+.001&&p.h>0);
    n+=landmark;
    if(!landmark||lot.zone!=="business")continue;
    const {ribs,lantern}=signalGallery(sections[1]);beacons++;
    assert.equal(ribs.length,6);assert.equal(lantern.length,3);
    for(const row of [...ribs,...lantern])assert.ok(row.every(Number.isFinite)&&Math.abs(row[0])-row[3]/2>54);
  }
  assert.equal(n,3);assert.equal(beacons,1);
});

import {roundReveals,wallGrid as openingGrid} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("the jambs close one full arc and the sills follow actual facets",()=>{
  let bays=0;
  for(const lot of quayPlan().lots.filter(l=>l.row<=1)){
    for(const p of facePlan(lot,"beacon").sections)if(p.shape==="round"&&p.h>3){
      const r=roundReveals(p);
      assert.equal(r.piers.length,openingGrid(p.w,p.l,"round").wrap);
      assert.equal(new Set(r.offsets.map(v=>v.join("/"))).size,r.piers.length);
      assert.equal(r.rails.length,20*Math.max(1,Math.floor(p.h*.284)));
      for(const a of [...r.piers,...r.rails]){
        assert.ok(a.slice(0,7).every(Number.isFinite)&&Number.isFinite(a[8].yaw));
        assert.ok(Math.abs(a[0])-a[3]/2>54);
      }
      bays+=r.piers.length;
    }
  }
  assert.ok(bays>10);
});

import {marinaEntry} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("recessed doors fit the marina podiums and face the channel",()=>{
  let doors=0;
  for(const lot of quayPlan().lots.filter(l=>l.row===0&&l.zone==="marina")){
    const p=facePlan(lot,"beacon").sections[0],e=marinaEntry(p);
    if(!e.glass.length)continue;
    doors++;
    assert.equal(e.glass.length,2);
    const g=e.glass[0],s=e.rails[0];
    assert.ok(Math.abs(g[0])-g[3]/2-(Math.abs(s[0])-s[3]/2)>1);
    for(const [x,y,z,w,h,l] of [...e.piers,...e.glass,...e.rails]){
      assert.ok(Math.abs(x)-w/2>54&&Math.abs(z-p.z)+l/2<=p.l/2);
      assert.ok(Math.abs(y-p.y)+h/2<p.h/2+.001);
    }
  }
  assert.ok(doors>0);
});

import {reflectedTrees} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
import {streetPlan as streetMirror} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("reflected tree stations use live plan gaps and the correct side",()=>{
  const map=reflectedTrees();
  for(const side of [-1,1]){
    const plan=streetMirror(side),base=side>0?98:0;
    assert.equal(plan.trees.length,Array.from({length:98},(_,i)=>map[(i+base)*4+3]).reduce((a,b)=>a+b));
    for(const [x,z,h] of plan.trees){
      const p=4*(base+Math.round((-z-300)/10.1));
      assert.ok(Math.abs(map[p]-x)<.001&&Math.abs(map[p+1]-z)<.001&&Math.abs(map[p+2]-1.12*h-1.23)<.001);
    }
  }
});

import {plotProfile,districtPlan as plotDistrict,skyline as drawPlot} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("parcel changes keep the three principal landmarks and every lot boundary",()=>{
  let anchors=0,altered=0;
  for(const lot of plotDistrict().lots){
    const p=plotProfile(lot),old=drawPlot(lot,"beacon"),built=drawPlot(lot,"plots");
    if(old.landmark){assert.deepEqual(built,old);anchors++}
    else if(old.sections[0].w!==p.w)altered++;
    for(const b of built.sections){
      assert.ok(b.h>0&&b.w>0&&b.l>0);
      assert.ok(Math.abs(b.x-lot.x)+b.w/2<=lot.w/2+.001);
      assert.ok(Math.abs(b.z-lot.z)+b.l/2<=lot.l/2+.001);
    }
  }
  assert.equal(anchors,3);assert.ok(altered>110);
});

import {finishId as frontage,districtPlan as swatches} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("waterfront buildings span both opaque and glazed finish families",()=>{
  const lots=swatches().lots;
  for(const [zone,codes] of [["business",[1,2]],["old port",[0,1]],["marina",[1,3]]]){
    const skins=new Set(lots.filter(l=>l.zone===zone).map(l=>frontage(zone,l.tone)));
    for(const code of codes)assert.ok(skins.has(code));
  }
});

import {fetchScale} from "../skills/folkex-blender-studio/scripts/swell.mjs";
test("waves shelter continuously through both quays and recover at sea",()=>{
  assert.throws(()=>fetchScale(Infinity,-640));
  assert.equal(fetchScale(48,-1600),1);
  assert.ok(fetchScale(-52,-600)<fetchScale(0,-600));
  for(let d=100;d<1570;d++){
    const a=fetchScale(54,-d),b=fetchScale(-54,-d-1);
    assert.ok(a>.18&&a<=1&&Math.abs(a-b)<.011);
  }
});

test("Roof districts fit every plot and leave all three navigation marks intact",async()=>{
  const api=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {lots,squares}=api.districtPlan();
  assert.equal(squares.length,11);
  const zones=new Set();let marks=0;
  for(const lot of lots){
    const a=api.skyline(lot,"blocks"),p=api.plotProfile(lot);
    if(a.landmark){assert.deepEqual(a,api.skyline(lot,"yards"));marks++;continue}
    zones.add(lot.zone);
    for(const q of a.sections){
      assert.ok(q.h>0&&q.w>0&&q.l>0);
      assert.ok(Math.abs(q.x-p.x)+q.w*.5<=p.w*.5+.001);
      assert.ok(Math.abs(q.z-p.z)+q.l*.5<=p.l*.5+.001);
      assert.ok(Math.abs(q.x)-q.w*.5>54);
      if(q!==a.sections[0])assert.ok(a.sections.some(r=>
        Math.abs(r.y+r.h/2-(q.y-q.h/2))<.001&&Math.abs(r.x-q.x)<(r.w+q.w)/2&&Math.abs(r.z-q.z)<(r.l+q.l)/2));
    }
  }
  assert.equal(zones.size,3);assert.equal(marks,3);
});

test("districts keep occupied plots and landmarks while changing heights",async()=>{
  const {skyline,districtPlan,districtUse,plotProfile}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {lots,squares}=districtPlan(),towers=[];
  assert.equal(lots.length,169);assert.equal(squares.length,11);
  for(const lot of lots){
    const original=skyline(lot,"courts"),next=skyline(lot,"districts"),p=plotProfile(lot);
    if(original.landmark)assert.deepEqual(next,original);
    assert.deepEqual(original.sections[0],next.sections[0]);
    if(districtUse(lot)==="tower")towers.push(lot);
    for(const q of next.sections){
      assert.ok(q.h>0&&Math.abs(q.x-p.x)+q.w/2<=p.w/2+1e-6);
      assert.ok(Math.abs(q.z-p.z)+q.l/2<=p.l/2+1e-6);
    }
  }
  assert.ok(towers.length>=4&&towers.length<=18);
});

test("bay returns are bounded and clear the navigable channel",async()=>{
  const {districtPlan,bayReturns}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const counts={piers:0,balconies:0,metal:0};
  for(const lot of districtPlan().lots)for(const [key,boxes] of Object.entries(bayReturns(lot))){
    counts[key]+=boxes.length;
    for(const [x,y,z,w,h,l] of boxes){
      assert.ok(lot.row<=1&&Math.abs(x)-w/2>54&&y-h*.5>=2.6&&w>0&&h>0&&l>0);
      assert.ok(Number.isFinite(z));
    }
  }
  assert.ok(Object.values(counts).every(n=>n>0));
});

test("service equipment is seated and the tidal band clears the fenders",async()=>{
  const {districtPlan,plotProfile,skyline,roofServices}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {quayAccess,quayWear}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {lots}=districtPlan(),plan=quayAccess(lots.map(plotProfile));
  const {wall,thresholds}=quayWear(plan);
  assert.equal(plan.routes.length,29);
  assert.ok(wall.every(([x,,,w])=>Math.abs(x)-w/2>53.55));
  assert.ok(thresholds.every(([x,,,w])=>Math.abs(x)-w/2>68.85));
  let n=0;
  for(const lot of lots){
    const top=Math.max(...skyline(lot,"districts").sections.map(p=>p.y+p.h/2));
    const parts=roofServices(lot);
    for(let i=0;i<parts.length;i+=4){
      const [,y,,,h]=parts[i];
      assert.ok(Math.abs(y-h*.5-top)<1e-6);n++;
    }
  }
  assert.ok(n>10);
});

test("new quay finish can be disabled on the legacy port and the surveyed plan",async()=>{
  const {districtPlan,plotProfile}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {waterfront}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  for(const lots of [parcels(),districtPlan().lots.map(plotProfile)]){
    const port=waterfront(T,lots);
    try{
      const layers={quayPaving:true,quays:true,streets:true,quay:true,shops:true,streetLinks:true,quayDoors:true};
      for(const quayFinish of [false,true,false])port.update(9.1,{...layers,quayFinish},-984,180);
    }finally{port.dispose()}
  }
});

import {quaySeason} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("the seasonal reflection atlas respects every empty bed, height and tint",()=>{
  const initial=reflectedTrees(),later=reflectedTrees(true);
  let retained=0,removed=0;
  for(const side of [-1,1])for(const [x,z,h] of streetMirror(side).trees){
    const i=4*(Math.round((-z-300)/10.1)+(side>0?98:0));
    const {present,scale,warmth}=quaySeason(x,z);
    assert.equal(initial[i+3],1);
    if(!present){removed++;assert.equal(later[i+3],0);continue}
    retained++;
    assert.equal(later[i],initial[i]);assert.equal(later[i+1],initial[i+1]);
    assert.ok(Math.abs(later[i+2]-(h*1.12+1.23)*scale)<.00001);
    assert.ok(Math.abs(later[i+3]-1-warmth)<.00001);
  }
  assert.ok(removed>0&&retained>60);
  assert.deepEqual(reflectedTrees(),initial);
});

test("port crowns skip landmarks and reach the matching bank profile",async()=>{
  const port=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {lots}=port.districtPlan(),parts=lots.flatMap(port.portCrests);
  assert.equal(lots.length,169);
  assert.ok(parts.some(p=>p.shape==="round"));
  for(const lot of lots){
    const marks=port.portCrests(lot);
    if(port.skyline(lot,"districts").landmark)assert.equal(marks.length,0);
    for(const m of marks)assert.ok(m.h>0&&m.w>0&&m.l>0&&Math.abs(m.x)-m.w/2>54);
  }
  const base=port.bankProfile(lots,18,54,"districts",5).pixels;
  const map=port.bankProfile(lots,18,54,"districts",5,true).pixels;
  assert.ok(map.some((v,i)=>i%4===0&&v>base[i]));
  for(let i=0;i<map.length;i+=4)assert.ok(map[i]>=base[i]);
});

test("both corner returns stay outside the harbour and use near plots",async()=>{
  const {districtPlan,cornerReturns}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const groups=new Set();
  for(const lot of districtPlan().lots)for(const [x,y,z,w,h,l] of cornerReturns(lot)){
    assert.ok(lot.row<=1&&Math.abs(x)-w/2>54&&y-h/2>2.6&&Number.isFinite(z)&&l>0);
    groups.add(lot.zone);
  }
  assert.equal(groups.size,3);
});

test("working aprons keep all approaches and landmarks open",async()=>{
  const {districtPlan,roofPlant,plotProfile}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const {serviceApron,quayAccess}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {lots}=districtPlan();
  // The legacy promenade uses unmodified lots. The live district uses the
  // same profiled frontages as the door, curb and bridge tests above.
  const legacy=quayAccess(lots);
  assert.equal(legacy.routes.length,28);
  assert.equal(serviceApron(legacy).arches.length,3*legacy.routes.length);
  const plan=quayAccess(lots.map(plotProfile)),parts=serviceApron(plan);
  for(const [i,{side,edge,z,along}] of plan.routes.entries()){
    const [x,y,centre,width]=parts.arches[3*i];
    assert.equal(centre,z);assert.ok(Math.abs(side*x+width/2-edge)<1e-6);
    for(const post of parts.arches.slice(3*i+1,3*i+3))assert.ok(Math.abs(post[2]-z)-post[5]/2>1.16);
    for(const drain of parts.drains.slice(18*i,18*i+18))assert.ok(Math.abs(drain[2]-along)-drain[5]/2>1.06);
  }
  assert.equal(plan.routes.length,29);
  assert.equal(parts.arches.length,87);
  for(const [x,y,z,w,h,l] of [...Object.values(parts).flat(),...lots.flatMap(roofPlant)]){
    assert.ok(Math.abs(x)-w/2>54&&y-h/2>2.59&&Number.isFinite(z)&&Math.min(w,h,l)>0);
  }
});

test("salt pockets keep every quay reflection at its surveyed bed",async()=>{
  const {quaySeason}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const old=reflectedTrees(true),map=reflectedTrees(true,true);
  assert.notDeepEqual(map,old);
  assert.deepEqual(map,reflectedTrees(true,true));
  for(let i=0;i<map.length;i+=4)assert.deepEqual(map.slice(i,i+2),old.slice(i,i+2));
  for(const side of [-1,1]){
    for(const [x,z,h] of streetMirror(side).trees){
      const cell=4*(Math.round((-z-300)/10.1)+(side>0?98:0));
      const site=quaySeason(x,z,true);
      assert.equal(map[cell+2],site.present?Math.fround((1.12*h+1.23)*site.scale):0);
      assert.equal(map[cell+3],site.present?Math.fround(1+site.warmth):0);
    }
  }
});
