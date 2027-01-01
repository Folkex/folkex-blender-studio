// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Validate packed roots against the exact indexed surface used to plant them.
// Test before distance reduction. Far bands approximate this surface.
import * as T from "three";
import assert from "node:assert/strict";
import {highlands,bedding,ridgeline} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {understory,montaneStands} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";
const bend=d=>20*Math.sin(d*.011)+32*Math.sin(d*.0052);
const valley=highlands(T,bend,{scarps:true,profile:true,skyline:ridgeline()});
const beds=bedding(valley,bend,true);
beds.update(true,true,true);
const banks=valley.root.children.slice(0,2);
const linked=process.argv.includes("--linked");
const stands=montaneStands(T,banks,bend,582,true,linked,process.argv.includes("--patches"),process.argv.includes("--belts"),null,process.argv.includes("--clumps"));
if(process.argv.includes("--channels"))beds.update(true,true,true,true,process.argv.includes("--drainage"));
const bins=new Map(),face=new T.Triangle(),q=new T.Vector3(),p=new T.Vector3();
const key=(x,z)=>Math.floor(x/18)+"/"+Math.floor(z/18);
for(const {geometry:g} of banks){
  const v=g.attributes.position,ix=g.index.array;
  for(let i=0;i<ix.length;i+=3){
    const a=ix[i],b=ix[i+1],c=ix[i+2];
    if(Math.min(v.getY(a),v.getY(b),v.getY(c))>110)continue;
    const x=[v.getX(a),v.getX(b),v.getX(c)],z=[v.getZ(a),v.getZ(b),v.getZ(c)];
    for(let j=Math.floor(Math.min(...x)/18);j<=Math.floor(Math.max(...x)/18);j++)
    for(let k=Math.floor(Math.min(...z)/18);k<=Math.floor(Math.max(...z)/18);k++){
      const id=j+"/"+k;
      if(!bins.has(id))bins.set(id,[]);
      bins.get(id).push([v,a,b,c]);
    }
  }
}
const m=new T.Matrix4(),scale=new T.Vector3();
let tested=0,maxDistance=0,low=0,tall=0;
for(const mesh of stands.root.children){
  if(!mesh.isInstancedMesh)continue;
  for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,m);
    p.setFromMatrixPosition(m);scale.setFromMatrixScale(m);
    let closest=Infinity;
    for(const [v,a,b,c] of bins.get(key(p.x,p.z))??[]){
      face.a.fromBufferAttribute(v,a);face.b.fromBufferAttribute(v,b);face.c.fromBufferAttribute(v,c);
      face.closestPointToPoint(p,q);
      closest=Math.min(closest,q.distanceTo(p));
    }
    assert.ok(closest<(process.argv.includes("--belts")?.0002:.001)&&p.y>4&&p.y<=103);
    if(scale.y<5)low++;
    if(scale.y>16)tall++;
    maxDistance=Math.max(maxDistance,closest);tested++;
  }
}
assert.equal(tested,stands.count);
if(process.argv.includes("--clumps")){
  assert.ok(stands.moved>0&&stands.moved<stands.count);
  beds.update(true,true,true);
  const earlier=montaneStands(T,banks,bend,582,true,true,true,true);
  assert.equal(earlier.count,stands.count);earlier.dispose();
  beds.update(true,true,true,true,true);
}
assert.ok(low>0&&tall>0);
console.log(JSON.stringify({tested,low,tall,maxDistance,moved:stands.moved}));
const herbs=understory(T,banks,859,"river",true,true,linked?bend:null);
let contact=0,farthest=0;
for(const mesh of herbs.root.children)if(mesh.isInstancedMesh)for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,m);p.setFromMatrixPosition(m);
  let nearest=Infinity;
  for(const [v,a,b,c] of bins.get(key(p.x,p.z))??[]){
    face.a.fromBufferAttribute(v,a);face.b.fromBufferAttribute(v,b);face.c.fromBufferAttribute(v,c);
    nearest=Math.min(nearest,face.closestPointToPoint(p,q).distanceTo(p));
  }
  assert.ok(nearest<.001&&p.y>.65);
  farthest=Math.max(nearest,farthest);contact++;
}
assert.equal(contact,herbs.audit.grass+herbs.audit.brush+herbs.audit.moss);
assert.ok(contact>0);
let corners=0,fringeDistance=0;
for(const mesh of herbs.contacts){
  const position=mesh.geometry.attributes.position;
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i);
    let nearest=Infinity;
    for(const [v,a,b,c] of bins.get(key(p.x,p.z))??[]){
      face.a.fromBufferAttribute(v,a);face.b.fromBufferAttribute(v,b);face.c.fromBufferAttribute(v,c);
      nearest=Math.min(nearest,face.closestPointToPoint(p,q).distanceTo(p));
    }
    assert.ok(nearest<.0002&&p.y>.65&&Math.abs(p.x-bend(-p.z))>24,
      "Fringe outside support at "+p.toArray()+" distance "+nearest);
    fringeDistance=Math.max(fringeDistance,nearest);corners++;
  }
}
assert.equal(corners%9,0);
if(linked)assert.ok(corners>0);
console.log(JSON.stringify({contact,farthest,corners,fringeDistance}));
herbs.dispose();stands.dispose();beds.dispose();valley.dispose();
