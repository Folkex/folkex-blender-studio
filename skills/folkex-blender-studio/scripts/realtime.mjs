// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {governor,tiers} from "./budget.mjs";
import {inspectScene} from "./inspect.mjs";

// Keep this policy separate from simulation and preserve user-disabled features.
export function policy(scene,level,flags){
  const i=tiers.indexOf(level);
  if(i<0||!["chase","rally","coast"].includes(scene))throw RangeError("Choose a supported study and detail tier");
  const f={...flags};
  const base={flags:f,quality:level,trees:1,wing:1,fog:level,strength:1,grid:2,bloom:.19};
  if(!f.balance)return base;
  if(scene==="chase"){
    if(i===0){f.cover=false;f.light=false;f.river=false;f.mist=false}
    if(i===1)f.river=false;
    if(f.range&&i<2)f.stratum=false;
    if(f.compact&&f.range&&i<3)return {
      ...base,rockBands:[[285,122],[411,181],[563,263]][i],stoneReach:[72,105,151][i],
      trees:[.28,.43,.72][i],wing:[.23,.5,.8][i],fog:["low","low","medium"][i],
      strength:[0,.57,.72][i],bloom:[0,0,.14][i]};
    return {...base,rockBands:f.range?[[320,142],[488,226],[685,314],[810,415]][i]:null,
      stoneReach:(f.range?[81,116,174,254]:[90,133,192,254])[i],
      trees:(f.range?[.31,.5,.84,1.18]:[.32,.56,.88,1.24])[i],wing:[.23,.5,.8,1][i],
      fog:["low","low","medium","ultra"][i],strength:[0,.57,.72,.85][i],bloom:[0,0,.14,.19][i]};
  }
  if(scene==="coast"){
    if(i===0){f.reflections=false;f.life=false;f.rooms=false;f.streets=false}
    if(f.range&&i===0)f.outcrops=false;
    return {...base,grid:i,castPort:i>=2,frontage:f.compact&&f.range?[84,144,231,494][i]:(f.range?[99,168,306,494]:[125,213,362,525])[i]};
  }
  if(f.range&&i===0)f.outcrops=false;
  if(i===0){f.shadows=false;f.reflection=false;f.beams=false}
  if(i===1)f.reflection=false;
  return base;
}

// Supply a host draw callback. Never step the game clock in this adapter.
export function realTime({scene,world,renderer,draw,target=60}){
  if(typeof draw!=="function")throw TypeError("Expected a host draw callback");
  const budget=governor({start:"high",ceiling:"high",target});
  let ended=false;
  const cleanups=[];
  const api={
    get:budget.get,sample:budget.sample,reset:budget.reset,
    inspect:p95Ms=>inspectScene(world,{renderer,p95Ms,budgetMs:1000/target}),
    own(layer){
      if(ended||typeof layer?.dispose!=="function")throw TypeError("Need a disposable layer");
      cleanups.push(layer);return layer;
    },
    render(pose,flags,original=false,level=budget.get()){
      if(ended)throw Error("Runtime already released");
      const q=policy(scene,level,original?{}:flags);
      return draw(pose,q.flags,original,level,q);
    },
    dispose(){
      if(ended)return;
      ended=true;
      const errors=[];
      for(const layer of cleanups.reverse())try{layer.dispose()}catch(e){errors.push(e)}
      cleanups.length=0;
      if(errors.length)throw new AggregateError(errors,"Layer cleanup failed");
    }
  };
  return api;
}
