// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import * as T from "three";
import {rearSaddle, splitCrown, bendWall, fallAprons, highlands, ridgeline, riverScarps, bankShoulder, plateScars, splitSpur, spurReturn, spurLedges, blockReturns, bedding, bankForms}
  from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {apronRoots, shelfRoots} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";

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
  const fall=fallAprons(T,valley.root.children[1],bend,wall.root.material);
  assert.equal(new Set(fall.anchors.map(a=>a.station)).size,4);
  for(const {anchor,face} of fall.anchors){
    assert.ok(face.closestPointToPoint(anchor,new T.Vector3()).distanceTo(anchor)<1e-6);
    assert.ok(anchor.x-bend(-anchor.z)>23.499&&anchor.y>.19);
  }
  let clearanceRock=Infinity;
  const rocks=fall.root.children.at(-1),matrix=new T.Matrix4(),point=new T.Vector3();
  const originalRock=rocks.geometry;
  for(const compact of [false,true,false]){
    fall.compact(compact);
    assert.equal(rocks.geometry===originalRock,!compact);
    for(let i=0;i<rocks.count;i++){
    rocks.getMatrixAt(i,matrix);
    const v=rocks.geometry.attributes.position;
    for(let k=0;k<v.count;k++){
      point.fromBufferAttribute(v,k).applyMatrix4(matrix);
      clearanceRock=Math.min(clearanceRock,point.x-bend(-point.z));
    }
  }
  }
  assert.ok(clearanceRock>23.499);
  console.log(JSON.stringify({rocks:rocks.count,clearanceRock}));
  const carved=fallAprons(T,valley.root.children[1],bend,wall.root.material,
    (site,u,r,h)=>site===1407?bendWall(u,r,h):bendWall(u,r,h,27),[1240,1407]);
  let nearest=Infinity,minimum=Infinity,maximum=-Infinity;
  for(const {anchor,face} of carved.anchors)
    assert.ok(face.closestPointToPoint(anchor,new T.Vector3()).distanceTo(anchor)<1e-6);
  for(let k=0;k<4;k++){
    const v=carved.root.children[k].geometry.attributes.position,base=fall.root.children[k].geometry.attributes.position;
    if(k>1){assert.deepEqual(v.array,base.array);continue}
    for(let i=0;i<v.count;i++){
      nearest=Math.min(nearest,v.getX(i)-bend(-v.getZ(i)));
      const row=Math.floor(i/34),col=i%34;
      if(row%3||col%3)continue;
      const id=row/3*12+col/3;
      const dy=v.getY(i)-base.getY(id);
      if(!row||!col||col===33||row===v.count/34-1||k>1){
        assert.equal(dy,0);assert.equal(v.getX(i),base.getX(id));
      }
      minimum=Math.min(minimum,dy);maximum=Math.max(maximum,dy);
    }
  }
  const rubble=carved.root.children.at(-1);
  for(const compact of [false,true]){
    carved.compact(compact);
    const pts=rubble.geometry.attributes.position;
    for(let i=0;i<rubble.count;i++){
      rubble.getMatrixAt(i,matrix);
      for(let j=0;j<pts.count;j++){
        point.fromBufferAttribute(pts,j).applyMatrix4(matrix);
        nearest=Math.min(nearest,point.x-bend(-point.z));
      }
    }
  }
  assert.ok(minimum<-8&&maximum>7&&nearest>23.499);
  console.log(JSON.stringify({minimum,maximum,nearest,seated:carved.anchors.length}));
  const shrubs=apronRoots(T,carved,bend);
  assert.ok(shrubs.length>20);
  for(const {p,tri,up} of shrubs){
    assert.ok(up>=.58&&p.y>4.99);
    assert.ok(tri.closestPointToPoint(p,new T.Vector3()).distanceTo(p)<1e-6);
  }
  console.log(JSON.stringify({apronRoots:shrubs.length}));
  const upper=fallAprons(T,valley.root.children[1],bend,wall.root.material,
    (site,u,r,h)=>site===1407?bendWall(u,r,h):bendWall(u,r,h,27),[1240,1407],
    (site,...args)=>site===1407?splitCrown(...args):null);
  let lower=0,higher=0,crownChanged=0;
  for(let k=0;k<4;k++){
    const v=upper.root.children[k].geometry.attributes.position;
    const orig=carved.root.children[k].geometry.attributes.position;
    assert.equal(v.count,orig.count);
    for(let i=0;i<v.count;i++){
      const delta=v.getY(i)-orig.getY(i);
      if(k!==1||orig.getY(i)<23.999||i%34===0||i%34===33){
        assert.equal(delta,0);assert.equal(v.getZ(i),orig.getZ(i));assert.equal(v.getX(i),orig.getX(i));
      }
      assert.ok(v.getX(i)-bend(-v.getZ(i))>25.999);
      lower=Math.min(lower,delta);higher=Math.max(higher,delta);
      if(Math.abs(delta)>.2)crownChanged++;
    }
  }
  assert.ok(lower< -8&&higher>3&&crownChanged>25);
  for(const {anchor,face} of upper.anchors)assert.ok(face.closestPointToPoint(anchor,new T.Vector3()).distanceTo(anchor)<1e-6);
  const newRoots=apronRoots(T,upper,bend);
  assert.ok(newRoots.length>0);
  console.log(JSON.stringify({lower,higher,crownChanged,crownRoots:newRoots.length}));
  const later=fallAprons(T,valley.root.children[1],bend,wall.root.material,
    (site,u,r,h)=>site===1407?bendWall(u,r,h):site===1240?bendWall(u,r,h,27):null,[1240,1407,2044],
    (site,...args)=>site===1407?splitCrown(...args):site===2044?rearSaddle(...args):null);
  for(const i of [0,1,3]){
    const positions=apron=>apron.root.children[i].geometry.attributes.position.array;
    assert.deepEqual(positions(upper),positions(later));
  }
  const prev=upper.root.children[2].geometry.attributes.position;
  const revised=later.root.children[2].geometry.attributes.position;
  let setback=0,drop=0,riseBack=0,nearBack=Infinity;
  for(let i=0;i<revised.count;i++){
    const row=Math.floor(i/34),col=i%34;
    assert.ok(Number.isFinite(revised.getY(i)));
    const d=-revised.getZ(i);
    nearBack=Math.min(nearBack,revised.getX(i)-bend(d));
    if(row%3||col%3)continue;
    const j=row/3*12+col/3;
    const diff=revised.getY(i)-prev.getY(j);
    if(col===0||col===33||!row||row===revised.count/34-1)assert.ok(Math.abs(diff)<.001);
    drop=Math.min(drop,diff);riseBack=Math.max(riseBack,diff);
    setback=Math.max(setback,revised.getX(i)-prev.getX(j));
  }
  for(const {anchor,face} of later.anchors)
    assert.ok(face.closestPointToPoint(anchor,new T.Vector3()).distanceTo(anchor)<1e-6);
  assert.ok(nearBack>25.999&&drop< -3&&riseBack>2&&setback>2);
  console.log(JSON.stringify({drop,riseBack,setback,nearBack,apronSeats:later.anchors.length}));
  later.dispose();
  upper.dispose();
  carved.dispose();
  fall.dispose();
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
  const blocks=blockReturns(T,wall,bend,geom);
  const bp=blocks.attributes.position;
  assert.deepEqual(blocks.index.array,geom.index.array);
  for(const site of wall.ranges){
    let moved=0;
    for(let i=site.start;i<site.end;i++){
      const row=(i-site.start)%site.stride;
      const delta=bp.getY(i)-p.getY(i);
      if(row<7||row===14)assert.equal(delta,0);
      if(delta!==0)moved++;
      assert.ok(site.side*(bp.getX(i)-bend(-bp.getZ(i)))>23.499);
    }
    assert.ok(moved>0);
  }
  const spur=splitSpur(wall,bend,blocks,1103,-1);
  const q=spur.attributes.position;
  let deep=0,raised=0;
  for(const site of wall.ranges)for(let i=site.start;i<site.end;i++){
    const j=(i-site.start)%site.stride;
    const delta=q.getY(i)-bp.getY(i);
    if(site.at!==1103||j<=6||j===14){
      assert.equal(delta,0);assert.equal(q.getX(i),bp.getX(i));
    }
    assert.equal(q.getZ(i),bp.getZ(i));
    assert.ok(site.side*(q.getX(i)-bend(-q.getZ(i)))>23.499);
    if(delta < -7)deep++;
    if(delta > 2)raised++;
  }
  assert.ok(deep>15&&raised>4);
  assert.deepEqual(spur.index.array,blocks.index.array);
  assert.throws(()=>splitSpur(wall,bend,blocks,1103,1),RangeError);
  console.log(JSON.stringify({deep,raised}));
  const cut=plateScars(T,wall,bend,spur,[691,754,1103,1992,2336]);
  const face=cut.geometry,points=face.attributes.position;
  assert.ok(points.count>q.count);
  for(let i=0;i<points.count;i++){
    const d=-points.getZ(i),x=points.getX(i),y=points.getY(i);
    assert.ok(Number.isFinite(d+x+y)&&Math.abs(x-bend(d))>=23.499);
  }
  const edges=new Map();
  for(let k=0;k<face.index.count;k+=3)for(let j=0;j<3;j++){
    const a=face.index.getX(k+j),b=face.index.getX(k+(j+1)%3);
    const key=Math.min(a,b)*1000000+Math.max(a,b);
    edges.set(key,(edges.get(key)||0)+1);
  }
  for(const [edge,count] of edges){
    assert.ok(count===1||count===2);
    if(edge%1000000>=q.count)assert.equal(count,2);
  }
  let prefix=0;
  for(const {start,end,stride} of wall.ranges){
    cut.range(prefix);
    assert.equal(face.index.getX(face.drawRange.start),start);
    prefix+=((end-start)/stride-1)*(stride-1)*6;
  }
  cut.range(prefix);assert.equal(face.drawRange.count,0);
  assert.throws(()=>cut.range(1),RangeError);
  console.log(JSON.stringify({sharedEdges:edges.size,extra:points.count-q.count}));
  const rear=plateScars(T,wall,bend,spur,[691,754,1103,1992,2336],
    (at,...p)=>at===1103?spurReturn(...p):null);
  const rv=rear.geometry.attributes.position;
  assert.deepEqual(rear.geometry.index.array,face.index.array);
  let depth=0,rise=0;
  for(let i=0;i<rv.count;i++){
    const d=-rv.getZ(i),y=rv.getY(i);
    assert.equal(rv.getZ(i),points.getZ(i));
    assert.ok(Math.abs(rv.getX(i)-bend(d))>=23.499);
    depth=Math.max(depth,points.getY(i)-y);rise=Math.max(rise,y-points.getY(i));
  }
  for(const {at,start,end,stride} of wall.ranges)for(let i=start;i<end;i++){
    const j=(i-start)%stride;
    if(at!==1103||j<=6||j===14){
      assert.equal(rv.getX(i),points.getX(i));assert.equal(rv.getY(i),points.getY(i));
    }
  }
  assert.ok(depth>15&&rise>18);
  const seats=shelfRoots(T,{...wall,root:{geometry:rear.geometry}},bend);
  assert.ok(seats.length);
  console.log(JSON.stringify({depth,rise,anchors:seats.length}));
  const shelf=plateScars(T,wall,bend,spur,[691,754,1103,1992,2336],
    (at,...p)=>at===1103?spurLedges(...p):null);
  const surface=shelf.geometry.attributes.position;
  assert.deepEqual(shelf.geometry.index.array,rear.geometry.index.array);
  let retreat=0,lift=0;
  for(let i=0;i<surface.count;i++){
    const d=-surface.getZ(i);
    assert.equal(surface.getZ(i),rv.getZ(i));
    assert.ok(Math.abs(surface.getX(i)-bend(d))>23.499);
    retreat=Math.max(retreat,rv.getX(i)-surface.getX(i));
    lift=Math.max(lift,surface.getY(i)-rv.getY(i));
  }
  for(const {at,start,end,stride} of wall.ranges)for(let i=start;i<end;i++){
    const j=(i-start)%stride;
    if(at!==1103||j<=6||j===14){
      assert.equal(surface.getX(i),rv.getX(i));assert.equal(surface.getY(i),rv.getY(i));
    }
  }
  const anchors=shelfRoots(T,{...wall,root:{geometry:shelf.geometry}},bend);
  assert.ok(retreat>4&&lift>4&&anchors.length>0);
  console.log(JSON.stringify({retreat,lift,shelfRoots:anchors.length}));
  shelf.dispose();
  rear.dispose();
  cut.dispose();
  spur.dispose();
  blocks.dispose();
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
