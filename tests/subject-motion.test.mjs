// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {bounds} from "../skills/folkex-blender-studio/scripts/subject-motion.mjs";
test("motion mask rejects open or flat regions and copies its bounds",()=>{
  const s=[7,3.2,8],v=bounds(s);s[0]=0;
  assert.equal(v[0],7);
  for(const bad of [s,[1,1],[3,-2,1],[1,Infinity,2]])assert.throws(()=>bounds(bad));
});
