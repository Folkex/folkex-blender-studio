// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// CPU geometry check with the real road and stand transforms, no graphics context.
import * as T from "three";
import assert from "node:assert/strict";
import {create} from "./rally.mjs";
const renderer={shadowMap:{},getRenderTarget:()=>null,setRenderTarget(){},render(){}};
const sim=create(T,renderer);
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
