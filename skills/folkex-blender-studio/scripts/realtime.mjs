// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {governor,tiers} from "./budget.mjs";
import {inspectScene} from "./inspect.mjs";

// Distance in host units at which a feature falls below a pixel budget.
// Supply the actual render height (after resolution scaling) and vertical FOV.
export function featureReach(metres,minPixels,{height=720,fov=52,unitsPerMetre=1}={}){
  if(![metres,minPixels,height,fov,unitsPerMetre].every(v=>Number.isFinite(v)&&v>0)||fov>=180)
    throw RangeError("Expected a positive projected feature size and camera");
  return metres*unitsPerMetre*height/(2*minPixels*Math.tan(fov*Math.PI/360));
}
// Keep this policy separate from simulation and preserve user-disabled features.
// Distances are in metres in the rendering layer. The host still owns
// projection and conversion to world units. The switch never changes a pose.
export function surfaceProfile(settings={}){
  const {formationMetres=34,seamMetres=3.2,plantCover=.94,facadeMetres=1.32,detailPixels=1.22}=settings;
  for(const v of [formationMetres,seamMetres,facadeMetres,detailPixels]){
    if(!Number.isFinite(v)||v<=0)throw RangeError("Expected a positive surface size");
  }
  if(!Number.isFinite(plantCover)||plantCover<0||plantCover>1)throw RangeError("Plant cover must be in [0, 1]");
  return {formationMetres,seamMetres,plantCover,facadeMetres,detailPixels};
}
// Shared projection budget. Keep physical sizes and seeded populations
// fixed across tiers. Only the per-pixel cut-off responds to the tier.
// A host override wins, including an explicit zero for tree cover.
export function sceneDetail(scene,level,features={}){
  const i=tiers.indexOf(level);
  if(i<0||!["chase","coast","rally"].includes(scene))throw RangeError("Unknown surface preset");
  const inland=scene==="chase",ice=scene==="rally";
  return surfaceProfile({
    formationMetres:features.formationMetres??(inland?38:ice?32:29),
    seamMetres:features.seamMetres??(inland?2.73:ice?3.35:2.64),
    plantCover:features.plantCover??(inland?.91:.97),
    facadeMetres:features.facadeMetres??1.47,
    detailPixels:features.detailPixels??[2.3,1.82,1.38,1.03][i]
  });
}
// Keep physical assets invariant. The minimum resolved width is in
// rendered pixels. An explicit host setting takes precedence at every tier.
export function routeFootprint(scene,level,projection={}){
  const sizes=sceneDetail(scene,level,projection);
  const pitch={chase:[2.68,2.17,1.65,1.14],coast:[2.57,2.04,1.54,1.12],rally:[2.83,2.25,1.73,1.19]};
  if(projection.detailPixels==null)sizes.detailPixels=pitch[scene][tiers.indexOf(level)];
  return sizes;
}
// Target sizes only change at a tier boundary. Leave the host canvas,
 // route, simulation, texture scale and the full Ultra reference untouched.
export function reflectionBudget(level){
  const i=tiers.indexOf(level);
  if(i<0)throw RangeError("Unknown reflection tier");
  return [.5,.625,.8125,1][i];
}
export function policy(scene,level,flags,projection={}){
  const i=tiers.indexOf(level);
  if(i<0||!["chase","rally","coast"].includes(scene))throw RangeError("Choose a supported study and detail tier");
  const f={...flags};
  if(f.siteScale){
    const resolve=f.routeFootprint?routeFootprint:sceneDetail;
    f.surfaceProfile=f.sceneDetail?resolve(scene,level,projection):surfaceProfile(projection);
  }
  else delete f.surfaceProfile;
  const base={flags:f,quality:level,trees:1,wing:1,fog:level,strength:1,grid:2,bloom:.19};
  if(!f.balance)return base;
  if(f.steadyPass&&i<3){
    base.reflectionScale=reflectionBudget(level);
    if(f.surfaceProfile&&projection.detailPixels==null)
      f.surfaceProfile.detailPixels*=[1.18,1.13,1.08][i];
  }
  if(f.fastStart&&i<3){
    // Scale only offscreen work. Leave the host drawing buffer, camera,
    // inputs and overlay at their original resolution.
    base.sceneScale=i===0?.5:1;
    base.reflectionScale=[.375,.5625,.75][i];
  }
  const project=f.pixels&&f.range&&f.compact&&i<3;
  // These example scenes work in metres. A host using other world units
  // converts the returned distances at its boundary, never the pose.
  const optics={height:projection.height??720,
    fov:projection.fov??(scene==="rally"?55:scene==="coast"?49:52)};
  // Trim only the detail tier of distant features. Keep the previous host
  // caps at high density, and never lower the Ultra reference tier.
  const trim=!!(project&&f.reach);
  const fit=!!(trim&&f.routeFit);
  const scaled=!!(fit&&f.detailScale);
  // A physical width changes only the detail pass of the indicated asset.
  // Preserve legacy values when the feature, host fit or projection is off.
  const width=(host,fallback)=>{
    if(!scaled)return fallback;
    const metres=host??fallback;
    if(!Number.isFinite(metres)||metres<=0)throw RangeError("Supply a feature width in metres");
    return metres;
  };
  const limit=(width,floor,cap)=>Math.min(cap,Math.max(floor,featureReach(width,[2.28,1.58,1.09][i],optics)));
  if(project&&scene==="rally")base.boughLimit=Math.max(22,featureReach(.088,[2.36,1.58,1.08][i],optics));
  if(trim&&scene==="rally")base.boughLimit=limit(width(projection.boughMetres,scaled?.074:fit?.061:.072),22,base.boughLimit);
  if(scene==="chase"){
    // Use a separate branch width for detail. Keep far cover and the
    // total forest horizon independent of the near crown transition.
    if(fit&&f.crownBudget)base.crownReach=limit(width(projection.sprayMetres,scaled?.142:.127),27,119);
    // Shorten the branch-detail transition on the far bank. The base
    // tree envelope, its planted roots and the whole skyline stay visible.
    if(f.steadyPass&&base.crownReach!==undefined&&projection.sprayMetres==null)
      base.crownReach=Math.max(27,base.crownReach*[.84,.86,.89][i]);
    if(trim){base.shadowEnd=limit(fit?.145:.17,45,110);base.filterRelief=true}
    if(i===0){f.cover=false;f.light=false;f.river=false;f.mist=false}
    if(i===1)f.river=false;
    if(f.range&&i<2)f.stratum=false;
    if(f.compact&&f.range&&i<3)return {
      ...base,rockBands:trim?[limit(fit?.61:.72,214,[285,411,563][i]),limit(fit?.26:.31,90,[122,181,263][i])]:
        [[285,122],[411,181],[563,263]][i],
      stoneReach:trim?limit(width(projection.plateMetres,scaled?.136:fit?.155:.18),51,[72,105,151][i]):[72,105,151][i],
      trees:project?Math.min([.28,.43,.72][i],Math.max(26,featureReach(.156,[2.74,1.79,1.13][i],optics))/165):[.28,.43,.72][i],wing:[.23,.5,.8][i],fog:["low","low","medium"][i],
      strength:[0,.57,.72][i],bloom:[0,0,.14][i]};
    return {...base,rockBands:f.range?[[320,142],[488,226],[685,314],[810,415]][i]:null,
      stoneReach:(f.range?[81,116,174,254]:[90,133,192,254])[i],
      trees:(f.range?[.31,.5,.84,1.18]:[.32,.56,.88,1.24])[i],wing:[.23,.5,.8,1][i],
      fog:["low","low","medium","ultra"][i],strength:[0,.57,.72,.85][i],bloom:[0,0,.14,.19][i]};
  }
  if(scene==="coast"){
    if(i===0){f.reflections=false;f.life=false;f.rooms=false;f.streets=false}
    if(f.range&&i===0)f.outcrops=false;
    const frontage=project?Math.min([84,144,231][i],Math.max(56,featureReach(.19,[2.01,1.25,.88][i],optics))):f.compact&&f.range?[84,144,231,494][i]:(f.range?[99,168,306,494]:[125,213,362,525])[i];
    // Preserve the continuous shoreline ahead. Trim paving that is behind
    // the chase camera with room for bridge views and reflected geometry.
    if(fit)base.quayBack=Math.max(142,limit(.26,142,247));
    return {...base,grid:i,castPort:i>=2,frontage:trim?limit(width(projection.frameMetres,scaled?.173:fit?.122:.143),56,frontage):frontage};
  }
  if(f.range&&i===0)f.outcrops=false;
  if(i===0){f.shadows=false;f.reflection=false;f.beams=false}
  if(i===1)f.reflection=false;
  return base;
}

// Supply a host draw callback. Never step the game clock in this adapter.
export function realTime({scene,world,renderer,draw,target=60,camera=null,features={}}){
  if(typeof draw!=="function")throw TypeError("Expected a host draw callback");
  const budget=governor({start:"high",ceiling:"high",target});
  let ended=false,settle=false,early=false;
  const cleanups=[];
  const api={
    get:budget.get,sample:ms=>budget.sample(ms,settle,early),reset:budget.reset,
    inspect:p95Ms=>inspectScene(world,{renderer,p95Ms,budgetMs:1000/target}),
    own(layer){
      if(ended||typeof layer?.dispose!=="function")throw TypeError("Need a disposable layer");
      cleanups.push(layer);return layer;
    },
    render(pose,flags,original=false,level=budget.get()){
      if(ended)throw Error("Runtime already released");
      const q=policy(scene,level,original?{}:flags,{
          ...features,height:renderer?.domElement?.height||720,
          fov:camera?.getEffectiveFOV?.()??camera?.fov
        });
      settle=!!(q.flags.steadyPass&&q.flags.balance);
      early=!!(q.flags.fastStart&&q.flags.balance);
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
