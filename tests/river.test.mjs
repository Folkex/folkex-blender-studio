// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {riverSites,riverScarps} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
const bend=d=>20*Math.sin(.011*d)+32*Math.sin(.0052*d);
test("River walls fold above the water and stay outside the swept channel",()=>{
  const material=new T.MeshStandardMaterial(),shore=riverScarps(T,bend,material);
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
