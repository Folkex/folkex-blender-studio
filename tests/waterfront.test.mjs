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
