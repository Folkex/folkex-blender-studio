// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {wearPlate} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("tile gradients and roughness are varied, bounded and repeatable",()=>{
  const tile=wearPlate(64);
  assert.deepEqual(tile,wearPlate(64));
  assert.notDeepEqual(tile,wearPlate(64,21));
  assert.equal(tile.length,64*64*4);
  for(let j=0;j<4;j++)assert.ok(new Set(tile.filter((_,i)=>i%4===j)).size>9);
  assert.throws(()=>wearPlate(0));
});
