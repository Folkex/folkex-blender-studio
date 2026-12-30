// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import * as T from "three";
import {highlands, ridgeline, riverScarps, bankShoulder, bedding, bankForms}
  from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {shelfRoots} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";

const bend = d => 20*Math.sin(d*.011) + 32*Math.sin(d*.0052);
const valley = highlands(T,bend,{scarps:true,profile:true,skyline:ridgeline()});
const skin = bedding(valley,bend,true);
skin.update(true,true,true);
const wall = riverScarps(T,bend,valley.root.children[0].material,undefined,true,true,true);
const initial = wall.root.geometry;
const shoulder = bankShoulder(T,wall,valley,bend);
try {
  assert.deepEqual(wall.ranges.map(r=>r.form),bankForms);
  assert.equal(wall.ranges.length,12);
  const source = initial.attributes.position;
  for(const [d,top,y] of shoulder.supports){
    assert.ok(Number.isFinite(d+top+y) && top-y > .89);
  }
  shoulder.update(true);
  const geom = wall.root.geometry;
  assert.deepEqual(geom.index.array,initial.index.array);
  const {position:p,normal:n} = geom.attributes;
  let changed = 0, clearance = Infinity, fixed = 0;
  for(const site of wall.ranges){
    for(let i=site.start;i<site.end;i++){
      const distance=site.side*(p.getX(i)-bend(-p.getZ(i)));
      clearance=Math.min(clearance,distance);
      const moved = p.getX(i)!==source.getX(i) || p.getY(i)!==source.getY(i) || p.getZ(i)!==source.getZ(i);
      if(site.at!==1103 || (i-site.start)%site.stride<7){ assert.ok(!moved);fixed++; }
      if(moved) changed++;
      assert.ok(Number.isFinite(n.getX(i)+n.getY(i)+n.getZ(i)));
    }
  }
  assert.ok(changed>160 && clearance>23.499);
  const roots=shelfRoots(T,wall,bend);
  assert.ok(roots.length>0);
  let error=0;
  for(const {triangle,point:[x,y,d]} of roots){
    const vs=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(p,geom.index.getX(triangle*3+j)));
    const tri=new T.Triangle(...vs),anchor=new T.Vector3(x,y,-d);
    error=Math.max(error,anchor.distanceTo(tri.closestPointToPoint(anchor,new T.Vector3())));
  }
  assert.ok(error<1e-5);
  wall.history(1450,215);
  shoulder.update(false);
  assert.equal(wall.root.geometry,initial);
  shoulder.update(true);
  assert.deepEqual(wall.root.geometry.drawRange,initial.drawRange);
  console.log(JSON.stringify({sites:12,changed,fixed,clearance,roots:roots.length,error,seats:shoulder.supports.length}));
} finally {
  shoulder.dispose();wall.dispose();skin.dispose();valley.dispose();
}
