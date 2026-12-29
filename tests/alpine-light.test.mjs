// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {irradiance} from "../skills/folkex-blender-studio/scripts/alpine-light.mjs";
test("sun energy stays in the HDR lobe and ground bounce is restrained",()=>{
  const zenith=irradiance(1,0),disk=irradiance(.6,1);
  assert.ok(zenith[2]>zenith[0]&&disk[0]>12&&disk[0]>disk[2]);
  assert.ok(irradiance(-1,0).every(v=>v>=0&&v<.2));
});

import * as T from "three";
import {anchorSun} from "../skills/folkex-blender-studio/scripts/alpine-light.mjs";
test("Snap lateral movement in light space, retain depth on the sun axis",()=>{
  const dir=new T.Vector3(-.52,.58,-.7).normalize(),p=new T.Vector3(.01,.01,.02);
  const anchor=anchorSun(T,dir,100,1000),out=new T.Vector3();
  anchor(out,p);
  assert.ok(out.clone().cross(dir).length()<1e-6&&Math.abs(out.dot(dir)-p.dot(dir))<1e-6);
  assert.throws(()=>anchorSun(T,new T.Vector3(),1,1));
});

import {skyTransmission} from "../skills/folkex-blender-studio/scripts/alpine-light.mjs";
import {snowBeams} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("Direct light tracks the cloud texture and headlights restore seeded flake positions",()=>{
  const data=new Uint8Array(64);
  const sky={visible:true,material:{uniforms:{uSun:{value:new T.Vector3(1,1,1).normalize()},
    uTime:{value:3},uAltitude:{value:700},uCloudCover:{value:.52},uVolume:{value:{image:{width:4,data}}}}}};
  const pt=new T.Vector3(0,40,-100);
  assert.equal(skyTransmission(sky,pt),1);data.fill(255);
  assert.ok(Math.abs(skyTransmission(sky,pt)-.648)<1e-6);
  sky.visible=false;assert.equal(skyTransmission(sky,pt),1);
  const beam=snowBeams(T);beam.update(true,5,160);
  const g=beam.root.geometry.attributes,sample=g.position.array.slice();
  assert.ok(g.color.array.some(v=>v>.51));
  beam.update(true,10,330);beam.update(true,5,160);assert.deepEqual(g.position.array,sample);
  beam.update(false,0,0);assert.equal(beam.root.visible,false);beam.dispose();
});

import {lightShift,cloudBanks} from "../skills/folkex-blender-studio/scripts/alpine-light.mjs";
test("Receivers along the same sun ray share a fixed field reference regardless of camera",()=>{
  const dir={x:.3,y:.5,z:-.2},p={x:13,y:7,z:-208},q={x:16,y:12,z:-210};
  const a=lightShift(p,dir,1200,8),b=lightShift(q,dir,1200,8);
  assert.ok(a.every((v,i)=>Math.abs(v-b[i])<1e-8));
  assert.notDeepEqual(a,lightShift(p,dir,1200,9));
  assert.throws(()=>lightShift(p,{...dir,y:0},1200,0));
});

test("Receiver lighting releases an inherited hook before a vehicle is repainted",()=>{
  const scene=new T.Scene(),jet=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial());
  scene.add(jet);
  const light=cloudBanks(T,scene,null,{winter:true,direction:new T.Vector3(.3,.5,-.2)});
  const inherited=jet.material.onBeforeCompile;
  light.update(.5,true);
  assert.notEqual(jet.material.onBeforeCompile,inherited);
  light.unbind(jet);
  assert.equal(jet.material.onBeforeCompile,inherited);
  assert.equal(Object.hasOwn(jet.material,"onBeforeCompile"),false);
  jet.material.dispose();
  jet.material=new T.MeshPhysicalMaterial();
  const coat=()=>{};jet.material.onBeforeCompile=coat;
  light.bind(jet);
  assert.notEqual(jet.material.onBeforeCompile,coat);
  light.dispose();
  assert.equal(jet.material.onBeforeCompile,coat);
  assert.equal(Object.hasOwn(jet.material,"customProgramCacheKey"),false);
  jet.geometry.dispose();jet.material.dispose();
});

test("receiver and water contrast follow the same switch and release cleanly",()=>{
  const root=new T.Scene(),face=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial());
  root.add(face);
  const source="vec2 p=vWorld.xz*vec2(.23,.65); grad*=uChop; peak*7.5+glitter*.42";
  const water={fragmentShader:source,uniforms:{}};
  const light=cloudBanks(T,root,null,{winter:true,direction:new T.Vector3(.3,.5,-.2),water});
  light.update(3,true,.9,true);
  const shader={uniforms:{},vertexShader:"#include <project_vertex>",fragmentShader:"#include <lights_fragment_end>"};
  face.material.onBeforeCompile(shader);
  assert.match(shader.fragmentShader,/directSpecular=shine/);
  assert.match(water.fragmentShader,/p\+=drift/);
  assert.equal(shader.uniforms.cloudRim,water.uniforms.cloudRim);
  assert.equal(water.uniforms.cloudRim.value,true);
  light.update(3,true,.9,false);
  assert.equal(shader.uniforms.cloudRim.value,false);
  light.update(3,false,1,true);
  assert.equal(shader.uniforms.cloudRim.value,false);
  light.dispose();
  assert.equal(water.fragmentShader,source);
  assert.equal(water.uniforms.cloudRim,undefined);
  face.geometry.dispose();face.material.dispose();
});
