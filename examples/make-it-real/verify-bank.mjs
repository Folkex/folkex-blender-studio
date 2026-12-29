// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Exercise the same sorted rock pools used on the pursuit route without a GPU.
import assert from "node:assert/strict";
import * as T from "three";
import {scree,highlands,ridgeline} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
const bend=d=>20*Math.sin(d*.011)+32*Math.sin(d*.0052);
const valley=highlands(T,bend,{scarps:true,profile:true,skyline:ridgeline()});
const rocks=scree(T,valley,519,bend,true);
function matrices(d,on){
  rocks.update(d,true,true,true,162,true,[620,283],true,on);
  return rocks.root.children.filter(mesh=>mesh.visible).map(mesh=>
    mesh.instanceMatrix.array.slice(0,16*mesh.count));
}
try{
  const f=rocks.support.fan;
  assert.equal(f.unsupported,0);
  assert.equal(f.tested,2*rocks.support.feet.slabs);
  assert.ok(f.minOffset>=22&&f.stacks>0);
  const rows=[];
  for(const station of [0,636.7,1320.65,2296.23]){
    const before=matrices(station,false);
    const after=matrices(station,true);
    let smaller=0,larger=0;
    assert.equal(before.length,after.length);
    for(let i=0;i<before.length;i++){
      const a=before[i],b=after[i];
      assert.equal(a.length,b.length);
      for(let j=0;j<a.length;j+=16){
        // Every rock retains the same horizontal anchor and a positive scale.
        assert.equal(a[j+12],b[j+12]);
        assert.equal(a[j+14],b[j+14]);
        const x=new T.Matrix4().fromArray(a,j).determinant();
        const y=new T.Matrix4().fromArray(b,j).determinant();
        assert.ok(x>0&&y>0);
        if(y<x*.9)smaller++;
        if(y>x*1.1)larger++;
      }
    }
    assert.ok(smaller>0&&larger>0);
    assert.deepEqual(matrices(station,false),before);
    matrices(station+500,true);
    assert.deepEqual(matrices(station,true),after);
    rows.push({station,smaller,larger});
  }
  console.log(JSON.stringify({fan:f,rows}));
}finally{
  rocks.dispose();valley.dispose();
}
