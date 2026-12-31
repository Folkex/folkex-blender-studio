// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {patina,wearPlate} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("tile gradients and roughness are varied, bounded and repeatable",()=>{
  const tile=wearPlate(64);
  assert.deepEqual(tile,wearPlate(64));
  assert.notDeepEqual(tile,wearPlate(64,21));
  assert.equal(tile.length,64*64*4);
  for(let j=0;j<4;j++)assert.ok(new Set(tile.filter((_,i)=>i%4===j)).size>9);
  assert.throws(()=>wearPlate(0));
});

test("removing wear preserves inherited and custom hooks across finish swaps",()=>{
  const defaults={onBeforeCompile(){},customProgramCacheKey(){return "default"}};
  for(const own of [true,false]){
    const material=Object.assign(Object.create(defaults),{name:"Body",isMeshStandardMaterial:true});
    if(own)Object.assign(material,defaults);
    const root={traverse:visit=>visit({isMesh:true,material})};
    const pass=patina({DataTexture:class{dispose(){}}},root,["Body"]);
    pass.dispose();
    for(const name of Object.keys(defaults)){
      assert.equal(material[name],defaults[name]);
      assert.equal(Object.hasOwn(material,name),own);
    }
  }
});

import {engineBand} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("Engine finish follows the six collars in body coordinates",()=>{
  for(let i=0;i<6;i++)for(const offset of [-.078,0,.078])assert.equal(engineBand(4+.16*i+offset),i);
  for(const z of [3.36,3.91,4.89,5])assert.equal(engineBand(z),-1);
});

test("the aircraft mask drives both nozzles and resets on a plain draw",async()=>{
  const {aircraft}=await import("../examples/make-it-real/plane.mjs");
  const jet=aircraft();
  const rings=jet.children.filter(x=>x.material?.uniforms?.burner);
  assert.equal(rings.length,2);
  for(const [on,expected] of [[true,true],[undefined,false]]){
    jet.userData.exhaust(6,false,on);
    for(const x of rings)assert.equal(x.material.uniforms.burner.value,expected);
  }
  jet.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
});

test("swapping an aircraft finish retains one wear tile until teardown",async()=>{
  const T=await import("three");
  const {aircraft}=await import("../examples/make-it-real/plane.mjs");
  const {surfacePass}=await import("../skills/folkex-blender-studio/scripts/physical.mjs");
  const jet=aircraft(),wear=patina(T,jet,["Enamel white","Glass"]);
  const tiles=new Set(),values=new Set();
  function inspect(){
    jet.traverse(m=>{
      if(!m.isMesh||m.material.name!=="Enamel white")return;
      const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
      m.material.onBeforeCompile(shader);
      tiles.add(shader.uniforms.wearTile.value);
      values.add(shader.uniforms.tempered);
    });
  }
  inspect();const [tile]=tiles;let disposed=0;tile.addEventListener("dispose",()=>disposed++);
  for(let i=0;i<3;i++){
    wear.unbind();const p=surfacePass(T,jet,{"Enamel white":"enamel"});
    wear.bind();inspect();wear.unbind();p.restore();
    wear.bind();inspect();
  }
  assert.equal(tiles.size,1);assert.equal(values.size,1);
  assert.equal(disposed,0);
  wear.dispose();wear.dispose();assert.equal(disposed,1);assert.throws(()=>wear.bind());
  jet.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
});

test("thermal collars reset independently of plume visibility",async()=>{
  const {aircraft}=await import("../examples/make-it-real/plane.mjs");
  const jet=aircraft();
  const rings=jet.children.filter(o=>o.material?.uniforms?.iris);
  assert.equal(rings.length,2);
  for(const on of [true,false,true,undefined]){
    jet.userData.exhaust(2,false,true,on);
    for(const o of rings)assert.equal(o.material.uniforms.iris.value,!!on);
  }
});
