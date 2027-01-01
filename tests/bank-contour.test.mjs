// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import test from "node:test";
import * as T from "three";
import {bankContour} from "../skills/folkex-blender-studio/scripts/swell.mjs";

test("bank contact uses the nearest crossing on each side and rolls by station",()=>{
  function edge(x){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(
      [x-2,-2,0,x+2,2,0,x-2,-2,-80,x+2,2,-80],3));
    g.setIndex([0,1,2,2,1,3]);return {geometry:g};
  }
  const c=bankContour([edge(-32),edge(41),edge(26)],d=>d*.1,0,0,100);
  const data=new Float32Array(130);
  c.window(0,data);
  assert.equal(data[0],32);assert.equal(data[1],26);
  assert.equal(data[10],34);assert.equal(data[11],24);
  c.window(20,data);
  assert.equal(data[0],34);assert.equal(data[1],24);assert.equal(data[32],1e4);
  assert.throws(()=>c.window(0,new Float32Array(129)),RangeError);
});
