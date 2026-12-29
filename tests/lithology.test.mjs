// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {scaleOf,outcrop} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {face} from "../examples/make-it-real/rock-face.mjs";
test("Metric pitch and embedded CC0 stone plates",()=>{
  assert.equal(scaleOf(2.7,100),1/270);
  for(const s of [0,Infinity,-1,NaN])assert.throws(()=>scaleOf(s));
  const data=Object.values(face);
  assert.equal(data.length,3);
  for(const url of data)assert.equal(Buffer.from(url.split(",")[1],"base64").toString("ascii",8,12),"WEBP");
});
test("Outcrop keeps host hooks, validates all maps and returns the material",()=>{
  const saved=()=>3,m={onBeforeCompile:saved,customProgramCacheKey:()=>"rock"};
  assert.throws(()=>outcrop(null,m,{}));
  const a=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  a.update(true);assert.match(m.customProgramCacheKey(),/rock-face/);
  a.dispose();assert.equal(m.onBeforeCompile,saved);assert.equal(m.customProgramCacheKey(),"rock");
});
