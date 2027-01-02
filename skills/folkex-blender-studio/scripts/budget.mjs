// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {frameStats} from "./make-real.mjs";
export const tiers=Object.freeze(["low","medium","high","ultra"]);

// Exclude background time by suspending sampling when hidden, paused or profiling.
export function governor({target=60,start="high",ceiling="ultra",windowSize=60}={}){
  const max=tiers.indexOf(ceiling),initial=tiers.indexOf(start);
  if(!Number.isFinite(target)||target<15||target>240||max<0||initial<0||initial>max||
      !Number.isInteger(windowSize)||windowSize<10||windowSize>600)throw new RangeError("Invalid frame target or quality bounds");
  let index=initial,slow=0,fast=0,hold=0,samples=[];
  const get=()=>tiers[index];
  function reset(){slow=fast=hold=0;samples.length=0}
  function sample(ms,settle=false,early=false){
    if(!Number.isFinite(ms)||ms<=0)throw new TypeError("Expected a positive frame interval");
    samples.push(ms);
    // React only to sustained overload. One compile stall or a tab switch
    // must never decide the quality for a whole route.
    if(early&&index>0&&samples.length===Math.min(12,windowSize)){
      const debt=samples.filter(t=>t*target>1800).length;
      if(debt>=Math.ceil(samples.length*.75)){
        const severe=samples.filter(t=>t*target>3000).length;
        index=Math.max(0,index-(severe>=Math.ceil(samples.length*.75)?2:1));
        reset();hold=settle?4:2;
        return get();
      }
    }
    if(samples.length<windowSize)return get();
    const load=frameStats(samples).p95Ms*target/1000;
    samples.length=0;
    if(hold){hold--;return get()}
    // Leave headroom for the next bend. Demand a longer run of fast
    // intervals before growing a reflection target or drawing farther.
    slow=load>(settle?1.012:1.08)?slow+1:0;
    fast=load<(settle?.71:.8)?fast+1:0;
    if((slow>=2&&index>0)||(fast>=(settle?8:5)&&index<max)){
      index+=slow>=2?-1:1;reset();hold=settle?4:2;
    }
    return get();
  }
  return {get,reset,sample};
}

// Select whole scenic clusters by distance to the near edge. Keep gameplay objects separate.
export function treeDistances(level){
  if(!tiers.includes(level))throw RangeError("Unknown forest tier");
  return [[34,172],[56,260],[84,388],[Infinity,Infinity]][tiers.indexOf(level)];
}
export function detail(level,metres){
  if(!Number.isFinite(metres)||metres<0||!tiers.includes(level))throw new RangeError("Invalid tier or distance");
  const [near,far]=treeDistances(level);
  return metres<near?"full":metres<far?"simple":"cull";
}
