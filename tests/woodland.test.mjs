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
  assert.throws(()=>branchData(4));
  for(let i=0;i<4;i++){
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
