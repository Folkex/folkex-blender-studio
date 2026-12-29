// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {column,airlight} from "../skills/folkex-blender-studio/scripts/airlight.mjs";
test("air density decreases with altitude and scales with distance",()=>{
  assert.equal(column(-2,250,165),250);
  assert.ok(column(80,250,165)>column(240,250,165));
  assert.throws(()=>column(10,2,-5));
  const p=airlight({}, {clone:()=>({normalize:()=>1})});
  p.update(true);assert.ok(p.uniforms.airDensity.value>0);
  p.update(false);assert.equal(p.uniforms.airDensity.value,0);
});
