// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {Reflector} from "three/addons/objects/Reflector.js";
import {outdoorLayers,noiseField} from "../skills/folkex-blender-studio/scripts/outdoor.mjs";
import {makeReal, frameStats} from "../skills/folkex-blender-studio/scripts/make-real.mjs";

function fixture() {
  const scene=new T.Scene(), renderer={isWebGLRenderer:true,shadowMap:{enabled:false},toneMapping:T.NoToneMapping};
  const metal=new T.MeshStandardMaterial({name:"steel"});
  const a=new T.Mesh(new T.BoxGeometry(),metal), b=a.clone(), c=a.clone();
  c.userData.folkexSkip=true;
  const camera=new T.PerspectiveCamera();
  camera.position.set(0,1,7);
  scene.add(a,b,c,camera);
  return {scene, renderer, metal, a, b, c, camera, haze:{density:.008,color:0xaaaabb}};
}
test("material sharing, opt-out, transforms and reversal",()=>{
  const f=fixture(), {a,b,c,metal,scene,renderer,camera}=f, pose=camera.matrix.toArray();
  const pass=makeReal(T,f);
  assert.equal(a.material,b.material);
  assert.notEqual(a.material,metal);
  assert.equal(c.material,metal);
  assert.equal(metal.metalness,0);
  assert.deepEqual(camera.position.toArray(),[0,1,7]);
  assert.deepEqual(camera.matrix.toArray(),pose);
  assert.ok(scene.fog && renderer.shadowMap.enabled);
  pass.restore();
  pass.restore();
  assert.equal(scene.fog,null);
  assert.equal(a.material,metal);
  assert.equal(b.material,metal);
  assert.equal(a.castShadow,false);
  assert.equal(scene.children.length,4);
  assert.equal(renderer.toneMapping,T.NoToneMapping);
  assert.equal(renderer.shadowMap.enabled,false);
});
test("quality controls only the registered visual layers",()=>{
  const f=fixture(), after=new T.Group(), before=new T.Group();
  after.visible=false;
  f.layers={rain:{before,after}};
  for(const quality of ["low","medium","high","ultra"]) {
    const {restore}=makeReal(T,{...f,quality});
    assert.equal(after.visible,quality==="high"||quality==="ultra");
    assert.equal(before.visible,!after.visible);
    restore();
    assert.ok(before.visible && !after.visible);
  }
  assert.throws(()=>makeReal(T,{...f,quality:"invalid"}));
  assert.equal(f.scene.children.length,4);
});
test("protect authored lighting, maps and subsequent artist changes",()=>{
  const f=fixture(), authored=new T.MeshStandardMaterial({name:"Wood",roughnessMap:new T.Texture()});
  f.a.material=[authored,f.metal];
  f.scene.add(new T.PointLight());
  const pass=makeReal(T,{...f,effects:{tone:false,haze:false}});
  assert.equal(f.a.material[0],authored);
  assert.equal(f.scene.children.length,5);
  assert.equal(f.renderer.shadowMap.enabled,false);
  f.b.material=authored;
  pass.restore();
  assert.equal(f.b.material,authored);
});
test("frame intervals use nearest-rank p95",()=>{
  assert.deepEqual(frameStats([20,10,0,NaN,18,15]), {frames:4,medianMs:16.5,p95Ms:20});
});

test("outdoor layers are opt-in, synchronized and disposable",()=>{
  const f=fixture(), skyOnly=outdoorLayers(T);
  assert.equal(skyOnly.lake,null);
  skyOnly.dispose();
  const setup=outdoorLayers(T,{Reflector,water:{span:1000,height:6}});
  const {lake,sky}=setup;
  f.scene.add(sky,lake);
  const active=makeReal(T,{...f,layers:{sky:{after:sky},water:{after:lake}}});
  assert.ok(lake.visible && sky.visible);
  assert.equal(lake.position.y,6);
  setup.update(3.4);
  assert.equal(lake.material.uniforms.uTime.value,3.4);
  assert.equal(sky.material.uniforms.uTime.value,3.4);
  active.restore();
  assert.ok(!lake.visible && !sky.visible);
  setup.dispose();
  setup.dispose();
  assert.equal(f.scene.children.length,4);
  assert.throws(()=>setup.update(0));
});

test("reject missing Reflector, invalid scale and mismatched sky parameters",()=>{
  for(const config of [{water:{span:2}},{Reflector,water:{span:0}},{direction:[0,-1,0]},{cover:2}])
    assert.throws(()=>outdoorLayers(T,config));
  const a=noiseField(T,101), b=noiseField(T,101);
  assert.deepEqual(a.image.data,b.image.data);
  a.dispose(); b.dispose();
});
