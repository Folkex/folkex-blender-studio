// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Published desktop results rounded to tenths of a millisecond. See docs/interactive.md.
const runs=[[["original",5992,3.3,3.4,1],["complete",1725,10.2,13.4,1],["without-pbr",1693,13.2,13.4,2],["without-clouds",4838,3.4,6.7,0],["without-waves",1655,13.3,13.4,0]],
  [["original",5092,3.3,6.7,23],["complete",2334,6.7,16.7,126]],
  [["original",5862,3.3,3.5,1],["complete",4172,3.4,6.8,1]],
  [["original",4500,3.4,6.8,15],["complete",3028,6.7,10,14]],
  [["original",5049,3.3,6.7,1],["complete",4632,3.4,6.7,9]]];
export const studies=[
  ["replay","North Passage","Glacial flight","flight",2.8,"Original","Studio",
    "Follow the snow line and the sun on the water. Removing the cloud volume lowered p95 by 6.7 ms in the isolation run.",
    "Use the Studio preset with shake off."],
  ["rally","Juniper","Snow rally","rally",6,"Original","Enhanced",
    "Look for tire grooves, spray and the light on the snow banks. The road, vehicle and steering stay fixed.",
    "Select Ultra to reproduce the full forest used here."],
  ["harbour","Sundown","Port flight","coast",6,"Original","Enhanced",
    "Trace the bridge cables and lit towers in the channel. Reflections fade to sky when the source leaves the view.",
    "Bank over the canal to check reflection loss."],
  ["pursuit","Kestrel","Mountain pursuit","chase",6,"Original","Enhanced",
    "Watch the near wing against the canyon. The camera drives the blur while the engine trails follow the two nozzles.",
    "Toggle velocity blur and GPU exhaust separately."],
  ["forest","Juniper","Forest detail","rally",6,"Ultra","High",
    "The far trees simplify. Submitted triangles fell by 65.6% at this corner. The measured p95 stayed at 6.7 ms.",
    "Select High and Compare with Ultra to repeat the test."]
].map(([id,name,topic,demo,time,before,after,note,tip],i)=>({
  id,name,topic,demo,time,before,after,note,tip,release:"0."+(30+i)+".0",
  device:"Windows · Headless Chrome 159 · RTX 2080 Super",size:[1280,720],
  seconds:20,warmup:2,budgetMs:1000/60,metric:"Animation frame intervals in milliseconds",
  runs:runs[i].map(([key,frames,medianMs,p95Ms,overBudget],j)=>({
    id:j===0?before:j===1?after:key,frames,medianMs,p95Ms,overBudget
  }))
}));
