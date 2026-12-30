// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {bankFragments,riverSites,riverScarps} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
const bend=d=>20*Math.sin(.011*d)+32*Math.sin(.0052*d);
for(const broken of [false,true])test((broken?"Split ":"")+"River walls fold above the water and stay outside the swept channel",()=>{
  const material=new T.MeshStandardMaterial(),shore=riverScarps(T,bend,material,riverSites,broken);
  const {geometry:g}=shore.root,p=g.attributes.position,index=g.index;
  const offset=i=>p.getX(i)-bend(-p.getZ(i));
  assert.equal(shore.ranges.length,riverSites.length);
  for(const {start,end,side} of shore.ranges){
    let lip=false,top=-Infinity;
    for(let i=start;i<end;i++){
      assert.ok(Number.isFinite(p.getY(i))&&Number.isFinite(offset(i)));
      top=Math.max(top,p.getY(i));
      if((i-start)%15===0)assert.ok(p.getY(i)<0);
      if((i-start)%15===5&&p.getY(i)>0&&side*(offset(i-1)-offset(i))>2)lip=true;
    }
    assert.ok(top>10&&lip);
  }
  for(let k=0;k<index.count;k+=3){
    const ids=[0,1,2].map(j=>index.getX(k+j));
    const ds=ids.map(i=>-p.getZ(i)),w=Math.max(...ds)-Math.min(...ds);
    // The second derivative bounds the maximum deviation from linear interpolation.
    const error=(20*.011**2+32*.0052**2)*w*w/8;
    const side=Math.sign(offset(ids[0]));
    assert.ok(Math.min(...ids.map(i=>side*offset(i)))-error>=22);
  }
  let disposed=0;g.addEventListener("dispose",()=>disposed++);
  shore.dispose();assert.equal(disposed,1);material.dispose();
});

test("Every fragment lies on a face and keeps the channel clear",()=>{
  const material=new T.MeshStandardMaterial();
  const wall=riverScarps(T,bend,material,riverSites,true);
  const chips=bankFragments(T,wall,bend,material),m=chips.root;
  assert.ok(m.count>100);
  const p=wall.root.geometry.attributes.position,mat=new T.Matrix4(),a=new T.Vector3();
  const b=new T.Vector3(),q=new T.Vector3(),list=[];
  for(const {start,end} of wall.ranges){
    for(let k=start+15;k<end-15;k+=15)for(const j of [1,5]){
      list.push(new T.Triangle(...[k+j,k+j+15,k+j+1].map(i=>new T.Vector3().fromBufferAttribute(p,i))));
    }
  }
  for(let i=0;i<m.count;i++){
    m.getMatrixAt(i,mat);a.setFromMatrixPosition(mat);
    assert.ok(list.some(t=>Math.abs(t.a.z-a.z)<8&&t.closestPointToPoint(a,q).distanceTo(a)<.001));
    const verts=m.geometry.attributes.position;
    let min=Infinity;
    for(let j=0;j<verts.count;j++){
      b.fromBufferAttribute(verts,j).applyMatrix4(mat);
      min=Math.min(min,Math.abs(b.x-bend(-b.z)));
    }
    assert.ok(min>22.3);
  }
  chips.dispose();wall.dispose();material.dispose();
});

import {snowCut} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
import {center} from "../examples/make-it-real/track.mjs";
test("Cut-bank fragments stay below the snow surface at their centres and clear every road marker",()=>{
  const stone=new T.MeshStandardMaterial(),cuts=snowCut(T,center,()=>.8,stone);
  const point=new T.Vector3(),v=cuts.root.geometry.attributes.position;
  assert.ok(cuts.slots.length>40);
  for(const {m} of cuts.slots){
    assert.ok(m.elements[13]<.8);
    for(let j=0;j<v.count;j++){
      point.fromBufferAttribute(v,j).applyMatrix4(m);
      assert.ok(Math.abs(point.x-center(-point.z))>=5.93);
    }
  }
  cuts.update(120,true);const start=cuts.root.count;
  cuts.update(400,true);cuts.update(120,true);assert.equal(start,cuts.root.count);
  cuts.update(120,false);assert.equal(cuts.root.visible,false);
  cuts.dispose();stone.dispose();
});
