// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Export closed airframe components separately. Additive glow and flame meshes are lights.
import {aircraft} from "./plane.mjs";
import * as T from "three";
import {writeFileSync} from "node:fs";
const ship=aircraft(), parts=[];
ship.updateMatrixWorld(true);
ship.traverse(o=>{
  if(!o.isMesh||o.material.isShaderMaterial)return;
  const g=o.geometry,points=g.attributes.position,xyz=[],v=new T.Vector3();
  for(let j=0;j<points.count;j++){
    v.fromBufferAttribute(points,j).applyMatrix4(o.matrixWorld);
    xyz.push(...v.toArray().map(n=>Math.round(n*1e6)/1e6));
  }
  parts.push({xyz,index:g.index?Array.from(g.index.array):null});
});
const data={parts,units:"m",exits:[[-.96,0,4.974],[.96,0,4.974]],radius:.435};
writeFileSync(process.argv[2],JSON.stringify(data),{flag:"wx"});
console.log("Exported",parts.length,"airframe solids");
