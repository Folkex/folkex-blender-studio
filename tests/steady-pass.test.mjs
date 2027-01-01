// SPDX-FileCopyrightText: 2027 Folkex
// SPDX-License-Identifier: MIT
import {test} from "node:test";
import assert from "node:assert/strict";
import {policy,reflectionBudget} from "../skills/folkex-blender-studio/scripts/realtime.mjs";
import {governor} from "../skills/folkex-blender-studio/scripts/budget.mjs";
test("steady reflections keep Ultra and host sizes",()=>{
  assert.equal(reflectionBudget("ultra"),1);
  assert.throws(()=>reflectionBudget("invalid"));
  for(const scene of ["chase","coast","rally"]){
    const flags={siteScale:true,routeFootprint:true,sceneDetail:true,steadyPass:true,balance:true};
    const high=policy(scene,"high",flags,{detailPixels:1.63});
    assert.equal(high.flags.surfaceProfile.detailPixels,1.63);
    assert.ok(high.reflectionScale<1);
    const off=policy(scene,"ultra",{...flags,steadyPass:false});
    const on=policy(scene,"ultra",flags);
    assert.deepEqual(off.flags.surfaceProfile,on.flags.surfaceProfile);
    assert.equal(on.reflectionScale,undefined);
    assert.equal(policy(scene,"high",{...flags,balance:false}).reflectionScale,undefined);
  }
});
test("the smaller branch transition preserves the cover envelope and a host override",()=>{
  const mask={balance:true,range:true,pixels:true,compact:true,reach:true,routeFit:true,detailScale:true,crownBudget:true};
  const a=policy("chase","high",mask),b=policy("chase","high",{...mask,steadyPass:true});
  assert.ok(b.crownReach<a.crownReach&&b.crownReach>=27);
  assert.equal(a.trees,b.trees);
  const host={sprayMetres:.16};
  assert.equal(policy("chase","high",mask,host).crownReach,policy("chase","high",{...mask,steadyPass:true},host).crownReach);
});
test("the adaptive hold rejects a short recovery after an expensive turn",()=>{
  const b=governor({start:"high",ceiling:"high",windowSize:10});
  for(let i=0;i<20;i++)b.sample(22,true);
  assert.equal(b.get(),"medium");
  for(let i=0;i<100;i++)b.sample(9,true);
  assert.equal(b.get(),"medium");
  for(let i=0;i<20;i++)b.sample(9,true);
  assert.equal(b.get(),"high");
});
