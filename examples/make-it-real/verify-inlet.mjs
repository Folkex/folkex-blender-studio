// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// CPU check of both crown tiers in the seeded coastal demo. No renderer or GPU.
import * as T from "three";
import assert from "node:assert/strict";
import {inletPoint,tidalMesh,inletBanks,tideSites,waveCuts} from "../../skills/folkex-blender-studio/scripts/lithology.mjs";
import {shorelineCanopy} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";
import {random} from "./track.mjs";
const rand=random(73),banks=[];
for(const side of [-1,1]){
  const g=new T.PlaneGeometry(1,1,50,100),v=g.attributes.position;
  for(let i=0;i<v.count;i++){
    const d=-300+Math.floor(i/51)*20,k=(i%51)/50;
    const start=d>270?321:65+20*Math.sin(d*.022);
    const h=(.6+.26*Math.sin(d*.014+k*8)+.18*Math.cos(d*.037+k*17)+.22*rand())*Math.pow(k,.54)*302;
    const [x,y]=inletPoint(Math.fround(side*(start+k*620)),Math.fround(h-8),d);
    v.setXYZ(i,x,y,-d);
  }
  banks.push({geometry:inletBanks(T,tidalMesh(g)),areaFraction:.25});
}
for(const {geometry:g} of banks){
  const steps=waveCuts(T,g),v=steps.attributes.position;
  let margin=Infinity,top=-Infinity,bottom=Infinity;
  for(let i=0;i<v.count;i++){
    margin=Math.min(margin,Math.abs(v.getX(i)));
    top=Math.max(top,v.getY(i));bottom=Math.min(bottom,v.getY(i));
  }
  assert.ok(v.count>0&&margin>=43&&top>2&&bottom<0);
  console.log({vertices:v.count,margin,top,bottom});steps.dispose();
}
import {woodlandWalk} from "../../skills/folkex-blender-studio/scripts/waterfront.mjs";
// Enclose the full volume including gable overhang and test every shoreline face.
const sheds=woodlandWalk().rooms.map(({x,z,w,l,h,pitch})=>new T.Box3(
  new T.Vector3(x-w*.5-.52,4,z-l*.5-.45),
  new T.Vector3(x+w*.5+.52,4+h+Math.tan(pitch)*w*.5+.42,z+l*.5+.45)));
const apron=waveCuts(T,banks[0].geometry),face=new T.Triangle();
for(const g of [banks[0].geometry,apron]){
  const v=g.attributes.position,ix=g.index.array;
  for(let i=0;i<ix.length;i+=3){
    face.a.fromBufferAttribute(v,ix[i]);face.b.fromBufferAttribute(v,ix[i+1]);face.c.fromBufferAttribute(v,ix[i+2]);
    if(Math.min(face.a.y,face.b.y,face.c.y)>17)continue;
    for(const [j,shed] of sheds.entries()){
      assert.ok(!shed.intersectsTriangle(face),"Shed "+j+" intersects shoreline at "+face.a.toArray());
    }
  }
}
apron.dispose();
const clusters=banks.map(b=>tideSites(b.geometry));
const reach=clusters.flat().map(site=>Math.abs(site.x)-1.65*site.width);
assert.ok(clusters.every(a=>a.length>0)&&Math.min(...reach)>=43);
console.log({tidalGroups:clusters.map(c=>c.length),conservativeInsideEdge:Math.min(...reach)});
const weathered=process.argv.includes("--margin");
const group=shorelineCanopy(T,banks,711,weathered,process.argv.includes("--patches"),process.argv.includes("--season"),process.argv.includes("--pockets"),process.argv.includes("--shelter")),matrix=new T.Matrix4(),radii=new Map();
let margin=Infinity,n=0;
for(let station=0;station<425;station+=7){
  group.sprays(weathered,weathered,weathered);
  group.update(0,station,true,.88,true,true,true,true,true);
  group.root.traverseVisible(mesh=>{
    if(!mesh.isInstancedMesh)return;
    const g=mesh.geometry,p=g.attributes.position;
    if(!radii.has(g)){
      let r=0;
      for(let i=0;i<p.count;i++){
        // Bound the two animated wind components by their peak displacement.
        const wind=Math.hypot(.011,.006)*Math.max(0,p.getY(i))**2;
        r=Math.max(r,Math.hypot(p.getX(i),p.getZ(i))+wind);
      }
      radii.set(g,r);
    }
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,matrix);
      const a=matrix.elements;
      const radius=radii.get(g)*Math.hypot(a[0],a[8])*(weathered?1.43:1);
      const slope=group.grade(a[12],a[14]);
      assert.ok(Number.isFinite(slope)&&slope>=.595&&a[13]>2);
      margin=Math.min(margin,Math.abs(a[12])-radius);n++;
    }
  });
}
// verify-channel.mjs bounds the full aircraft box within 21 m of the centre.
assert.ok(n>0&&Number.isFinite(margin)&&margin>21);
console.log({candidates:group.count,geometries:radii.size,stationSamples:n,insideEdge:margin});
group.dispose();
