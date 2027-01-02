// SPDX-FileCopyrightText: 2027 Folkex
// SPDX-License-Identifier: MIT
import {test} from "node:test";
import assert from "node:assert/strict";
import {governor} from "../skills/folkex-blender-studio/scripts/budget.mjs";
import {policy} from "../skills/folkex-blender-studio/scripts/realtime.mjs";

test("slow startup respects the 12 sample boundary, load fraction and target",()=>{
  for(const [ms,count,on,want] of [[95,1,true,"high"],[35,8,true,"high"],[35,9,true,"medium"],
    [77,9,true,"low"],[77,12,false,"high"],[17,12,true,"high"]]){
    const g=governor({ceiling:"high"});
    for(let i=0;i<12;i++)assert.equal(g.sample(i<count?ms:16,true,on),i<11?"high":want);
  }
  const g=governor({target:30,start:"medium",ceiling:"medium"});
  for(let i=0;i<11;i++)g.sample(120,true,true);
  g.reset();
  for(let i=0;i<12;i++)assert.equal(g.sample(40,true,true),"medium");
  g.reset();
  for(let i=0;i<12;i++)g.sample(120,true,true);
  assert.equal(g.get(),"low");
  for(let i=0;i<720;i++)g.sample(13,true,true);
  assert.equal(g.get(),"medium");
});
test("the offscreen scale preserves Ultra, manual limits and the host flags",()=>{
  for(const scene of ["chase","coast","rally"]){
    const mask=Object.freeze({balance:true,steadyPass:true,fastStart:true});
    const low=policy(scene,"low",mask);
    assert.equal(low.sceneScale,.5);
    assert.equal(policy(scene,"medium",mask).sceneScale,1);
    assert.equal(policy(scene,"high",mask).reflectionScale,.75);
    assert.equal(policy(scene,"ultra",mask).reflectionScale,undefined);
    for(const f of [{...mask,balance:false},{...mask,fastStart:false}])
      assert.equal(policy(scene,"low",f).sceneScale,undefined);
  }
});
