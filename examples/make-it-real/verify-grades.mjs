// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import assert from "node:assert/strict";
import {riverScarps,bankFragments} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
const bend=d=>20*Math.sin(d*.011)+32*Math.sin(d*.0052);
const stone=new T.MeshStandardMaterial();
const wall=riverScarps(T,bend,stone,undefined,true,true,true);
const a=new T.Matrix4(),b=new T.Matrix4(),rows=[];
for(let grade=0;grade<3;grade++){
 const old=bankFragments(T,wall,bend,stone,grade),wet=bankFragments(T,wall,bend,stone,grade,true);
 assert.ok(old.root.count>0);assert.equal(old.root.count,wet.root.count);
 const plates=bankFragments(T,wall,bend,stone,grade,true,true);
 let changed=0,near=Infinity,plateClearance=Infinity;
 for(let i=0;i<old.root.count;i++){
   old.root.getMatrixAt(i,a);wet.root.getMatrixAt(i,b);
   const m=new T.Matrix4();plates.root.getMatrixAt(i,m);
   assert.deepEqual(a.elements.slice(12),m.elements.slice(12));
   assert.ok(m.determinant()>0);
   assert.deepEqual(a.elements.slice(12),b.elements.slice(12));
   assert.ok(b.determinant()>0);
   if(!a.equals(b))changed++;
   const v=wet.root.geometry.attributes.position;
   for(let k=0;k<v.count;k++){
     const p=new T.Vector3().fromBufferAttribute(v,k).applyMatrix4(b);
     near=Math.min(near,Math.abs(p.x-bend(-p.z)));
     p.fromBufferAttribute(v,k).applyMatrix4(m);
     plateClearance=Math.min(plateClearance,Math.abs(p.x-bend(-p.z)));
   }
 }
 assert.equal(changed,old.root.count);assert.ok(near>21);
 const snapshot=()=>Array.from(wet.root.instanceMatrix.array.slice(0,16*wet.root.count));
 wet.update(686,156);const left=snapshot();
 wet.update(1510,156);wet.update(686,156);assert.deepEqual(left,snapshot());
 assert.ok(plateClearance>22);
 rows.push({grade,changed,near,plateClearance});
 plates.dispose();old.dispose();wet.dispose();
}
console.log(JSON.stringify(rows));wall.dispose();stone.dispose();
