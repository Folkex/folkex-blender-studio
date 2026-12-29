// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {impressions,wheelAt,wheelSnow} from "../skills/folkex-blender-studio/scripts/impressions.mjs";
import {driver,center,slope} from "../examples/make-it-real/track.mjs";
test("live right turn differs from replay and reset clears the strip",()=>{
  const d=driver(),tires=[-1,1].flatMap(x=>[-1.36,1.32].map(z=>({x,z})));
  const r=wheelSnow({DataTexture:class{constructor(data){this.data=data}}},d,tires,center,slope);
  for(let i=0;i<30;i++)r.step(1/60,new Set(["ArrowRight"]));
  r.update(d.player(),true);
  const data=r.uniforms.wheelStrip.value.data,live=data.slice();
  assert.ok(live.some(v=>v<10));
  r.update(d.pose(.5),true);assert.notDeepEqual(live,data);
  r.reset();r.update(d.player(),true);assert.ok(data.every(v=>v===99));
});
test("wheel trails follow the driven line without leaking future turns",()=>{
  const flat=()=>0,w={x:1,z:1},p={t:2,d:3,x:1,steer:0};
  assert.deepEqual(wheelAt(p,w,flat,flat),[2,2]);
  const cuts=impressions([w,w,w,w],flat,flat);
  const frames=[{...p,d:0,t:0},p,{...p,x:5,d:6,t:3}];
  const start=cuts.stamp(frames,p);
  assert.equal(cuts.data[4*(1-start)*8],2);assert.equal(cuts.data[4*(3-start)*8],99);
  const first=cuts.data.slice();cuts.stamp(frames,frames[2]);cuts.stamp(frames,p);
  assert.deepEqual(first,cuts.data);
});

import {snowLoad} from "../skills/folkex-blender-studio/scripts/impressions.mjs";
test("Deposits follow fresh contact distance and slip, decay on ice and rewind cleanly",()=>{
  const tyres=[-1,1].flatMap(x=>[-1,1].map(z=>({x,z})));
  const load=(slip,d,v=20,hz=60)=>{
    const poses=Array.from({length:2*hz+1},(_,i)=>({slip,x:0,d:d+i*v/hz,t:i/hz,steer:0}));
    const at=now=>snowLoad(poses,now,tyres,()=>0,()=>0);
    const a=at(poses.at(-1));assert.equal(at(poses[0]),0);
    assert.equal(at(poses.at(-1)),a);return a;
  };
  assert.equal(load(1,20,0),0);
  assert.ok(load(.1,30)<load(.8,30));assert.ok(load(.2,30)>load(.2,290));
  assert.ok(Math.abs(load(.3,30)-load(.3,30,20,120))<.01);
});

import {throwSnow as wheelArc,snowLoad as sideLoad} from "../skills/folkex-blender-studio/scripts/impressions.mjs";
test("deposits distinguish left and right contact, reset and replay",()=>{
  const wheels=[{x:-1,z:1},{x:1,z:1},{x:-1,z:-1},{x:1,z:-1}],sides=[0,0];
  const p=t=>({t,d:280+t*24,x:3.7,steer:0,slip:.43});
  const run=()=>sideLoad([p(0),p(.5),p(1)],p(1),wheels,()=>0,()=>0,sides);
  run();assert.ok(sides[1]>sides[0]);const prior=sides.slice();
  sideLoad([p(0)],p(0),wheels,()=>0,()=>0,sides);assert.deepEqual(sides,[0,0]);
  run();assert.deepEqual(sides,prior);
  const pos=[0,0,0];
  wheelArc(pos,0,wheels[1],.5,.5,.85,25,.6,.82);assert.ok(pos[0]>1&&pos[1]>.12&&pos[2]>1);
  wheelArc(pos,0,wheels[1],1,.5,.85,25,.6,.82);assert.ok(pos[1]<1e-6);
});

import {sprayProfile} from "../skills/folkex-blender-studio/scripts/impressions.mjs";
test("soft wheel plumes share one seed per particle and restore hooks",()=>{
  const t={BufferAttribute:class{constructor(array){this.array=array}}};
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"flake"};
  const g={attributes:{position:{count:1}},setAttribute(k,v){this.attributes[k]=v},deleteAttribute(k){delete this.attributes[k]}};
  const points={material:m,geometry:g};
  assert.throws(()=>sprayProfile(t,points,[]));
  const layer=sprayProfile(t,points,[[.1,.2,.3]]);
  const sh={uniforms:{},vertexShader:"gl_PointSize = size;",fragmentShader:"#include <map_particle_fragment>"};
  m.onBeforeCompile(sh);layer.update(true);
  assert.ok(sh.uniforms.splitSpray.value&&sh.fragmentShader.includes("gl_PointCoord"));
  layer.dispose();assert.equal(m.customProgramCacheKey(),"flake");assert.ok(!g.attributes.flakeSeed);
});
