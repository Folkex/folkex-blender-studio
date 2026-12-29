// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {mist,weatherSteps} from "../skills/folkex-blender-studio/scripts/mist.mjs";
test("weather has a fixed, seekable sample budget",()=>{
  assert.deepEqual(["low","medium","high","ultra"].map(weatherSteps),[4,8,12,18]);
  assert.throws(()=>mist(null));
  const f=mist({isData3DTexture:true});
  f.update(11,true);f.update(2,true,"low",1.5);
  assert.equal(f.uniforms.fogTime.value,2);assert.equal(f.uniforms.fogDensity.value,1);
  f.update(4,false);assert.equal(f.uniforms.fogCount.value,0);
});
