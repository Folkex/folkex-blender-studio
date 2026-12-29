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

import {bankHeight} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("root height uses actual triangles on a bent, unequal strip",()=>{
  const pos={count:4,getX:i=>[1,3,2,6][i],getY:i=>[0,2,4,12][i]};
  assert.equal(bankHeight(pos,2,2,.5,0),3);
  assert.equal(bankHeight(pos,2,3.5,.5,0),6);
  assert.equal(bankHeight(pos,2,2.5,.5,0),4);
  assert.throws(()=>bankHeight(pos,2,8,.5,0));
});
