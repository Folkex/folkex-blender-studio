// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {visibility} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("pine detail and draw range scale together",()=>{
  assert.deepEqual([-150,-50,0,165,166,784,785].map(x=>visibility(x)),[-1,0,0,0,1,1,-1]);
  assert.equal(visibility(120,.5),1);
  assert.equal(visibility(400,.5),-1);
});
