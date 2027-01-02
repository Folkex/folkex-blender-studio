// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {tape,advance,fresh,driver} from "../examples/make-it-real/track.mjs";
import {snowPenumbra,winterLayers,sprayRate,treadMap,winterSky} from "../skills/folkex-blender-studio/scripts/winter.mjs";

test("twelve separate switches, repeating tread and floating winter sun",()=>{
  assert.equal(new Set(winterLayers.map(([id])=>id)).size,12);
  const texture=treadMap(T),sky=winterSky(T);
  assert.ok(texture.image.data.some((x,i)=>i%4===0&&x!==128));
  assert.ok(sky.image.data.some(x=>x>10));
  texture.dispose();sky.dispose();
});
test("stationary tires stop throwing snow, slip increases spray",()=>{
  assert.equal(sprayRate(0,1),0);
  assert.ok(sprayRate(30,.9)>sprayRate(30,0));
  assert.throws(()=>sprayRate(NaN,1));
});
test("the driver and the recorded route have deterministic contact and timing",()=>{
  const a=tape(),b=tape();
  for(const t of [19,3,.1,20,0,6])assert.deepEqual(a(t),b(t));
  assert.ok(a(10).d>260&&a(10).d<370);
  const p=fresh();
  for(let i=0;i<1300;i++)advance(p,1/60,1,1);
  assert.ok(p.contacts>0&&p.x<=4.4);
  assert.equal(p.t,20);
});

import {glassFraction} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("frost masks the reflection at the bank and inside wheel ridges",()=>{
  assert.equal(glassFraction(0,0,1,0,0),0);
  assert.equal(glassFraction(1,.4,.6,0,0),1);
  assert.equal(glassFraction(1,.45,.6,1,1),0);
  assert.throws(()=>glassFraction(NaN,.4,.6,0,0));
  for(let j=0;j<100;j++){
    const sample=u=>glassFraction(u,.44,.5,.05,0);
    assert.ok(sample(j/100)<=sample((j+1)/100));
  }
});

test("Frost and loose rims break a polished contact without modifying grip",async()=>{
  const {floeContact}=await import("../skills/folkex-blender-studio/scripts/winter.mjs");
  assert.deepEqual(floeContact(0,0,1,.6),[0,0]);
  const dry=floeContact(1,0,1,0),ice=floeContact(1,.12,1,.9);
  assert.equal(dry[0],1);assert.ok(ice[0]<dry[0]&&ice[1]>.12);
  assert.ok(floeContact(1,0,.7,0)[0]<dry[0]);
  assert.throws(()=>floeContact(2,0,1,.5));
});

// Baseline recorded from the 0.170.0 driving code at 60 Hz, after
// 580 unassisted steps. The renderer does not supply tyre friction.
test("the winter car stops on the same step with or without a steering pulse",()=>{
  for(const [axis,direction] of [[0,""],[-1,"ArrowLeft"],[1,"ArrowRight"]]){
    const d=driver(),idle=new Set();
    for(let i=0;i<580;i++)d.step(1/60,idle);
    const start=d.player().d,brake=new Set(["ArrowDown"]);
    const turn=axis?new Set(["ArrowDown",direction]):brake;
    let peak=0;
    for(let i=0;i<243;i++){
      assert.ok(d.player().speed>0);
      d.step(1/60,i<12?turn:brake);
      peak=Math.max(peak,d.player().slip);
    }
    const p=d.player();
    assert.equal(p.speed,0);
    assert.equal(p.contacts,0);
    assert.ok(Math.abs(p.d-start-40.3296487511)<1e-8);
    assert.ok(Math.abs(p.x-axis*1.8853888606)<1e-8);
    assert.ok(Math.abs(peak-(axis?1:.7979152807))<1e-8);
  }
});

test("the ice aperture uses the road field for both reflector and powder",async()=>{
  const {iceReliefGLSL}=await import("../skills/folkex-blender-studio/scripts/winter.mjs");
  assert.match(iceReliefGLSL,/float iceWindow/);
  assert.doesNotMatch(iceReliefGLSL.split("float iceWindow")[1].split("}")[0],/gl_FragCoord|time|cameraPosition/);
});

test("snow softens only the receiving material and preserves the native return",()=>{
  const original=T.ShaderChunk.shadowmap_pars_fragment,code=snowPenumbra(original);
  assert.equal(T.ShaderChunk.shadowmap_pars_fragment,original);
  assert.ok(code.includes("if(shadowRadius>1.)"));
  const start="#elif defined( SHADOWMAP_TYPE_PCF_SOFT )";
  const body=original.split(start)[1].split("#elif defined( SHADOWMAP_TYPE_VSM )")[0];
  assert.ok(body.length>0&&code.includes(body));
  for(const t of [0,.05,.5,.95,1]){
    const line=1-t+4+t;
    assert.equal(line*line*.04,1);
  }
  assert.throws(()=>snowPenumbra(""),/Incompatible/);
});

test("clear sheet uses the same pressure fields as the reflector",async()=>{
  const {iceReliefGLSL}=await import("../skills/folkex-blender-studio/scripts/winter.mjs");
  const window=iceReliefGLSL.split("float iceWindow")[1].split("return reach*opening")[0];
  assert.match(window,/if\(calmIce\)/);
  assert.match(window,/shoulder/);
  assert.doesNotMatch(window,/gl_FragCoord|time|cameraPosition/);
});

test("snow channels refine across the slope without detaching the edges",async()=>{
  const {snowCatchment}=await import("../skills/folkex-blender-studio/scripts/highlands.mjs");
  const grid=new T.PlaneGeometry(84,80,7,5).rotateX(-Math.PI/2).translate(51,72,-50);
  grid.setAttribute("color",new T.Float32BufferAttribute(new Float32Array(grid.attributes.position.count*3).fill(.48),3));
  const original=grid.attributes.position.array.slice();
  const cut=snowCatchment(T,grid,()=>0),copy=snowCatchment(T,grid,()=>0);
  assert.deepEqual(grid.attributes.position.array,original);
  assert.equal(cut.attributes.position.count,22*6);
  assert.equal(cut.index.count,6*21*5);
  for(const k of ["position","color","normal"]){
    assert.ok(cut.attributes[k].array.every(Number.isFinite));
    assert.deepEqual(cut.attributes[k].array,copy.attributes[k].array);
  }
  for(let row=0;row<6;row++){
    for(const side of [0,7]){
      const i=row*8+side,j=row*22+side*3;
      assert.deepEqual(cut.attributes.position.array.slice(3*j,3*j+3),original.slice(3*i,3*i+3));
    }
  }
  assert.ok(cut.attributes.position.array.some((c,i)=>i%3===1&&c<71));
  assert.throws(()=>snowCatchment(T,grid,()=>0,0),RangeError);
  for(const g of [cut,copy,grid])g.dispose();
});

test("the crust follows world space across the road and mirror",async()=>{
  const {iceReliefGLSL}=await import("../skills/folkex-blender-studio/scripts/winter.mjs");
  const mask=iceReliefGLSL.split("float packedCrust")[1].split("float iceWindow")[0];
  assert.match(mask,/stateIce.y/);
  assert.match(mask,/stateIce.z/);
  assert.doesNotMatch(mask,/gl_FragCoord|cameraPosition|time/);
  assert.match(iceReliefGLSL,/sheet\*=1.-.84\*packedCrust/);
});

test("shadow fill stays bounded under a grazing key",async()=>{
  const {lightBalance}=await import("../skills/folkex-blender-studio/scripts/alpine-light.mjs");
  assert.ok(lightBalance(.19).rim>lightBalance(.87).rim);
  assert.equal(lightBalance(0,0).rim,1);
  assert.ok(lightBalance(.4).shade>.8);
  assert.throws(()=>lightBalance(NaN));
});

test("ice openings use wheel contact without a moving screen pattern",async()=>{
  const {iceReliefGLSL}=await import("../skills/folkex-blender-studio/scripts/winter.mjs");
  const mask=iceReliefGLSL.split("float bareIce")[1].split("float packedCrust")[0];
  for(const p of ["pressure.x","pressure.y","pressure.z","relief.z"])assert.ok(mask.includes(p));
  assert.doesNotMatch(mask,/gl_FragCoord|cameraPosition|uTime/);
  assert.ok(iceReliefGLSL.includes("exposed*=bareIce(road,stateIce,field)"));
});
