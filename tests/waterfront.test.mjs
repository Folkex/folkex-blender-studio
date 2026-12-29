// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {lane} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("port traffic stays on the quays and launches clear the pylons",()=>{
  for(let i=0;i<46;i++)for(let t=0;t<20;t+=.5){
    const [x,,z]=lane(t,i);assert.ok(Math.abs(x)>60&&Math.abs(x)<68&&z<=-322&&z>=-1274);
    assert.ok(Math.abs(lane(t,i,true)[0])<=36);
    assert.deepEqual(lane(t,i,true),lane(t,i,true));
  }
});

import {streetPlan} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("promenade planting and lamps leave bridge crossings clear",()=>{
  for(const side of [-1,1]){
    const p=streetPlan(side);
    assert.ok(p.trees.length>40&&p.lights.length>20&&p.stops.length>2);
    for(const [x,z] of [...p.trees,...p.lights,...p.rails]){
      assert.ok(x*side>=54&&x*side<59);
      for(const d of [404,740,1076])assert.ok(Math.abs(-z-d)>=10);
    }
  }
});

import {bridgeDeck} from "../skills/folkex-blender-studio/scripts/waterfront.mjs";
test("Bridge rails and kerbs stay inside the span, clear of the aircraft",()=>{
  for(const z of [-404,-740,-1076]){
    const items=Object.values(bridgeDeck(z)).flat();
    assert.ok(items.length>100);
    for(const [x,y,d,w,h,l] of items){
      assert.ok(Math.abs(x)+w*.5<=54&&Math.abs(d-z)+l*.5<6.3);
      assert.ok(y+.5*h<8.3);
    }
  }
});
