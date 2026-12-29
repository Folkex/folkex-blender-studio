// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {frameStats} from "./make-real.mjs";

// One reference, one complete view and a leave-one-out control per active effect.
export function controls(keys) {
  if (!Array.isArray(keys) || new Set(keys).size !== keys.length ||
      keys.some(k => typeof k !== "string" || !/^[a-z][a-zA-Z0-9]*$/.test(k)))
    throw new TypeError("Use unique effect keys");
  const settings = omit => Object.fromEntries(keys.map(k => [k, k !== omit]));
  return [{id:"original", original:true, effects:{}}, {id:"complete", effects:settings()},
    ...keys.map(k => ({id:"without-"+k, effects:settings(k)}))];
}

export function summarize(rows, budget=1000/60) {
  if (!Number.isFinite(budget) || budget <= 0 || rows[0]?.id !== "original" ||
      rows[1]?.id !== "complete") throw new Error("Check reference, treatment and budget");
  const data=rows.map(({id,times,draws})=>{
    if (!times?.every(t=>Number.isFinite(t)&&t>0)) throw new Error("Invalid frame interval");
    return {id,...frameStats(times),elapsedMs:times.reduce((x,y)=>x+y,0),
      overBudget:times.filter(t=>t>budget).length, draws};
  });
  const [ref,full]=data;
  const delta=(a,b)=>({medianMs:a.medianMs-b.medianMs,p95Ms:a.p95Ms-b.p95Ms});
  return {budgetMs:budget, runs:data, change:delta(full,ref),
    marginal:data.slice(2).map(r=>({effect:r.id.slice(8),...delta(full,r)}))};
}

// draw must seek a cached or deterministic visual state. Never step a live simulation here.
export async function replay({cases,select,draw,snapshot,restore,device,route,seconds=20,
    warmup=2,points=[0,.14,.5,.93,1],signal,progress=()=>{},
    tick=()=>new Promise(resolve=>requestAnimationFrame(resolve)),
    hidden=()=>globalThis.document?.hidden}) {
  if (!device || !route || !Array.isArray(cases) || cases.length<2 ||
      ![seconds,warmup].every(x=>Number.isFinite(x)&&x>0) ||
      !points.length || points.some(x=>!Number.isFinite(x)||x<0||x>1) ||
      ![select,draw,snapshot,restore].every(x=>typeof x==="function"))
    throw new TypeError("Supply route metadata, callbacks and positive durations");
  const reference=[], rows=[];
  let interrupted=false;
  const visibility=()=>{if(hidden())interrupted=true};
  const check=()=>{
    signal?.throwIfAborted();
    if(interrupted || hidden()) throw new Error("Keep this page visible throughout the comparison");
  };
  const next=async()=>{
    check();
    const now=await tick();
    check();
    if(!Number.isFinite(now)) throw new Error("Invalid clock");
    return now;
  };
  globalThis.document?.addEventListener("visibilitychange",visibility);
  try {
    for(const [i,c] of cases.entries()){
      check();
      progress(c.id,i,cases.length);
      await select(c);
      for(const [j,p] of points.entries()){
        draw(p*seconds);
        const state=JSON.stringify(snapshot(),(_,v)=>{
          if(typeof v==="number"&&!Number.isFinite(v))throw new Error("Non-finite state");
          return v;
        });
        if(!state || state==="{}" || state==="null")throw new Error("Missing replay state");
        if(!i)reference.push(state);
        else if(state!==reference[j])throw new Error("Replay drift in "+c.id+" at "+p*seconds+" s");
      }
      const warm=await next();
      let last=warm;
      while(last-warm<warmup*1000){
        draw((last-warm)/1000%seconds);
        const now=await next();
        if(now<=last)throw new Error("Clock stalled");
        last=now;
      }
      const start=last,times=[];
      let draws;
      while(last-start<seconds*1000){
        const result=draw((last-start)/1000);
        if(Number.isFinite(result))draws=result;
        const now=await next();
        if(now<=last)throw new Error("Clock stalled");
        times.push(now-last);
        last=now;
      }
      rows.push({id:c.id,times,draws});
    }
    return {device,route,seconds,warmup,matchedTimes:points.map(p=>p*seconds),
      metric:"Animation frame intervals in ms",...summarize(rows)};
  } finally {
    globalThis.document?.removeEventListener("visibilitychange",visibility);
    await restore();
  }
}
