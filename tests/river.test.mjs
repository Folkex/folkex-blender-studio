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

for(const [forms,split,grade] of [[false,false,-1],[true,false,-1],[true,true,-1],...[0,1,2].map(g=>[true,true,g])])test((split?"Fractured grade "+grade+". ":forms?"Profiled wall. ":"")+"Every fragment lies on a face and keeps the channel clear",()=>{
  const material=new T.MeshStandardMaterial();
  const wall=riverScarps(T,bend,material,riverSites,true,forms,split);
  const chips=bankFragments(T,wall,bend,material,grade),m=chips.root;
  assert.ok(m.count>(grade<0?100:8));
  const p=wall.root.geometry.attributes.position,mat=new T.Matrix4(),a=new T.Vector3();
  const b=new T.Vector3(),q=new T.Vector3(),list=[];
  for(const {start,end,stride,toeRow,lipRow} of wall.ranges){
    for(let k=start+stride;k<end-stride;k+=stride)for(const j of [toeRow,lipRow]){
      list.push(new T.Triangle(...[k+j,k+j+stride,k+j+1].map(i=>new T.Vector3().fromBufferAttribute(p,i))));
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

test("River fragment budgets keep every near centre and restore the original colours and transforms",()=>{
  const material=new T.MeshStandardMaterial();
  const wall=riverScarps(T,bend,material,riverSites,true);
  const chips=bankFragments(T,wall,bend,material),m=chips.root;
  const capture=()=>[m.count,m.instanceMatrix.array.slice(0,16*m.count),m.instanceColor.array.slice(0,3*m.count)];
  const full=capture();
  for(const station of [45,111,650,1345,2010,2423]){
    chips.update(station,120);
    const active=capture(),current=new Map();
    for(let i=0;i<m.count;i++)current.set(active[1].slice(16*i+12,16*i+15).join("/"),i);
    assert.ok(m.count>0&&m.count<full[0]/3);
    for(let i=0;i<full[0];i++){
      const source=full[1].slice(i*16,(i+1)*16);
      if(Math.abs(-source[14]-station)>39)continue;
      const k=current.get(source.slice(12,15).join("/"));
      assert.ok(Number.isInteger(k));
      assert.deepEqual(active[1].slice(16*k,16*k+16),source);
      assert.deepEqual(active[2].slice(3*k,3*k+3),full[2].slice(3*i,3*i+3));
    }
    chips.update(2900,54);chips.update(station,120);assert.deepEqual(capture(),active);
  }
  chips.update(0,0);assert.deepEqual(capture(),full);
  assert.throws(()=>chips.update(0,NaN));assert.throws(()=>chips.update(Infinity,120));
  chips.dispose();wall.dispose();material.dispose();
});

for(const split of [false,true])test((split?"Fractured ":"")+"Banks contain three profiles with stable anchors and continuous channel clearance",()=>{
  const surface=new T.MeshStandardMaterial();
  const wall=riverScarps(T,bend,surface,riverSites,true,true,split);
  const p=wall.root.geometry.attributes.position,index=wall.root.geometry.index;
  assert.equal(p.count>7380,split);
  for(const side of [-1,1]){
    assert.deepEqual(new Set(wall.ranges.filter(r=>r.side===side).map(r=>r.form)),new Set(["fin","shelf","fan"]));
  }
  for(const {start,end,stride,lipRow,toeRow} of wall.ranges){
    assert.ok(toeRow<lipRow&&lipRow<stride);
    let crest=0;
    for(let i=start;i<end;i+=stride){
      assert.ok(p.getY(i)<0);
      for(let j=i;j<i+stride;j++)crest=Math.max(crest,p.getY(j));
    }
    assert.ok(crest>5&&crest<48);
  }
  for(let i=0;i<index.count;i+=3){
    const ids=[0,1,2].map(k=>index.getX(i+k)),d=ids.map(k=>-p.getZ(k));
    const width=Math.max(...d)-Math.min(...d);
    const gap=ids.map((k,j)=>Math.abs(p.getX(k)-bend(d[j])));
    assert.ok(Math.min(...gap)-(20*.011**2+32*.0052**2)*width**2/8>=22);
  }
  const chips=bankFragments(T,wall,bend,surface);
  assert.ok(chips.root.count>100);
  chips.dispose();wall.dispose();surface.dispose();
});

import {shelfRoots} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("River roots touch exposed final faces above the bare chutes",()=>{
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide});
  const wall=riverScarps(T,bend,mat,riverSites,true,true,true),g=wall.root.geometry;
  const roots=shelfRoots(T,wall,bend);
  for(const side of [1,-1])for(const low of [true,false]){
    assert.ok(roots.filter(r=>r.side===side&&r.low===low).length>=4);
  }
  for(const {point:[x,y,d,h,up],triangle,at} of roots){
    const p=new T.Vector3(x,y,-d);
    const face=new T.Triangle(...[0,1,2].map(i=>new T.Vector3().fromBufferAttribute(
      g.attributes.position,g.index.getX(triangle*3+i))));
    assert.ok(face.closestPointToPoint(p,new T.Vector3()).distanceTo(p)<1e-5);
    assert.ok(up>=.68&&h>0&&y>=3.4&&Math.abs(d-at)>=4.2&&Math.abs(x-bend(d))>=29);
  }
  wall.dispose();mat.dispose();
});

test("Joined winter ledges have buried roots and stand clear of the marked corridor",async()=>{
  const {frostShelves}=await import("../skills/folkex-blender-studio/scripts/highlands.mjs");
  const mat=new T.MeshStandardMaterial(),base=(x,d)=>.3+.13*Math.sin(.2*x+.27*d);
  const a=frostShelves(T,center,base,mat,[[center(35)+6.9,1,-35,.5]]);
  const p=a.root.geometry.attributes.position;
  assert.ok(a.sections.filter(s=>s.joined).length>100);
  for(const [idx,{base:first,side,d,joined}] of a.sections.entries()){
    for(let j=0;j<a.rows;j++){
      const i=first+j,x=p.getX(i),y=p.getY(i);
      assert.ok(side*(x-center(d))>=5.93&&Number.isFinite(y));
      if(j===0||j===a.rows-1||!joined||!a.sections[idx+1]?.joined)assert.ok(y<base(x,d));
    }
  }
  a.dispose();mat.dispose();
});

test("Rear scarp selection is reversible and never clips a live triangle",()=>{
  const mat=new T.MeshStandardMaterial(),wall=riverScarps(T,bend,mat,riverSites,true,true,true);
  const g=wall.root.geometry;
  for(const d of [0,850,1940,2650,1940,850,0]){
    wall.history(d,215);
    assert.equal(g.drawRange.start%3,0);
    for(let i=0;i<g.drawRange.start;i++){
      assert.ok(-g.attributes.position.getZ(g.index.getX(i))<d-215);
    }
    assert.equal(g.drawRange.start+g.drawRange.count,g.index.count);
  }
  wall.history(2160);assert.equal(g.drawRange.start,0);
  wall.dispose();mat.dispose();
});
