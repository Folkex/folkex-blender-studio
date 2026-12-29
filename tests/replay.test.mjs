// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {controls,replay,summarize} from "../skills/folkex-blender-studio/scripts/replay.mjs";

function fixture(){
  let elapsed=0,t=0;
  return {device:"fixture",route:"A",cases:controls(["clouds","waves"]),seconds:1,warmup:.5,
    select(){}, draw(time){t=time},snapshot:()=>({t}),restore(){},tick:async()=>elapsed+=100};
}
test("pair and one omission per registered effect",()=>{
  assert.deepEqual(controls(["a","b"])[2].effects,{a:false,b:true});
  assert.throws(()=>controls(["a","a"]));
  assert.throws(()=>controls([""]));
  const d=summarize([{id:"original",times:[5,5]},{id:"complete",times:[10,20]},
    {id:"without-a",times:[12,12]}]);
  assert.equal(d.change.medianMs,10);
  assert.equal(d.runs[1].overBudget,1);
  assert.equal(d.marginal[0].p95Ms,8);
});
test("warm-up excluded and every path matched",async()=>{
  const r=await replay(fixture());
  assert.equal(r.runs.length,4);
  assert.ok(r.runs.every(a=>a.frames===10&&a.elapsedMs===1000));
});
test("drift, hidden tab, invalid clock and cancellation restore the application",async()=>{
  let count=0, id;
  for(const change of [
    {hidden:()=>true},{select:c=>id=c.id,snapshot:()=>({id})},{tick:()=>0},
    {signal:AbortSignal.abort()},{snapshot:()=>({x:NaN})}]){
    await assert.rejects(replay({...fixture(),...change,restore:()=>count++}));
  }
  assert.equal(count,5);
});
