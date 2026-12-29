// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {curve,cinema} from "../skills/folkex-blender-studio/scripts/cinema.mjs";
test("filmic curve is monotone, preserves black and caps extreme intensities",()=>{
  assert.equal(curve(0),0);assert.equal(curve(100),1);
  for(let i=0;i<100;i++)assert.ok(curve(i*.1)<=curve((i+1)*.1));
  const f=cinema();f.update(true,7,.9);assert.equal(f.uniforms.glare.value,.45);
  assert.throws(()=>f.update(true,NaN));
  f.update(false);assert.equal(f.grade.value,false);
});
