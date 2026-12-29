// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {scaleOf,outcrop} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {face} from "../examples/make-it-real/rock-face.mjs";
test("Metric pitch and embedded CC0 stone plates",()=>{
  assert.equal(scaleOf(2.7,100),1/270);
  for(const s of [0,Infinity,-1,NaN])assert.throws(()=>scaleOf(s));
  const data=Object.values(face);
  assert.equal(data.length,3);
  for(const url of data)assert.equal(Buffer.from(url.split(",")[1],"base64").toString("ascii",8,12),"WEBP");
});
test("Outcrop keeps host hooks, validates all maps and returns the material",()=>{
  const saved=()=>3,m={onBeforeCompile:saved,customProgramCacheKey:()=>"rock"};
  assert.throws(()=>outcrop(null,m,{}));
  const a=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  a.update(true);assert.match(m.customProgramCacheKey(),/rock-face/);
  a.dispose();assert.equal(m.onBeforeCompile,saved);assert.equal(m.customProgramCacheKey(),"rock");
});

test("All projection layers share the bypass and retain the scan scale",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"base"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh,null);f.update(true,true);
  assert.equal(sh.uniforms.geology.value,true);
  assert.equal(sh.uniforms.stoneSpan.value,1/2.7);
  f.update(true);assert.equal(sh.uniforms.geology.value,false);
  assert.equal(sh.uniforms.struck.value,true);
  f.dispose();
});

import {coating} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("Coating families protect marks, glowing jets and unknown finishes",()=>{
  for(const n of ["Glass","Rally glazing"])assert.equal(coating(n),3);
  for(const n of ["Aluminum rim","Rally chrome"])assert.equal(coating(n),2);
  assert.equal(coating("Rally enamel"),1);
  for(const n of ["Exhaust","Panel gap","Unassigned"])assert.equal(coating(n),0);
});

import {compaction} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("Tyre load holds the road, slip loosens the deposit",()=>{
  assert.equal(compaction(0,1),1);assert.equal(compaction(.8,0),0);
  assert.ok(compaction(1,1)<compaction(.2,1));
  assert.throws(()=>compaction(NaN,0));
});

test("Bank grains keep metric pitch across both orientations and scaled instances",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"bank"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])),{bank:true});
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh);f.update(true,true);
  assert.equal(sh.uniforms.bankStone.value,true);
  assert.match(sh.vertexShader,/instanceMatrix\*rfLocal[^]*modelMatrix\*rfLocal/);
  assert.match(sh.fragmentShader,/exposed\*dry/);
  for(const side of [-1,1])for(const scale of [1,2]){
    const pitch=x=>side*scale*x*sh.uniforms.stoneSpan.value;
    assert.equal(Math.abs(pitch(2.7/scale)-pitch(0)),1);
  }
  f.update(false);assert.equal(sh.uniforms.struck.value,false);f.dispose();
});

import {inletPoint} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
test("Exposed stone retains the waterline, winter caps and distinct coastal coverage",()=>{
  for(let d=-300;d<1700;d+=8)for(const x of [-51,51]){
    for(const h of [-8,0])assert.deepEqual(inletPoint(x,h,d),[x,h]);
    assert.ok(Math.abs(inletPoint(x,12,d)[0])>39);
  }
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"zone"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  assert.throws(()=>outcrop(null,m,maps,{climate:"elsewhere"}));
  for(const [climate,n] of [["winter",1],["coast",2]]){
    const controller=outcrop(null,m,maps,{climate});
    const sh={uniforms:{},vertexShader:"",fragmentShader:"#include <lights_physical_fragment>"};
    m.onBeforeCompile(sh);assert.equal(sh.uniforms.province.value,n);controller.dispose();
  }
});

test("Field masks use the transformed instance point, with reversible material diagnostics",()=>{
  for(const span of [2.7,5.4]){
    const m={onBeforeCompile(){},customProgramCacheKey:()=>"rock"};
    const a=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])),{width:span});
    const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>\n#include <opaque_fragment>"};
    m.onBeforeCompile(sh);a.update(true,true,true,true);
    assert.equal(sh.uniforms.facies.value,true);assert.equal(sh.uniforms.stoneSpan.value,1/span);
    assert.match(sh.vertexShader,/modelMatrix\*rfLocal/);assert.match(sh.vertexShader,/instanceMatrix\*rfLocal/);
    for(const v of [1,2,3,0]){a.inspect(v);assert.equal(sh.uniforms.rockView.value,v)}
    assert.throws(()=>a.inspect(4));a.update(true);assert.equal(sh.uniforms.facies.value,false);a.dispose();
  }
});

import {coastalCut} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {windStone} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Tidal breaks retain the channel and lee caps do not cover the whole slab",()=>{
  for(const s of [-1,1])for(let d=0;d<310;d+=6){
    assert.deepEqual(coastalCut(s*49,-2,d),[s*49,-2]);
    for(const h of [1,4,9,26,82]){const [x,y]=coastalCut(s*49,h,d);assert.ok(x*s>=43&&y>0)}
  }
  assert.equal(windStone(.2,-.4,.2).snow,0);assert.equal(windStone(.2,.8,.2).snow,1);
});

import {strataSet} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {scans} from "../examples/make-it-real/sediment.mjs";
test("independent metric layers require complete licensed maps",()=>{
  assert.throws(()=>strataSet(null,face,[scans[0]]));
  assert.throws(()=>strataSet(null,face,[scans[0],{name:"missing",width:1,maps:{}}]));
  assert.deepEqual(scans.map(s=>s.width),[90,2.53]);
  for(const scan of scans)for(const url of Object.values(scan.maps)){
    assert.equal(Buffer.from(url.split(",")[1],"base64").toString("ascii",8,12),"WEBP");
  }
});

test("a shared drainage field can isolate colour, wet highlights and growth",()=>{
  const mat={onBeforeCompile(){},customProgramCacheKey:()=>"test"};
  const rock=outcrop(null,mat,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  const s={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  mat.onBeforeCompile(s);
  for(const k of ["iron","polish","growth"]){
    rock.update(true,true,true,true,true,false,{runoff:true,[k]:true});
    for(const j of ["iron","polish","growth"])assert.equal(s.uniforms[j].value,j===k);
    assert.equal(s.uniforms.runoff.value,true);
  }
  rock.update(false);
  assert.equal(s.uniforms.runoff.value,false);
  assert.match(s.fragmentShader,/float catchment/);
});
