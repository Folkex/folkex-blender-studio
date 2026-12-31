// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {focus} from "../skills/folkex-blender-studio/scripts/swell.mjs";
test("ocean grid spans the original limits and concentrates around the jet",()=>{
  assert.deepEqual([-1,0,1].map(x=>focus(x,64,2700)),[-2700,0,2700]);
  for(let i=-100;i<100;i++)assert.ok(focus(i/100,64,2700)<focus((i+1)/100,64,2700));
  assert.ok(focus(.1,64,2700)<7);
});

import {riverStations} from "../skills/folkex-blender-studio/scripts/swell.mjs";
test("river centre sampling overlaps on either side of a station",()=>{
  const a=new Float32Array(9),b=new Float32Array(9);
  assert.equal(riverStations(Math.sin,31.999,a),-64);
  assert.equal(riverStations(Math.sin,32,b),-32);
  assert.deepEqual(a.slice(1),b.slice(0,8));
  assert.throws(()=>riverStations(Math.sin,1,new Float32Array(8)),RangeError);
});
