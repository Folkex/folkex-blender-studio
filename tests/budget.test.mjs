// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {detail,governor} from "../skills/folkex-blender-studio/scripts/budget.mjs";
test("adaptation resists a spike, changes one tier, waits and respects a ceiling",()=>{
  const gov=governor({windowSize:10,ceiling:"high"});
  function feed(ms,windows){for(let i=0;i<10*windows;i++)gov.sample(ms);return gov.get()}
  assert.equal(feed(30,1),"high");
  assert.equal(feed(16.7,1),"high");assert.equal(feed(21,2),"medium");
  assert.equal(feed(8,6),"medium");assert.equal(feed(8,1),"high");
  assert.equal(feed(9,12),"high");assert.equal(feed(40,10),"low");
  feed(8,4);gov.reset();assert.equal(feed(7,1),"low");
  assert.throws(()=>gov.sample(NaN));assert.throws(()=>governor({ceiling:"low"}));
});
test("scenery keeps foreground detail and reduces distant work independently of controls",()=>{
  assert.equal(detail("low",20),"full");assert.equal(detail("medium",76),"simple");
  assert.equal(detail("high",400),"cull");assert.equal(detail("ultra",600),"full");
  assert.throws(()=>detail("high",-10));assert.throws(()=>detail("fast",230));
});
