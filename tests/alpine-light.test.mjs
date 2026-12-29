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
