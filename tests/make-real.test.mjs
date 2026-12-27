// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {Reflector} from "three/addons/objects/Reflector.js";
import {outdoorLayers,noiseField} from "../skills/folkex-blender-studio/scripts/outdoor.mjs";
import {surfacePass,cloudField} from "../skills/folkex-blender-studio/scripts/physical.mjs";
import {flightEffects,shutterTimes,cameraRipple} from "../skills/folkex-blender-studio/scripts/flight-effects.mjs";
import {airSettings,saturation,plumeState,vortexState,windAt,traceWake} from "../skills/folkex-blender-studio/scripts/airflow.mjs";
import {makeReal, frameStats} from "../skills/folkex-blender-studio/scripts/make-real.mjs";

import {valley,cloudPass} from "../skills/folkex-blender-studio/scripts/valley.mjs";
import {radiance} from "../skills/folkex-blender-studio/scripts/radiance.mjs";
import {skimPosition,skimCamera} from "../examples/make-it-real/skim.mjs";

test("The Cycles compositor keeps its plate, depth and slope maps separate",()=>{
  const packet=Buffer.alloc(96*108*4,128).toString("base64");
  const w=valley(T,{mist:packet,surface:packet,high:packet,
                    relief:Buffer.alloc(1024**2).toString("base64")},true);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(),sea=new T.Mesh(),sky=new T.Mesh();
  sea.visible=false;
  const calls=[];
  const renderer={
    getDrawingBufferSize:size=>size.set(1280,720),
    copyFramebufferToTexture:()=>calls.push("capture"),
    setRenderTarget:()=>{},
    render:object=>calls.push(object===scene?"depth":object.children[0].material)
  };
  const external=cloudPass(T,renderer,scene,camera,w.mist,true,true,w.water);
  assert.throws(()=>external(1,[sky],sea),/external plate/);
  const image=new T.Texture();
  external(1,[sky],sea,true,image);
  assert.equal(calls[0],"depth");
  assert.equal(calls[1].uniforms.uPlate.value,image);
  assert.equal(calls[1].uniforms.uSlope.value,w.water);
  assert.match(calls[1].fragmentShader,/count=144/);
  assert.equal(sky.visible,true);
  assert.equal(sea.visible,false);
  assert.equal(scene.overrideMaterial,null);
  const regular=cloudPass(T,renderer,scene,camera,w.mist,true,true);
  regular(1,[sky],sea);
  assert.equal(calls[2],"capture");
  assert.match(calls[4].fragmentShader,/count=36/);
  assert.doesNotMatch(calls[4].fragmentShader,/texture2D\(uSlope/);
});

test("Low pass keeps the clock, registered wind and separate light controls",()=>{
  const data=Buffer.alloc(96*108*4,128).toString("base64");
  const packet={mist:data,surface:data,high:data,relief:Buffer.alloc(1024**2).toString("base64")};
  const weather=valley(T,packet,true);
  const layer=outdoorLayers(T,{direction:[-.27,.155,-1],Reflector,cloudSteps:64,
    water:{span:22200,resolution:256,chop:.94,segments:128}});
  const ground={material:{uniforms:{},fragmentShader:"vec3 ambient=light*ao;float frost=0.;"}};
  const grid=Buffer.alloc(512*512*4,128).toString("base64");
  assert.throws(()=>radiance(T,layer,ground,grid),/wind/);
  weather.couple(layer);
  assert.match(layer.lake.material.fragmentShader,/577\.-2\./);
  assert.throws(()=>radiance(T,layer,ground,data),/irradiance/);
  const apply=radiance(T,layer,ground,grid);
  assert.match(ground.material.fragmentShader,/direct\*=bounce.a/);
  assert.match(layer.sky.material.fragmentShader,/orders\(clamp/);
  assert.match(layer.lake.material.fragmentShader,/waterF\(facing/);
  const key=new T.DirectionalLight(),fill=new T.HemisphereLight(),camera=new T.PerspectiveCamera();
  for(const t of [0,3.5,9.5,19.96]){
    const pos=skimPosition(T,t);
    assert.ok(pos.y>=4.68&&pos.y<=6.12);
    assert.equal(pos.z,-80-t*102);
    skimCamera(T,camera,pos,skimPosition(T,t+.01).sub(pos).normalize(),.2,t);
    assert.ok(camera.position.y>pos.y);
    apply(pos,key,fill);
    assert.ok(Math.abs(key.intensity-3.35*128/255)<1e-6);
  }
});

import {hierarchy} from "../skills/folkex-blender-studio/scripts/ray_water.mjs";
import {wakeSpray} from "../skills/folkex-blender-studio/scripts/spray.mjs";
import {aircraft} from "../examples/make-it-real/plane.mjs";

test("The ray tree addresses every rigid triangle once",()=>{
  const jet=aircraft();
  const {tree,triangles,parts}=hierarchy(T,jet);
  assert.equal(parts,158);
  assert.equal(triangles,19820);
  const a=tree.image.data;
  let n=0;
  function visit(p){
    const end=a[4*p+3],count=a[4*p+7];
    assert.ok(end>p&&end<=a.length/4&&count>=0&&count<=6);
    if(count){
      n+=count;
      assert.equal(end,p+2+count*3);
    }else assert.equal(visit(visit(p+2)),end);
    return end;
  }
  visit(0);
  assert.equal(n,triangles);
  assert.throws(()=>hierarchy(T,new T.Group()),/Empty/);
});

test("Spray is seekable and rejects missing samples",()=>{
  const raw=Buffer.alloc(480*8*4);
  const light=new T.DataTexture();
  assert.throws(()=>wakeSpray(T,"",light),/spray/);
  const wake=wakeSpray(T,raw.toString("base64"),light);
  assert.equal(wake.count,36000);
  assert.equal(wake.points.material.depthWrite,false);
  wake.at(3.5,true);wake.at(.625,false);
  assert.equal(wake.points.material.uniforms.uClock.value,.625);
  assert.equal(wake.points.visible,false);
  raw.writeFloatLE(NaN,40);
  assert.throws(()=>wakeSpray(T,raw.toString("base64"),light),/measurements/);
});

function fixture() {
  const scene=new T.Scene(), renderer={isWebGLRenderer:true,shadowMap:{enabled:false},toneMapping:T.NoToneMapping};
  const metal=new T.MeshStandardMaterial({name:"steel"});
  const a=new T.Mesh(new T.BoxGeometry(),metal), b=a.clone(), c=a.clone();
  c.userData.folkexSkip=true;
  const camera=new T.PerspectiveCamera();
  camera.position.set(0,1,7);
  scene.add(a,b,c,camera);
  return {scene, renderer, metal, a, b, c, camera, haze:{density:.008,color:0xaaaabb}};
}
test("material sharing, opt-out, transforms and reversal",()=>{
  const f=fixture(), {a,b,c,metal,scene,renderer,camera}=f, pose=camera.matrix.toArray();
  const pass=makeReal(T,f);
  assert.equal(a.material,b.material);
  assert.notEqual(a.material,metal);
  assert.equal(c.material,metal);
  assert.equal(metal.metalness,0);
  assert.deepEqual(camera.position.toArray(),[0,1,7]);
  assert.deepEqual(camera.matrix.toArray(),pose);
  assert.ok(scene.fog && renderer.shadowMap.enabled);
  pass.restore();
  pass.restore();
  assert.equal(scene.fog,null);
  assert.equal(a.material,metal);
  assert.equal(b.material,metal);
  assert.equal(a.castShadow,false);
  assert.equal(scene.children.length,4);
  assert.equal(renderer.toneMapping,T.NoToneMapping);
  assert.equal(renderer.shadowMap.enabled,false);
});
test("quality controls only the registered visual layers",()=>{
  const f=fixture(), after=new T.Group(), before=new T.Group();
  after.visible=false;
  f.layers={rain:{before,after}};
  for(const quality of ["low","medium","high","ultra"]) {
    const {restore}=makeReal(T,{...f,quality});
    assert.equal(after.visible,quality==="high"||quality==="ultra");
    assert.equal(before.visible,!after.visible);
    restore();
    assert.ok(before.visible && !after.visible);
  }
  assert.throws(()=>makeReal(T,{...f,quality:"invalid"}));
  assert.equal(f.scene.children.length,4);
});
test("protect authored lighting, maps and subsequent artist changes",()=>{
  const f=fixture(), authored=new T.MeshStandardMaterial({name:"Wood",roughnessMap:new T.Texture()});
  f.a.material=[authored,f.metal];
  f.scene.add(new T.PointLight());
  const pass=makeReal(T,{...f,effects:{tone:false,haze:false}});
  assert.equal(f.a.material[0],authored);
  assert.equal(f.scene.children.length,5);
  assert.equal(f.renderer.shadowMap.enabled,false);
  f.b.material=authored;
  pass.restore();
  assert.equal(f.b.material,authored);
});
test("frame intervals use nearest-rank p95",()=>{
  assert.deepEqual(frameStats([20,10,0,NaN,18,15]), {frames:4,medianMs:16.5,p95Ms:20});
});

test("outdoor layers are opt-in, synchronized and disposable",()=>{
  const f=fixture(), skyOnly=outdoorLayers(T);
  assert.equal(skyOnly.lake,null);
  skyOnly.dispose();
  const setup=outdoorLayers(T,{Reflector,water:{span:1000,height:6}});
  const {lake,sky}=setup;
  f.scene.add(sky,lake);
  const active=makeReal(T,{...f,layers:{sky:{after:sky},water:{after:lake}}});
  assert.ok(lake.visible && sky.visible);
  assert.equal(lake.position.y,6);
  setup.update(3.4);
  assert.equal(lake.material.uniforms.uTime.value,3.4);
  assert.equal(sky.material.uniforms.uTime.value,3.4);
  active.restore();
  assert.ok(!lake.visible && !sky.visible);
  setup.dispose();
  setup.dispose();
  assert.equal(f.scene.children.length,4);
  assert.throws(()=>setup.update(0));
});

test("reject missing Reflector, invalid scale and mismatched sky parameters",()=>{
  for(const config of [{water:{span:2}},{Reflector,water:{span:0}},{direction:[0,-1,0]},{cover:2}])
    assert.throws(()=>outdoorLayers(T,config));
  const a=noiseField(T,101), b=noiseField(T,101);
  assert.deepEqual(a.image.data,b.image.data);
  a.dispose(); b.dispose();
});

test("surface pass shares finishes, protects authored maps and restores exact identities",()=>{
  const root=new T.Group(), g=new T.BoxGeometry();
  const paint=new T.MeshStandardMaterial({name:"paint"});
  const add=m=>{const o=new T.Mesh(g,m);root.add(o);return o;};
  const a=add(paint),b=add(paint),skip=add(paint);
  skip.userData.folkexSkip=true;
  const protectedMeshes=[
    add(new T.MeshStandardMaterial({name:"paint",normalMap:new T.Texture()})),
    add(new T.MeshStandardMaterial({name:"paint",transparent:true})),
    add(new T.MeshPhysicalMaterial({name:"paint"})),add([paint]),skip
  ];
  const sources=protectedMeshes.map(o=>o.material);
  assert.throws(()=>surfacePass(T,root,{paint:"unknown"}));
  const p=surfacePass(T,root,{paint:"enamel"});
  assert.equal(p.count,2);
  assert.equal(a.material,b.material);
  assert.ok(a.material.isMeshPhysicalMaterial&&a.material.clearcoat>0);
  assert.equal(a.material.roughnessMap,a.material.bumpMap);
  assert.equal(a.material.roughnessMap.colorSpace,T.NoColorSpace);
  protectedMeshes.forEach((o,i)=>assert.equal(o.material,sources[i]));
  const changed=new T.MeshStandardMaterial();
  b.material=changed;
  let releases=0;
  a.material.addEventListener("dispose",()=>releases++);
  p.restore();p.restore();
  assert.equal(a.material,paint);
  assert.equal(b.material,changed);
  assert.equal(releases,1);
});

test("seeded volume and wave field use the same time and leave external textures intact",()=>{
  const texture=new T.Texture(),bed={texture,range:60,bounds:[-200,-200,400,400]};
  const model=outdoorLayers(T,{seed:45,cloudSteps:32,Reflector,
    water:{span:1000,segments:128,focus:[5,-75],bed}});
  const {lake,sky}=model,volume=sky.material.uniforms.uVolume.value;
  assert.equal(sky.material.defines.CLOUD_STEPS,32);
  const other=cloudField(T,45);
  assert.equal(volume.image.data.length,96**3);
  assert.deepEqual(volume.image.data,other.image.data);
  other.dispose();
  assert.equal(lake.material.uniforms.uWaves.value.length,9);
  assert.equal(lake.material.uniforms.uBed.value,texture);
  assert.equal(lake.material.uniforms.uTime,sky.material.uniforms.uTime);
  model.update(11.75);
  assert.equal(sky.material.uniforms.uTime.value,11.75);
  const pos=lake.geometry.attributes.position;
  assert.equal(pos.count,129**2);
  assert.equal(pos.getX(0),-500);
  assert.equal(pos.getX(128),500);
  assert.equal(pos.getX(64*129+64),5);
  assert.equal(pos.getY(64*129+64),75);
  for(let i=1;i<=128;i++)assert.ok(pos.getX(i)>pos.getX(i-1));
  let freed=0;
  volume.addEventListener("dispose",()=>freed++);
  texture.addEventListener("dispose",()=>assert.fail("Disposed an authored texture"));
  model.dispose();model.dispose();
  assert.equal(freed,1);
});

test("invalid volume, bed and wave grid settings fail before allocating layers",()=>{
  assert.throws(()=>outdoorLayers(T,{cloudSteps:10000}));
  for(const params of [{segments:100},{focus:[NaN,5]},{focus:[15,0]},
    {bed:{texture:new T.Texture(),range:1,bounds:[0,0,0,1]}},{bed:{texture:null}}])
    assert.throws(()=>outdoorLayers(T,{Reflector,water:{span:100,segments:128,...params}}));
});

test("shutter covers a symmetric exposure and ends on the requested centre pose",()=>{
  const times=shutterTimes(4,{angle:180,samples:5,fps:20});
  assert.equal(times.length,5);
  assert.equal(times.at(-1),4);
  assert.ok(Math.abs(Math.min(...times)-3.99)<1e-9);
  assert.ok(Math.abs(Math.max(...times)-4.01)<1e-9);
  assert.equal(times.reduce((s,t)=>s+t,0)/times.length,4);
  assert.deepEqual(shutterTimes(0,{angle:0}),[0]);
  for(const bad of [{angle:-1},{angle:361},{samples:4},{fps:0},{fps:Infinity}])
    assert.throws(()=>shutterTimes(0,bad));
});

test("camera vibration is deterministic, bounded and responds to bank",()=>{
  const idle=cameraRipple(.53,0), turn=cameraRipple(.53,1);
  for(let i=0;i<3;i++){
    assert.ok(Math.abs(idle[i]-.54*turn[i])<1e-12);
    assert.equal(Math.abs(cameraRipple(2,1,0)[i]),0);
  }
  for(let frame=0;frame<480;frame++)
    assert.ok(cameraRipple(frame/24,1).every(r=>Math.abs(r)<.005));
  assert.deepEqual(cameraRipple(.53,1),turn);
  assert.throws(()=>cameraRipple(0,1.1));
});

test("flight effects sample earlier world poses, release resources and allow clean bypass",()=>{
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,16/9,.5,2000);
  const history=[],times=[],copies=[],buffers=[],positions=[];
  const renderer={isWebGLRenderer:true,outputColorSpace:T.SRGBColorSpace,
    getRenderTarget:()=>null,getDrawingBufferSize:d=>d.set(1280,720),
    copyFramebufferToTexture:t=>copies.push(t),
    render:s=>{
      if(s!==scene||!s.children[0].visible)return;
      const ribbon=s.children[0].children[0],p=ribbon.geometry.attributes.position;
      const center=j=>(p.getZ(j)+p.getZ(j+1))/2;
      positions.push([center(0),center(p.count-2)]);
      buffers.push(Array.from(p.array));
    }};
  const config={renderer,scene,camera,nozzles:[-1,1].map(x=>new T.Vector3(x,0,5)),
    tips:[-6,6].map(x=>new T.Vector3(x,0,3)),
    poseAt:(t,m)=>{history.push(t);m.makeTranslation(0,0,-t*100);}};
  assert.throws(()=>flightEffects(T,{...config,nozzles:[]}));
  const flight=flightEffects(T,config);
  const place=t=>{times.push(t);camera.position.set(0,6,21-t*100);camera.rotation.set(0,0,0);return .6;};
  flight.render(1,place);
  assert.equal(copies.length,5);
  assert.equal(times.at(-1),1);
  assert.ok(Math.abs(history.at(-1)-.84)<1e-12);
  assert.deepEqual(positions.at(-1),[-95,-79]);
  const initial=buffers.at(-1);
  flight.render(3,place,{samples:3});
  flight.render(1,place,{angle:0,shake:0,heat:0});
  assert.deepEqual(buffers.at(-1),initial);
  const count=history.length;
  flight.render(1,place,{angle:0,heat:0,shake:0,vapor:0});
  assert.equal(copies.length,8);
  assert.equal(history.length,count);
  assert.equal(scene.children[0].visible,false);
  assert.throws(()=>flight.render(0,place,{vapor:-1}));
  assert.throws(()=>flight.render(0,()=>{throw new Error("stop");}));
  assert.equal(scene.children[0].visible,false);
  flight.dispose();flight.dispose();
  assert.equal(scene.children.length,0);
  assert.throws(()=>flight.render(1,place));
});

test("weather units, saturation and thermal mixing remain bounded",()=>{
  assert.ok(Math.abs(saturation(0)-611.2)<1e-8);
  for(const options of [{humidity:96},{crosswind:NaN},{exhaust:3},{core:0},{turbulence:-1},{humidityPct:93}])
    assert.throws(()=>airSettings(options));
  const a=airSettings(),near=plumeState(a,.1),far=plumeState(a,10);
  assert.ok(near.temperature>far.temperature&&far.temperature>a.kelvin);
  assert.ok(near.contrast>far.contrast&&far.contrast>0);
  assert.ok(near.density<far.density&&far.density<a.density);
  assert.ok(near.radius<far.radius&&near.age<far.age);
  assert.ok(Math.abs(plumeState(airSettings({exhaust:4}),1).contrast)<1e-12);
});

test("vortex expansion and humid air govern visible liquid",()=>{
  const wet=airSettings(),dry=airSettings({humidity:.55});
  const early=vortexState(wet,105,13.62,.3,.01),late=vortexState(wet,105,13.62,.3,.18);
  assert.ok(early.core<late.core&&early.drop>late.drop);
  assert.ok(early.temperature<late.temperature&&late.temperature<wet.kelvin);
  assert.ok(early.liquid>0&&late.liquid<early.liquid);
  assert.equal(vortexState(dry,105,13.62,.3,.01).liquid,0);
});

test("wind transports old parcels while the emission points stay attached",()=>{
  const poses=Array.from({length:65},(_,i)=>new T.Matrix4().makeTranslation(0,0,105*.225*i/64));
  const tips=[-6.81,6.81].map(x=>new T.Vector3(x,0,3.39));
  function trace(crosswind,turbulence=0,humidity=.964){
    return traceWake(T,poses,tips,2,.225,airSettings({crosswind,turbulence,humidity}));
  }
  const east=trace(9),west=trace(-9),still=trace(0),dry=trace(9,0,.55),gusty=trace(9,1);
  for(let k=0;k<2;k++){
    assert.equal(east[k][0].x,tips[k].x);
    assert.equal(east[k][0].water,0);
    assert.ok(east[k].some(p=>p.water>0));
    assert.ok(dry[k].every(p=>p.water===0));
    assert.ok(Math.abs(east[k][32].x-west[k][32].x-18*.225*.5)<1e-8);
    assert.ok(still[k].at(-1).y<0);
    assert.ok(east[k].some((p,i)=>Math.abs(p.y-gusty[k][i].y)>.025));
  }
  assert.ok(east[0][32].spin*east[1][32].spin<0);
  assert.deepEqual(gusty,trace(9,1));
  assert.deepEqual(windAt(airSettings({turbulence:0}),21,30,5,4),{x:9,y:0,z:1.4});
});
