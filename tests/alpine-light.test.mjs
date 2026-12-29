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
