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

test("local mist uses a copy of this frame's matrix and resets on rollback",()=>{
  const f=mist({isData3DTexture:true}),elements=Array.from({length:16},(_,i)=>i);
  f.update(6,true,"high",.7,{elements});
  elements[0]=12;
  assert.equal(f.uniforms.fogWorldToClip.value[0],0);
  assert.equal(f.uniforms.fogTerrain.value,true);
  f.update(6,false,"high",.7);
  assert.equal(f.uniforms.fogTerrain.value,false);
  assert.throws(()=>f.update(6,true,"high",.7,{elements:[2]}),RangeError);
});
