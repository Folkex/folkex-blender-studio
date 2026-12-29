// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import test from "node:test";
import {splitPosition,compare} from "../skills/folkex-blender-studio/scripts/comparison.mjs";
test("bounded divider, keyboard input, descriptions and cleanup",()=>{
  const stage=new EventTarget(),range=new EventTarget();
  let position,aria;
  stage.style={setProperty:(key,value)=>position=value};range.type="range";
  range.setAttribute=(k,v)=>aria=v;
  const c=compare(stage,range);
  assert.equal(position,"50%");assert.equal(range.value,"50");
  c.set(-1);assert.equal(position,"0%");
  assert.equal(splitPosition(101),100);assert.throws(()=>c.set(Infinity));
  range.valueAsNumber=31;range.dispatchEvent(new Event("input"));
  assert.equal(position,"31%");assert.match(aria,/69% after/);
  c.dispose();range.valueAsNumber=49;range.dispatchEvent(new Event("input"));
  assert.equal(position,"31%");assert.throws(()=>compare(stage,{}));
});
