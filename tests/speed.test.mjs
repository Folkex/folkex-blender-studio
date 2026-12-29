// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {wake,velocityPass} from "../skills/folkex-blender-studio/scripts/speed.mjs";
test("GPU seeds repeat, seek and stationary exhaust need no CPU position writes",()=>{
  const a=wake(T),b=wake(T),positions=a.points.geometry.attributes.position;
  assert.deepEqual(positions.array,b.points.geometry.attributes.position.array);
  a.update(2,140);a.update(13,0);assert.equal(a.points.visible,false);
  a.update(2,140);assert.equal(a.points.visible,true);
  assert.equal(a.points.material.uniforms.clock.value,2);
  assert.equal(positions.version,0);assert.throws(()=>a.update(4,-3));
  assert.throws(()=>wake(T,{count:0}));a.dispose();b.dispose();
});
test("a stationary view has zero reprojection, a lateral view moves pixels and cuts disable the pass",()=>{
  const p=velocityPass(T,160,90),camera=new T.PerspectiveCamera(56,16/9,.1,500);
  const previous=camera.clone(),world=new T.Scene();
  let u,destination={};
  const output=destination;
  const r={getRenderTarget:()=>destination,setRenderTarget:t=>destination=t,
    render:s=>{if(s!==world)u=s.children[0].material.uniforms}};
  p.draw(r,world,camera,previous);
  const point=new T.Vector3(.25,.25,.5);
  assert.ok(point.clone().applyMatrix4(u.history.value).distanceTo(point)<1e-9);
  previous.position.x=2;p.draw(r,world,camera,previous);
  assert.ok(point.clone().applyMatrix4(u.history.value).x<point.x);
  p.draw(r,world,camera,null);assert.equal(u.enabled.value,false);
  r.render=()=>{throw new Error("draw failed")};
  assert.throws(()=>p.draw(r,world,camera,null));assert.equal(destination,output);
  assert.throws(()=>velocityPass(T,16,0));p.dispose();
});
