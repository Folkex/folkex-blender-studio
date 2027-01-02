// SPDX-FileCopyrightText: 2027 Folkex
// SPDX-License-Identifier: MIT
import {test} from "node:test";
import assert from "node:assert/strict";
import {plotProfile,districtPlan,skyline,bankProfile,portCrests} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("the shore plan retains its addresses and landmarks and mirrors the new spans",()=>{
  const {lots}=districtPlan(73,54,18);
  const revised=lots.map(l=>({...l,blockShape:true}));
  let frozen=0;
  for(const l of revised){
    const old=skyline({...l,blockShape:false},"districts"),next=skyline(l,"districts");
    assert.deepEqual(old.sections[0],next.sections[0]);
    if(old.landmark){assert.deepEqual(next,old);frozen++;continue}
    const p=next.sections[0];
    for(const k of next.sections.slice(1)){
      assert.ok(Math.abs(k.x-p.x)+k.w/2<=p.w/2+.0001);
      assert.ok(Math.abs(k.z-p.z)+k.l/2<=p.l/2+.0001);
      assert.ok(k.h>0&&k.w>0&&k.l>0);
    }
    for(const k of portCrests(l))assert.ok(Number.isFinite(k.x+k.y+k.z));
  }
  assert.equal(frozen,3);
  for(const depth of [2,5])for(const roofs of [true,false]){
    const profile=a=>bankProfile(a,18,54,"districts",depth,roofs).pixels;
    assert.notDeepEqual(profile(lots),profile(revised));
  }
});

test("real window returns remain on supported near lots outside the canal",async()=>{
  const {insetRooms}=await import("../skills/folkex-blender-studio/scripts/harbour.mjs");
  const zones=new Set();
  for(const lot of districtPlan(73,54,18).lots){
    for(const [x,y,z,w,h,l] of insetRooms({...lot,blockShape:true})){
      assert.ok(lot.row===0&&Math.abs(x)-w/2>54&&y-h/2>2.6&&Number.isFinite(z)&&l>0);
      zones.add(lot.zone);
    }
  }
  assert.equal(zones.size,3);
});

test("the approach to each occupied door remains open",async()=>{
  const {quayAccess,entranceWalk}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {lots}=districtPlan(73,54,18);
  for(const [parcels,count] of [[lots,28],[lots.map(plotProfile),29]]){
    const plan=quayAccess(parcels);
    assert.equal(plan.routes.length,count);
    const {parts,foliage}=entranceWalk(plan);
    assert.ok(parts.length&&foliage.length);
    for(const [x,y,z,w,h,l] of [...parts,...foliage]){
      assert.ok(Math.abs(x)-w/2>=69.5&&y-h/2>2.6&&Math.min(w,h,l)>0);
      for(const r of plan.routes)if(r.side*x>0)assert.ok(Math.abs(r.z-z)-l/2>=2.4);
    }
  }
});

test("district profiles share foundations, setbacks and both reflection depths",()=>{
  const old=districtPlan(73,54,18).lots.map(l=>({...l,blockShape:true}));
  const next=old.map(l=>({...l,districtCuts:true}));
  let fixed=0,round=0;
  for(const [i,l] of next.entries()){
    const a=skyline(old[i],"districts"),b=skyline(l,"districts");
    if(a.landmark){assert.deepEqual(a,b);fixed++;continue}
    const p=b.sections[0];assert.deepEqual(p,a.sections[0]);
    for(const k of b.sections.slice(1)){
      if(k.shape==="round")round++;
      assert.ok(Math.abs(k.x-p.x)+k.w/2<=p.w/2+.0001);
      assert.ok(Math.abs(k.z-p.z)+k.l/2<=p.l/2+.0001);
      assert.ok(k.h>0&&k.l>0&&k.w>0);
    }
  }
  assert.equal(fixed,3);assert.ok(round>0);
  for(const depth of [2,5])for(const roofs of [true,false]){
    const map=a=>bankProfile(a,18,54,"districts",depth,roofs).pixels;
    assert.notDeepEqual(map(old),map(next));
  }
});

test("stepped terraces and coping protect crossings on both banks",async()=>{
  const {quayAccess,quaySteps}=await import("../skills/folkex-blender-studio/scripts/waterfront.mjs");
  const {lots}=districtPlan(73,54,18);
  for(const [parcels,count] of [[lots,28],[lots.map(plotProfile),29]]){
    const plan=quayAccess(parcels),banks=quaySteps(plan);
    assert.equal(plan.routes.length,count);
    for(const bank of banks){
      assert.ok(bank.some(p=>Math.abs(p[0])<55)&&bank.some(p=>Math.abs(p[0])>70));
      for(const [x,y,z,w,h,l] of bank){
        const from=Math.abs(x)-w/2,to=Math.abs(x)+w/2;
        assert.ok(from>=54&&(to<59||from>70)&&y-h/2>2.6&&Math.min(w,h,l)>0);
        for(const r of plan.routes)if(r.side*x>0){
          assert.ok(Math.abs(r.along-z)-l/2>2.4);
          if(from>70)assert.ok(Math.abs(r.z-z)-l/2>2.4);
        }
      }
    }
  }
});
