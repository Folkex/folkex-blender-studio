// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// CPU geometry check with the real road and stand transforms, no graphics context.
import * as T from "three";
import assert from "node:assert/strict";
import {create} from "./rally.mjs";
import {createRequire} from "node:module";
const sharp=createRequire(import.meta.url)("sharp");
// Decode the same packed maps used by the browser in this DOM-free test.
class EmbeddedMap {
  load(url,ready,progress,fail){
    const texture=new T.DataTexture();
    assert.match(url,/^data:image\/webp;base64,/);
    sharp(Buffer.from(url.split(",")[1],"base64")).ensureAlpha().raw()
      .toBuffer({resolveWithObject:true}).then(({data,info})=>{
        texture.image={data,width:info.width,height:info.height};
        texture.flipY=true;
        texture.needsUpdate=true;
        ready(texture);
      },fail);
    return texture;
  }
}
const renderer={shadowMap:{},getRenderTarget:()=>null,setRenderTarget(){},render(){}};
const sim=create({...T,TextureLoader:EmbeddedMap},renderer);
await sim.ready;
const bed=sim.world.children.find(o=>o.geometry?.attributes.route);
const stand=sim.world.children.find(o=>o.isInstancedMesh&&o.geometry.type==="CylinderGeometry");
const cast=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0)),pose=new T.Matrix4();
function gap(x,y,z){
  const row=Math.floor(-z+30);
  bed.geometry.setDrawRange((row-1)*84*6,3*84*6);
  cast.ray.origin.set(x,100,z);
  const hit=cast.intersectObject(bed,false)[0];
  assert.ok(hit);
  return y-hit.point.y;
}
function count(roots){
  sim.draw(sim.pose(0),{drifts:true,roots},false,"ultra");
  sim.world.updateMatrixWorld(true);
  let floating=0;
  assert.equal(stand.count,1760);
  for(let i=0;i<stand.count;i++){
    stand.getMatrixAt(i,pose);
    const m=pose.elements,x=m[12],y=m[13]-.5*m[5],z=m[14],r=m[0];
    let min=gap(x,y,z);
    if(roots)assert.ok(min<0&&min>-.5);
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6;
      min=Math.min(min,gap(x+Math.sin(a)*r,y,z+Math.cos(a)*r));
    }
    if(min>.1)floating++;
  }
  bed.geometry.setDrawRange(0,Infinity);
  return floating;
}
const previous=count(false),current=count(true);
console.log({trees:stand.count,previous,current});
assert.equal(previous,172);assert.equal(current,0);

// Sample the production transforms against the triangles used by the rally.
// Project the full trunk cylinder onto XZ for a conservative separation check.
import {center} from "./track.mjs";
const cut=sim.owned.find(layer=>layer.root?.name==="Exposed winter cut");
assert.ok(cut?.slots.length>40);
const trees=[],near=new T.Vector3(),tri=new T.Triangle();
for(const roots of [false,true]){
  sim.draw(sim.pose(0),{drifts:true,roots},false,"ultra");
  for(let i=0;i<stand.count;i++){
    stand.getMatrixAt(i,pose);
    const m=pose.elements;
    trees.push([new T.Vector3(m[12],0,m[14]),Math.hypot(m[0],m[2])]);
  }
}
let closest=Infinity,shallowest=Infinity,clearance=Infinity;
const verts=cut.root.geometry.attributes.position;
for(const {m} of cut.slots){
  const [x,y,z]=m.elements.slice(12);
  shallowest=Math.min(shallowest,-gap(x,y,z));
  const adjacent=trees.filter(([axis])=>Math.hypot(axis.x-x,axis.z-z)<9);
  for(let j=0;j<verts.count;j+=3){
    for(const [k,v] of [tri.a,tri.b,tri.c].entries()){
      v.fromBufferAttribute(verts,j+k).applyMatrix4(m);
      clearance=Math.min(clearance,Math.abs(v.x-center(-v.z)));
      v.y=0;
    }
    const span=Math.max(tri.a.z,tri.b.z,tri.c.z)-Math.min(tri.a.z,tri.b.z,tri.c.z);
    const curve=(12*.024**2+5*.043**2)*span**2/8;
    for(const v of [tri.a,tri.b,tri.c])assert.ok(Math.abs(v.x-center(-v.z))-curve>5.9);
    for(const [axis,r] of adjacent){
      tri.closestPointToPoint(axis,near);
      closest=Math.min(closest,near.distanceTo(axis)-r);
    }
  }
}
bed.geometry.setDrawRange(0,Infinity);
console.log({blocks:cut.slots.length,shallowest,clearance,closest});
assert.ok(shallowest>0&&clearance>=5.93&&closest>0);
for(const d of [30,200,420,600]){
  cut.update(d,true,false);
  const first=cut.root.instanceMatrix.array.slice(0,16*cut.root.count);
  cut.update(d,true,true);
  assert.equal(16*cut.root.count,first.length);
  for(let j=0;j<first.length;j++){
    const b=cut.root.instanceMatrix.array[j];
    if(j%16===13)assert.ok(b<first[j]);
    else assert.equal(b,first[j]);
  }
  cut.update(d,true,false);
  assert.deepEqual(first,cut.root.instanceMatrix.array.slice(0,first.length));
}

// Test both meshes on the actual winter bank, including the buried
// first and last rows at a break. Each section spans one longitudinal metre.
const ledge=sim.owned.find(layer=>layer.root?.name==="Snow crust and exposed ledges");
assert.ok(ledge?.sections?.length>0);
const baseGeometry=ledge.root.geometry;
for(const loaded of [true,false]){
  ledge.weather(loaded);
  const mesh=ledge.root.geometry,points=mesh.attributes.position;
  assert.equal(mesh===baseGeometry,!loaded);
  let margin=Infinity,burial=Infinity,faces=0;
  for(const {base,d} of ledge.sections){
    for(let row=0;row<ledge.rows;row++){
      const i=base+row,x=points.getX(i),y=points.getY(i),z=points.getZ(i);
      assert.ok(Number.isFinite(y)&&z===-d);
      if(row===0||row===ledge.rows-1)burial=Math.min(burial,-gap(x,y,z));
    }
  }
  for(let i=0;i<mesh.index.count;i+=3){
    let low=Infinity,high=-Infinity;
    for(const [j,v] of [tri.a,tri.b,tri.c].entries()){
      v.fromBufferAttribute(points,mesh.index.getX(i+j));
      low=Math.min(low,v.z);high=Math.max(high,v.z);
    }
    const sag=(12*.024**2+5*.043**2)*(high-low)**2/8;
    assert.ok(high-low<=1&&Math.sign(tri.a.x-center(-tri.a.z))===Math.sign(tri.b.x-center(-tri.b.z))&&
      Math.sign(tri.b.x-center(-tri.b.z))===Math.sign(tri.c.x-center(-tri.c.z)));
    for(const v of [tri.a,tri.b,tri.c])margin=Math.min(margin,Math.abs(v.x-center(-v.z))-sag);
    faces++;
  }
  console.log(JSON.stringify({loaded,faces,margin,burial}));
  assert.ok(faces>0&&margin>5.9&&burial>0);
}
bed.geometry.setDrawRange(0,Infinity);
