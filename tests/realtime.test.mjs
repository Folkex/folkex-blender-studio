// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {policy,realTime} from "../skills/folkex-blender-studio/scripts/realtime.mjs";
test("scene policies never enable an opted-out layer or change the source settings",()=>{
  const flags=Object.freeze({balance:true,film:false,light:true,mist:true});
  for(const scene of ["rally","coast","chase"])for(const tier of ["low","medium","high","ultra"]){
    const q=policy(scene,tier,flags);assert.equal(q.flags.film,false);assert.notEqual(q.flags,flags);
  }
  assert.equal(policy("chase","low",flags).flags.light,false);
  assert.equal(policy("chase","high",flags).fog,"medium");
  assert.equal(policy("rally","low",{shadows:true}).flags.shadows,true);
  assert.throws(()=>policy("unknown","high",flags));
});
test("runtime controls only rendering, restores the original and cleans up in reverse",()=>{
  const calls=[],p=Object.freeze({x:1});
  const r=realTime({scene:"coast",draw:(pose,f,before)=>{assert.equal(p,pose);calls.push([f,before])}});
  r.own({dispose(){calls.push(1)}});r.own({dispose(){calls.push(2)}});
  r.render(p,{life:true},true);r.render(p,{life:true});
  for(let i=0;i<125;i++)r.sample(26);
  assert.equal(r.get(),"medium");r.dispose();r.dispose();
  assert.deepEqual(calls,[[{},true],[{life:true},false],2,1]);
  assert.throws(()=>r.render(p,{}));
});

test("low budgets omit optional small details without affecting other levels",()=>{
  const original=Object.freeze({balance:true,cover:true,rooms:true,streets:true});
  assert.ok(!policy("chase","low",original).flags.cover);
  assert.ok(!policy("coast","low",original).flags.rooms);
  assert.ok(!policy("coast","low",original).flags.streets);
  assert.deepEqual(policy("coast","high",original).flags,original);
});

test("Stone radius scales in metres and only upper tiers cast local port shadows",()=>{
  const tiers=["low","medium","high","ultra"];
  assert.deepEqual(tiers.map(t=>policy("chase",t,{balance:true}).stoneReach),[90,133,192,254]);
  assert.deepEqual(tiers.map(t=>policy("coast",t,{balance:true}).castPort),[false,false,true,true]);
  assert.equal(policy("chase","high",{}).stoneReach,undefined);
});

test("Distance budgets preserve host choices and retain far rocks at Ultra",()=>{
  const flags={balance:true,range:true,rooms:false,scan:false};
  const a=policy("chase","low",flags),b=policy("chase","ultra",flags);
  assert.deepEqual(b.rockBands,[810,415]);assert.ok(a.rockBands[0]<b.rockBands[0]);
  assert.equal(b.flags.scan,false);assert.equal(a.flags.stratum,false);
  assert.equal(policy("coast","high",flags).flags.rooms,false);
  assert.equal(policy("rally","low",flags).flags.outcrops,false);
  assert.equal(policy("coast","high",flags).frontage,306);
  assert.equal(policy("chase","high",{...flags,balance:false}).rockBands,undefined);
});

test("Compact detail retains the full Ultra budget and respects manual choices",()=>{
  const layers=Object.freeze({range:true,balance:true,compact:true,light:false});
  for(const tier of ["low","medium","high"]){
    const a=policy("chase",tier,layers),b=policy("chase",tier,{...layers,compact:false});
    assert.ok(a.trees<b.trees&&a.stoneReach<b.stoneReach);assert.equal(a.flags.light,false);
    assert.ok(policy("coast",tier,layers).frontage<policy("coast",tier,{...layers,compact:false}).frontage);
  }
  assert.equal(policy("chase","ultra",layers).stoneReach,254);
});
