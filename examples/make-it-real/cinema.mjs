// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import {readFileSync,writeFileSync} from "node:fs";
import {aircraft} from "./plane.mjs";
import {baseHeight} from "./inlet.mjs";
import {valley} from "../../skills/folkex-blender-studio/scripts/valley.mjs";
import {bands} from "../../skills/folkex-blender-studio/scripts/physical.mjs";
const [weather,dest]=process.argv.slice(2);
const packet={};
for(const name of ["relief","surface","mist","high"]){
  packet[name]=readFileSync(weather+"/"+name+(name==="relief"?".u8":".rgba")).toString("base64");
}
const terrain=valley(T,packet,true),cols=494,rows=640;
const p=new Float32Array((cols+1)*(rows+1)*3);
for(let r=0;r<=rows;r++){
  const f=r/rows,z=760-2700*f-6100*f**3;
  for(let c=0;c<=cols;c++){
    const k=c/cols*2-1,x=k*(675+4350*k*k);
    const y=terrain.terrain(x,z,baseHeight(x,z));
    p.set([x,-z,y],(r*(cols+1)+c)*3);
  }
}
const parts=[],jet=aircraft();jet.updateMatrixWorld(true);
jet.traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry,points=g.attributes.position,xyz=[],v=new T.Vector3();
  for(let j=0;j<points.count;j++){
    v.fromBufferAttribute(points,j).applyMatrix4(o.matrixWorld);
    xyz.push(...v.toArray().map(n=>Math.round(n*1e6)/1e6));
  }
  const mat=o.material,name=mat.isShaderMaterial?(mat.transparent?"Flame":"Glow"):mat.name;
  parts.push({xyz,index:g.index?Array.from(g.index.array):null,name,color:mat.color?.toArray(),
    round:["SphereGeometry","CylinderGeometry"].includes(g.type)});
});
writeFileSync(dest+"/terrain.f32",new Uint8Array(p.buffer),{flag:"wx"});
writeFileSync(dest+"/film.json",JSON.stringify({cols,rows,bands,parts}),{flag:"wx"});
console.log("Exported "+parts.length+" parts, "+p.length/3+" terrain points.");
