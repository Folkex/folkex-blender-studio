// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {field,relief} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("both seeded banks leave room for wings and retain submerged edges",()=>{
  const f=relief(),g=relief();
  assert.throws(()=>field(.25));
  for(const s of [-1,1])for(let d=-100;d<4400;d+=31){
    assert.ok(f(d,0,s)[1]<0);
    assert.deepEqual(f(d,.31,s),g(d,.31,s));
    assert.ok(f(d,0,s)[0]*s>=24&&f(d,1,s)[1]>90);
  }
});
