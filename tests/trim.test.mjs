// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {validateParts} from "../skills/folkex-blender-studio/scripts/trim.mjs";
import {jetTrim,carTrim} from "../examples/make-it-real/trim-data.mjs";
test("baked parts stay inside the local vehicle envelope",()=>{
  for(const [parts,limit] of [[jetTrim,6.88],[carTrim,2.22]]){
    assert.ok(validateParts(parts).length<=5);
    for(const part of parts)assert.ok(part[4].every(x=>Math.abs(x)<limit));
  }
  assert.throws(()=>validateParts([["bad",1,0,.5,[1,2,3],[0,1,2]]]));
});
