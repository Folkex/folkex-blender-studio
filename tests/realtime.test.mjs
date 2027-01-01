// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {policy,realTime,surfaceProfile} from "../skills/folkex-blender-studio/scripts/realtime.mjs";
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

import {featureReach} from "../skills/folkex-blender-studio/scripts/realtime.mjs";
test("host units, FOV and display scale preserve the physical cutover",()=>{
  const metres=featureReach(.14,1);
  assert.ok(Math.abs(featureReach(.14,1,{unitsPerMetre:100})-100*metres)<1e-8);
  assert.equal(featureReach(.14,1,{height:1440}),2*metres);
  assert.ok(featureReach(.14,1,{fov:68})<metres);
  assert.throws(()=>featureReach(1,0));assert.throws(()=>featureReach(1,1,{fov:180}));
  const f=Object.freeze({pixels:true,range:true,compact:true,balance:true});
  for(const level of ["low","medium","high"]){
    const off={...f,pixels:false};
    assert.ok(policy("chase",level,f).trees<policy("chase",level,off).trees);
    assert.ok(policy("coast",level,f).frontage<policy("coast",level,off).frontage);
    assert.ok(policy("rally",level,f).boughLimit>0);
  }
  assert.equal(policy("rally","ultra",f).boughLimit,undefined);
});

test("an alternate centimetre host follows camera zoom and render resolution",()=>{
  const pose=Object.freeze({x:310,y:1200,steer:-.25}),flags=Object.freeze({pixels:true,range:true,compact:true,balance:true});
  const renderer={domElement:{height:720}},camera={angle:49,getEffectiveFOV(){return this.angle}};
  const runtime=realTime({scene:"coast",camera,renderer,draw:(p,f,original,level,q)=>{
    assert.equal(p,pose);return q.frontage*100;
  }});
  const base=runtime.render(pose,flags,false,"high");
  assert.ok(Math.abs(base-featureReach(.19,.88,{fov:49,unitsPerMetre:100}))<1e-6);
  renderer.domElement.height=360;
  assert.equal(runtime.render(pose,flags,false,"high"),base*.5);
  camera.angle=27;
  assert.ok(runtime.render(pose,flags,false,"high")>base*.5);
  renderer.domElement.height=2160;
  assert.equal(runtime.render(pose,flags,false,"high"),23100);
  runtime.dispose();
});

test("the reach switch preserves Ultra and only shrinks resolved distance at lower density",()=>{
  const base={balance:true,range:true,compact:true,pixels:true},on={...base,reach:true};
  const dist=(scene,tier,settings,height=720)=>policy(scene,tier,settings,{height});
  for(const [scene,property] of [["chase","stoneReach"],["coast","frontage"],["rally","boughLimit"]]){
    const a=dist(scene,"high",base)[property],b=dist(scene,"high",on)[property];
    assert.ok(b>0&&b<a);
    assert.ok(dist(scene,"high",on,360)[property]<b);
    assert.equal(dist(scene,"ultra",base)[property],dist(scene,"ultra",on)[property]);
  }
  for(const tier of ["low","medium","high"]){
    const q=dist("chase",tier,on);
    assert.ok(q.shadowEnd>=45&&q.shadowEnd<=110);
    if(tier==="high"){
      assert.equal(q.shadowEnd,110);
      assert.ok(dist("chase",tier,on,360).shadowEnd<110);
    }
    assert.ok(q.rockBands[0]>q.rockBands[1]&&q.rockBands[1]>=90);
  }
});

test("Route limits only refine projected tiers and leave the full reference intact",()=>{
  const current=Object.freeze({balance:true,range:true,compact:true,pixels:true,reach:true});
  const fit=Object.freeze({...current,routeFit:true});
  for(const [scene,property] of [["chase","stoneReach"],["coast","frontage"],["rally","boughLimit"]]){
    const full=policy(scene,"ultra",fit);
    assert.equal(full[property],policy(scene,"ultra",current)[property]);
    assert.equal(full.quayBack,undefined);
    assert.ok(policy(scene,"high",fit)[property]<policy(scene,"high",current)[property]);
    for(const k of Object.keys(current)){
      assert.equal(policy(scene,"high",{...fit,[k]:false})[property],
        policy(scene,"high",{...current,[k]:false})[property]);
    }
    for(const height of [270,540,720,1080,1440,2160]){
      for(const level of ["low","medium","high"]){
        const q=policy(scene,level,fit,{height});
        assert.ok(q[property]>0&&q[property]<=policy(scene,level,current,{height})[property]);
        if(scene==="coast")assert.ok(q.quayBack>=142&&q.quayBack<=247);
        if(scene==="chase")assert.ok(q.rockBands[0]>q.rockBands[1]&&q.shadowEnd>=45);
      }
    }
  }
});

test("Near crown limits leave the forest horizon and Ultra untouched",async()=>{
  const {policy}=await import("../skills/folkex-blender-studio/scripts/realtime.mjs");
  const f={range:true,balance:true,compact:true,pixels:true,reach:true,routeFit:true};
  const plain=policy("chase","high",f),next=policy("chase","high",{...f,crownBudget:true});
  assert.equal(next.trees,plain.trees);assert.ok(next.crownReach<plain.trees*165);
  assert.equal(policy("chase","ultra",{...f,crownBudget:true}).crownReach,undefined);
});

test("A second host can supply feature widths while respecting preset limits",async()=>{
  const {policy}=await import("../skills/folkex-blender-studio/scripts/realtime.mjs");
  const flags={compact:true,range:true,balance:true,reach:true,routeFit:true,pixels:true,crownBudget:true,detailScale:true};
  const custom={height:540,fov:61,frameMetres:.24,sprayMetres:.1,plateMetres:.28,boughMetres:.084};
  for(const [scene,field] of [["chase","crownReach"],["coast","frontage"],["rally","boughLimit"]]){
    const a=policy(scene,"high",flags,custom),b=policy(scene,"high",flags,{...custom,height:270});
    assert.ok(a[field]>0&&b[field]<=a[field]);
    assert.deepEqual(policy(scene,"ultra",flags,custom),policy(scene,"ultra",flags));
    assert.deepEqual(policy(scene,"medium",{...flags,detailScale:false},custom),
      policy(scene,"medium",{...flags,detailScale:false},{height:540,fov:61}));
    assert.equal(a.flags.river,undefined);
  }
  assert.throws(()=>policy("coast","high",flags,{frameMetres:-1}));
  assert.equal(policy("coast","low",{...flags,reflections:false}).flags.reflections,false);
});

test("surface controls are opt-in, validated and separate from simulation",()=>{
  const profile=Object.freeze({formationMetres:37,seamMetres:4,plantCover:0,facadeMetres:1.8,detailPixels:1.6});
  const flags=Object.freeze({balance:true,siteScale:true});
  for(const scene of ["chase","coast","rally"])for(const level of ["low","medium","high","ultra"]){
    assert.deepEqual(policy(scene,level,flags,profile).flags.surfaceProfile,profile);
    const applied=policy(scene,level,flags,profile).flags;
    assert.equal(policy(scene,level,{...applied,siteScale:false},profile).flags.surfaceProfile,undefined);
  }
  for(const key of Object.keys(profile)){
    for(const x of [NaN,-1,Infinity])assert.throws(()=>surfaceProfile({[key]:x}),RangeError);
  }
  assert.throws(()=>surfaceProfile({plantCover:1.2}),RangeError);
});

test("scene profiles preserve physical wavelengths and host values across tiers",async()=>{
  const {sceneDetail,policy}=await import("../skills/folkex-blender-studio/scripts/realtime.mjs");
  for(const scene of ["coast","chase","rally"]){
    let prior=Infinity;
    const settings=Object.freeze({plantCover:0,formationMetres:40,seamMetres:4,facadeMetres:1.35});
    for(const level of ["low","medium","high","ultra"]){
      const {detailPixels,...profile}=sceneDetail(scene,level,settings);
      assert.deepEqual(profile,settings);assert.ok(detailPixels<prior);prior=detailPixels;
      const on=policy(scene,level,{sceneDetail:true,siteScale:true},settings).flags;
      assert.deepEqual(on.surfaceProfile,{detailPixels,...settings});
      assert.equal(policy(scene,level,{sceneDetail:true},settings).flags.surfaceProfile,undefined);
    }
  }
  assert.throws(()=>sceneDetail("other","high"),RangeError);
  assert.throws(()=>sceneDetail("rally","invalid"),RangeError);
  assert.throws(()=>sceneDetail("coast","high",{detailPixels:0}),RangeError);
});

test("the three footprint curves respect host settings without moving surfaces",async()=>{
  const {routeFootprint,sceneDetail}=await import("../skills/folkex-blender-studio/scripts/realtime.mjs");
  for(const name of ["chase","coast","rally"]){
    let previous=Infinity;
    for(const level of ["low","medium","high","ultra"]){
      const settings=routeFootprint(name,level);
      assert.ok(settings.detailPixels<previous);
      previous=settings.detailPixels;
      assert.deepEqual({...settings,detailPixels:1},{...sceneDetail(name,level),detailPixels:1});
      assert.equal(routeFootprint(name,level,{detailPixels:1.42}).detailPixels,1.42);
    }
  }
});
