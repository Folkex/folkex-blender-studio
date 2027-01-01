// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {visibility} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("pine detail and draw range scale together",()=>{
  assert.deepEqual([-150,-50,0,165,166,784,785].map(x=>visibility(x)),[-1,0,0,0,1,1,-1]);
  assert.equal(visibility(120,.5),1);
  assert.equal(visibility(400,.5),-1);
});

import {bankHeight} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("root height uses actual triangles on a bent, unequal strip",()=>{
  const pos={count:4,getX:i=>[1,3,2,6][i],getY:i=>[0,2,4,12][i]};
  assert.equal(bankHeight(pos,2,2,.5,0),3);
  assert.equal(bankHeight(pos,2,3.5,.5,0),6);
  assert.equal(bankHeight(pos,2,2.5,.5,0),4);
  assert.throws(()=>bankHeight(pos,2,8,.5,0));
});

import {conifer} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("three conifer habits and two ages have economical distant models",()=>{
  const forms=new Set();
  for(let i=0;i<3;i++)for(const age of [true,false]){
    const a=conifer(i,age),b=conifer(i,age,true);
    assert.ok(a.pos.length>4*b.pos.length&&a.colors.length===a.pos.length);
    assert.ok(a.pos.every(Number.isFinite));
    forms.add(JSON.stringify(a.pos));
  }
  assert.equal(forms.size,6);
});

import {habitat} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("river ground cover avoids water, bare cliffs and high rocks",()=>{
  assert.equal(habitat(.92,.12,.9),0);
  assert.equal(habitat(.24,8,.9),0);
  assert.equal(habitat(.88,80,.9),0);
  assert.equal(habitat(.88,4,.1),0);
  assert.ok(habitat(.9,3,.6)>habitat(.9,48,.6));
});

import {winterBoughs} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("needle and shadow deformation share the simulation clock and bypass",()=>{
  const m={},f=winterBoughs({MeshDepthMaterial:class{dispose(){}}},m);
  const fresh=()=>({vertexShader:"#include <begin_vertex>",fragmentShader:"",uniforms:{}});
  const a=fresh(),b=fresh();m.onBeforeCompile(a);f.depth.onBeforeCompile(b);
  f.update(7,true);
  assert.equal(a.uniforms.firTime.value,7);assert.equal(a.uniforms.firTime,b.uniforms.firTime);
  assert.equal(a.vertexShader,b.vertexShader);f.update(.4,false);
  assert.equal(b.uniforms.firWeather.value,false);f.dispose();
});

import {candidate} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
import {treeDistances} from "../skills/folkex-blender-studio/scripts/budget.mjs";
test("tree batches cannot vanish inside a transition, even across cache boundaries",()=>{
  for(const tier of ["low","medium","high"]){
    const [n,f]=treeDistances(tier);
    for(let d=0;d<f+24;d+=.5)for(const offset of [-7,7]){
      if(d<n+13)assert.ok(candidate(Math.abs(d+offset),false,n,f));
      if(d>n-13)assert.ok(candidate(Math.abs(d+offset),true,n,f));
    }
  }
  assert.ok(!candidate(500,true,...treeDistances("ultra")));
});

import {branchData} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Baked branches have embedded bases, crowns, bark and finite triangle data",()=>{
  assert.throws(()=>branchData(14));
  for(let i=0;i<8;i++){
    const {pos,colors}=branchData(i),y=pos.filter((_,j)=>j%3===1);
    assert.equal(pos.length%9,0);assert.ok(pos.length>=4500);
    assert.equal(colors.length,pos.length);
    assert.ok(Math.min(...y)<0&&Math.max(...y)>.94);
    assert.ok(colors.every(v=>v>=0&&v<=1));
  }
});

import {stand} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Forest patches keep moist flats, thin outcrops and stop at the treeline",()=>{
  assert.equal(stand(.53,3,.9,.1),null);
  assert.equal(stand(1,115,.9,.1),null);
  assert.equal(stand(.8,42,.05,.6),null);
  const low=stand(.99,3,.9,.6),high=stand(.8,80,.55,.04);
  assert.ok(low.size>high.size&&low.hue>high.hue);
  assert.deepEqual(stand(.99,3,.9,.6),low);
});

import {canopyDistances} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Winter crowns cap Ultra overlap and keep other route distances",()=>{
  assert.deepEqual(canopyDistances("high",true),[84,388]);
  assert.deepEqual(canopyDistances("ultra",false),[Infinity,Infinity]);
  assert.deepEqual(canopyDistances("ultra",true),[112,545]);
});

import * as T from "three";
import {woodland,familyAt} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Seven pursuit families retain the same roots and heights across nearby groups",()=>{
  const points=Array.from({length:3000},(_,i)=>[37+Math.sin(i)*23,4+i%30,i*.042,3+i%11,.87]);
  const a=woodland(T,points),families=new Set();
  const roots=()=>a.root.children.filter(m=>m.visible).flatMap(m=>{
    if(m.userData.crown!==undefined)families.add(m.userData.crown);
    return Array.from({length:m.count},(_,i)=>[...m.instanceMatrix.array.slice(16*i+12,16*i+15)].join(","));
  }).sort();
  a.update(0,0,true,1,true,true,false);const ref=roots();
  a.update(0,0,true,1,true,true,true);
  assert.deepEqual(roots(),ref);assert.equal(families.size,7);
  a.update(0,1000,true,1,true,true,true);
  a.update(0,0,true,1,true,true,true);assert.deepEqual(roots(),ref);
  assert.throws(()=>familyAt(1,2,3,NaN));a.dispose();
});

import {community} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Shore populations respond to soil moisture, salt exposure and shelter",()=>{
  assert.equal(community(.51,1,.8,1),null);
  assert.equal(community(.94,.32,.8,1),null);
  assert.equal(community(.62,1,.8,1).plant,"moss");
  assert.equal(community(.94,6,.91,.7).plant,"brush");
  assert.equal(community(.94,6,.08,.1).plant,"grass");
  assert.ok(community(.89,6,.73,.8,true).density<community(.89,6,.73,.8).density);
});

import {iceMargin} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("The ice margin tapers before the reflector ends and never reaches the banks",()=>{
  for(let d=220;d<410;d+=.25)for(let x=-6;x<=6;x+=.25){
    const w=iceMargin(d,x);assert.ok(w>=0&&w<=1);
    if(d<=260||d>=370||Math.abs(x)>=5.15)assert.equal(w,0);
  }
  assert.equal(iceMargin(310,0),1);assert.ok(iceMargin(366,2)<.5);
});

import {understory} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Habitat groups receive the local slope shadow and release it on bypass",()=>{
  const ground=new T.PlaneGeometry(30,80,36,96);
  ground.rotateX(-Math.PI/2);ground.translate(67,3,-55);
  const group=understory(T,[{geometry:ground}],859,"river");
  assert.ok(group.root.children.length>0);
  for(const on of [true,false,true]){
    group.shadow(on);group.update(6,true);
    for(const mesh of group.root.children){
      assert.equal(mesh.receiveShadow,on);
      assert.equal(mesh.castShadow,on&&mesh.userData.station-6<96);
      assert.equal(mesh.material.color.g,on?.79:1);
    }
  }
  group.dispose();ground.dispose();
});

import {groundHabit} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Separate plant silhouettes have contact below grade and matched colour arrays",()=>{
  const counts=new Set();
  for(const habit of ["grass","brush","moss"]){
    const {vertices,rgb}=groundHabit(habit);
    const h=vertices.filter((_,i)=>i%3===1);
    assert.ok(Math.min(...h)<0&&Math.max(...h)>0);
    assert.equal(rgb.length,vertices.length);assert.ok(vertices.every(Number.isFinite));counts.add(vertices.length);
  }
  assert.equal(counts.size,3);
});

import {ledgeSite} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("Groves leave the channel, exposed cliffs and port parcels clear",()=>{
  assert.equal(ledgeSite(91,12,55,.82,true,.81),true);
  for(const row of [[44,15,21,.8],[82,15,274,.81],[88,14,71,.34],[90,2,77,.7]])
    assert.equal(ledgeSite(...row,true,.91),false);
  assert.equal(ledgeSite(52,19,304,.9,false,.97,28),false);
});

test("Three winter forms have forked endpoints, bark and pinned roots",()=>{
  for(let i=0;i<3;i++){
    const {pos,colors}=branchData(8+i);
    assert.ok(pos.every(Number.isFinite));assert.equal(pos.length%9,0);
    assert.notEqual(pos.length,branchData(i).pos.length);
    assert.ok(Math.min(...pos.filter((_,i)=>i%3===1))<0);
    assert.equal(pos.length,colors.length);
  }
});

test("Combined stand buffers preserve active transforms, colour, depth and shadow participation",()=>{
  const points=Array.from({length:1640},(_,i)=>[12+i%47,4+i%30,i*.37,3+i%11,.87]);
  const forest=woodland(T,points);
  function records(at,compact){
    forest.update(2,at,true,.76,true,true,true,true,compact);
    const meshes=forest.root.children.filter(m=>m.visible&&m.count);
    const entries=meshes.flatMap(m=>Array.from({length:m.count},(_,i)=>[
      m.geometry.id,m.material.id,m.customDepthMaterial.id,+m.castShadow,+m.receiveShadow,
      ...m.instanceMatrix.array.subarray(16*i,16*(i+1)),...m.instanceColor.array.subarray(3*i,3*(i+1))
    ].join(","))).sort();
    return {draws:meshes.length,entries};
  }
  const full=records(0,false),near=records(0,true);
  assert.ok(near.draws<full.draws);assert.deepEqual(near.entries,full.entries);
  const mid=records(255,true);
  assert.deepEqual(records(255,false).entries,mid.entries);
  assert.deepEqual(records(0,true).entries,full.entries);
  assert.deepEqual(records(0,false),full);
  forest.dispose();
  assert.ok(!forest.root.children.some(m=>m.userData.pooled));
});

import {forestMargin} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("gully planting protects water, cliffs and the upper snow line",()=>{
  for(const [x,h,u] of [[25,10,.8],[49,110,.9],[47,1,.85],[84,32,.5]])
    assert.equal(forestMargin(x,h,100,u,.9),0);
  const views=Array.from({length:450},(_,i)=>forestMargin(82,55,i,.81,.77));
  assert.ok(views.includes(0)&&Math.max(...views)>.9);
});

import {coastalCover} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("windward rock, sheltered canopy and clearance at the harbour",()=>{
  assert.ok(coastalCover(-82,38,100,.83,.6)>coastalCover(82,38,100,.83,.6));
  for(const [x,y,d,u] of [[53,44,140,.8],[-100,1,110,1],[-80,24,280,.8],[90,31,100,.2]])
    assert.equal(coastalCover(x,y,d,u,.9),0);
});

test("three extended crowns preserve the packed source and add lower sprays",()=>{
  for(let i=0;i<3;i++){
    const {pos,colors}=branchData(11+i),base=branchData(8+i);
    assert.deepEqual(pos.slice(0,base.pos.length),base.pos);
    assert.deepEqual(colors.slice(0,base.colors.length),base.colors);
    const low=pos.slice(base.pos.length);
    assert.ok(low.length>450&&low.filter((_,j)=>j%3===1).every(y=>y>=0&&y<.34));
  }
});

import {cohortHeight} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("recruitment patches keep chutes open with saplings between mixed adult trees",()=>{
  assert.throws(()=>cohortHeight(NaN,.8,.7,.9));
  assert.equal(cohortHeight(12,.8,.7,.07),0);
  assert.equal(cohortHeight(12,.1,.7,.9),0);
  const a=[.1,.5,.9].map(age=>cohortHeight(12,.76,age,.81));
  assert.ok(a[0]<5&&a[1]>a[0]&&a[2]>a[1]);
});

import {winterBoughs as ladenBoughs} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("snow mass deforms both shadow and visible fir passes without changing the roots",()=>{
  const T={MeshDepthMaterial:class{dispose(){}}},foliage={};
  const controller=ladenBoughs(T,foliage);
  const shader=()=>({uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <normal_fragment_maps>"});
  const view=shader(),depth=shader();
  foliage.onBeforeCompile(view);controller.depth.onBeforeCompile(depth);
  controller.update(3,true,12,"high",true,true,true,true,true,115,true);
  assert.equal(view.uniforms.loadedFir.value,true);
  assert.equal(view.uniforms.loadedFir,depth.uniforms.loadedFir);
  assert.equal(view.vertexShader,depth.vertexShader);
  controller.update(5,true);
  assert.equal(view.uniforms.loadedFir.value,false);
  controller.dispose();
});

test("Forest edge cushions stay low with open tips and subdued vertex color",async()=>{
  const {groundHabit}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  const edge=groundHabit("moss",true),old=groundHabit("moss");
  assert.equal(edge.vertices.length,edge.rgb.length);
  assert.ok(Math.max(...edge.rgb)<Math.max(...old.rgb));
  const heights=edge.vertices.filter((_,i)=>i%3===1);
  assert.ok(Math.min(...heights)<0&&Math.max(...heights)<.42);
  assert.ok(new Set(heights).size>4);
});

test("Exposed branches share the trunk origin and keep distinct silhouettes",()=>{
  for(let k=0;k<8;k++){
    const {pos,colors}=branchData(k,true);
    assert.equal(pos.length%9,0);assert.equal(colors.length,pos.length);
    assert.notDeepEqual(pos,branchData(k).pos);
    assert.deepEqual(pos.slice(0,252),branchData(k).pos.slice(0,252));
    const y=pos.filter((_,j)=>j%3===1);
    assert.ok(Math.min(...y)<0&&Math.max(...y)>.94&&Math.max(...y)<1.2);
  }
});

import {forestPatch} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("forest patches leave openings in active drainage strips",async()=>{
  const {field,drainage}=await import("../skills/folkex-blender-studio/scripts/highlands.mjs");
  const sample=field(582),core=[],open=[];
  for(let d=0;d<3400;d+=2){
    const q=forestPatch(-97,53,d,sample);
    assert.ok(q>=0&&q<=1);
    assert.equal(q,forestPatch(-97,53,d,sample));
    if(drainage(d,-97,53).channel>.85)assert.equal(q,0);
    if(q>.61)core.push(d);
    if(!q)open.push(d);
  }
  assert.ok(core.length>20&&open.length>20);
});

import {forkBoughs} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("forked tips preserve source points, colours and centreline",async()=>{
  const {branchData}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  for(const kind of [0,2,11,12,13]){
    const source=branchData(kind,kind<8),sprays=forkBoughs(source);
    assert.deepEqual(sprays,forkBoughs(source));
    assert.ok(sprays.pos.length>=source.pos.length&&sprays.pos.length<source.pos.length*1.4);
    assert.equal(sprays.colors.length,sprays.pos.length);
    const vertices=new Set();
    for(let i=0;i<sprays.pos.length;i+=3)vertices.add(sprays.pos.slice(i,i+3).join());
    for(let i=0;i<source.pos.length;i+=3)assert.ok(vertices.has(source.pos.slice(i,i+3).join()));
  }
});

import {rootFringe} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("contact falloff is inside the source triangle and the requested radius",()=>{
  const f=[[0,3,0],[2,5,0],[0,6,3]],a=[.4,4,.6];
  assert.throws(()=>rootFringe(a,f,0),RangeError);
  for(const radius of [.2,.7,1,5])for(const [x,y,z] of rootFringe(a,f,radius)){
    assert.ok(Math.abs(y-3-x-z)<1e-12);
    assert.ok(x>0&&z>0&&x/2+z/3<1&&Math.hypot(x-.4,y-4,z-.6)<=radius+1e-9);
  }
});

test("open winter whorls retain the stem endpoints across detail steps",async()=>{
  const {forkBoughs,branchData}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  let added=0;
  for(const kind of [0,1,2,8,9,10,11,12,13]){
    const base=branchData(kind),a=forkBoughs(base),b=forkBoughs(base,true);
    assert.ok(a.pos.length<=b.pos.length&&b.pos.length<=2*a.pos.length);
    assert.equal(b.pos.length,b.colors.length);
    assert.ok(b.pos.every(Number.isFinite));
    const points=new Set();
    for(let i=0;i<b.pos.length;i+=3)points.add(b.pos.slice(i,i+3).join());
    for(let i=0;i<base.pos.length;i+=3)assert.ok(points.has(base.pos.slice(i,i+3).join()));
    added+=b.pos.length-a.pos.length;
  }
  assert.ok(added>0);
});

test("fine winter tips preserve stem endpoints and use a bounded near mesh",async()=>{
  const {forkBoughs,branchData}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  let extra=0;
  for(const kind of [0,1,2,8,9,10,11,12,13]){
    const data=branchData(kind),base=forkBoughs(data,true),tips=forkBoughs(data,true,true);
    assert.ok(tips.pos.length<=base.pos.length*1.5);
    assert.equal(tips.pos.length,tips.colors.length);
    assert.ok(tips.pos.every(Number.isFinite));
    const vertices=new Set();
    for(let i=0;i<tips.pos.length;i+=3)vertices.add(tips.pos.slice(i,i+3).join());
    for(let i=0;i<data.pos.length;i+=3)assert.ok(vertices.has(data.pos.slice(i,i+3).join()));
    extra+=tips.pos.length-base.pos.length;
  }
  assert.ok(extra>0);
});

test("wind shelter opens the low shore, bounded across both banks",async()=>{
  const {inletShelter}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  for(const x of [-1,1]){
    const n=()=>.48,coast=inletShelter(x*61,4,37,n),inland=inletShelter(x*125,28,37,n);
    assert.ok(inland.lee>coast.lee&&coast.wind>inland.wind);
    for(const s of [coast,inland])assert.ok(Object.values(s).every(q=>q>=0&&q<=1));
  }
});

test("needle tufts leave daylight while preserving the winter triangle budget",async()=>{
  const {forkBoughs,branchData}=await import("../skills/folkex-blender-studio/scripts/woodland.mjs");
  let changed=0;
  for(const kind of [0,1,2,8,9,10,11,12,13]){
    const data=branchData(kind),previous=forkBoughs(data,true,true),tips=forkBoughs(data,true,true,true);
    assert.equal(tips.pos.length,previous.pos.length);
    assert.equal(tips.pos.length,tips.colors.length);
    assert.ok(tips.pos.every(Number.isFinite)&&tips.colors.every(Number.isFinite));
    assert.deepEqual(tips,forkBoughs(data,true,true,true));
    if(tips.pos.some((v,i)=>v!==previous.pos[i]))changed++;
  }
  assert.ok(changed>0);
});
