// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {validateParts} from "../skills/folkex-blender-studio/scripts/trim.mjs";
import {jetTrim,carTrim} from "../examples/make-it-real/trim-data.mjs";
test("baked parts stay inside the local vehicle envelope",()=>{
  for(const [parts,limit] of [[jetTrim,6.88],[carTrim,2.22]]){
    assert.ok(validateParts(parts).length<=5);
    for(const part of parts)assert.ok(part[4].every(x=>Math.abs(x)<limit));
  }
  assert.throws(()=>validateParts([["bad",1,0,.5,[1,2,3],[0,1,2]]]));
});

import * as T from "three";
import {rigidBatches} from "../skills/folkex-blender-studio/scripts/trim.mjs";
test("rigid batching retains transformed bounds and leaves other objects alone",()=>{
  const root=new T.Group(),m=new T.MeshStandardMaterial(),live=new T.Mesh(new T.BoxGeometry(),m);
  root.add(live);
  const bounds=new T.Box3();
  for(let i=0;i<4;i++){
    const p=new T.Mesh(new T.BoxGeometry(),m);
    p.position.x=i;p.rotation.y=i*.24;p.scale.y=.2+i;root.add(p);
    bounds.expandByObject(p,true);
  }
  const kit=rigidBatches(T,root,p=>p!==live);kit.update(true);
  const mesh=root.children.at(-1),after=new T.Box3().setFromObject(mesh,true);
  assert.equal(root.children.filter(x=>x.visible).length,2);assert.ok(live.visible);
  assert.ok(after.min.distanceTo(bounds.min)+after.max.distanceTo(bounds.max)<1e-5);
  assert.equal(mesh.geometry.index.count,144);kit.dispose();assert.equal(root.children.length,5);
  assert.ok(root.children.every(o=>o.visible));
});

import {panelCoordinates} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("Body coordinates preserve a shared rigid panel across banking and reset",()=>{
  const root=new T.Group(),wing=new T.Group(),base=new T.BoxGeometry(),paint=new T.MeshStandardMaterial();
  paint.name="Enamel white";wing.position.x=2;root.add(wing);root.position.y=15;
  const a=new T.Mesh(base,paint),b=new T.Mesh(base,paint);b.position.x=5;wing.add(a,b);
  const clear=panelCoordinates(T,root,[paint.name]);
  assert.notEqual(a.geometry,b.geometry);
  root.rotation.z=.87;root.updateMatrixWorld();
  for(const [o,x] of [[a,2],[b,7]])for(let i=0;i<24;i++)
    assert.equal(o.geometry.attributes.bodyLocal.getX(i),base.attributes.position.getX(i)+x);
  clear();assert.equal(a.geometry,base);assert.equal(b.geometry,base);assert.ok(!base.attributes.bodyLocal);
});
