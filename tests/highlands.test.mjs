// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {field,relief} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("both seeded banks leave room for wings and retain submerged edges",()=>{
  const f=relief(),g=relief();
  assert.throws(()=>field(.25));
  for(const s of [-1,1])for(let d=-100;d<4400;d+=31){
    assert.ok(f(d,0,s)[1]<0);
    assert.deepEqual(f(d,.31,s),g(d,.31,s));
    assert.ok(f(d,0,s)[0]*s>=24&&f(d,1,s)[1]>90);
  }
});

import {bands} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("terrain retains the camera and a full shadow margin",()=>{
  for(const tier of ["low","medium","high","ultra"])for(let d=0;d<3100;d+=19){
    const [back,near,mid,end]=bands(d,tier);
    assert.ok(back<=d-300&&near>d+120&&mid>near&&end>=d+2900);
  }
  assert.throws(()=>bands(NaN,"high"));assert.throws(()=>bands(0,"max"));
});

import {escarpment} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("scarps retain both water edges and lift rock above the bench",()=>{
  const rock=relief(),cliff=escarpment();
  let faces=0;
  for(const side of [-1,1])for(let d=0;d<3000;d+=11){
    assert.deepEqual(cliff(d,0,side),rock(d,0,side));
    for(let j=1;j<=32;j++){
      const [x,y]=cliff(d,j/104,side);
      assert.ok(x*side>=24&&Number.isFinite(y));
      if(y-rock(d,j/104,side)[1]>70)faces++;
    }
  }
  assert.ok(faces>750);
});

import {mineralTile} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("mineral relief stores repeatable slopes and variable vein masks",()=>{
  const data=mineralTile(64);assert.deepEqual(data,mineralTile(64));
  assert.equal(data.length,64*64*4);
  for(let c=0;c<4;c++)assert.ok(new Set(data.filter((_,i)=>i%4===c)).size>10);
  assert.throws(()=>mineralTile(-2));
});

import {scatterSite} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("rock pivots stay inside the source triangle and on its plane",()=>{
  for(const u of [0,.1,.9,1])for(const v of [0,.5,1]){
    const [x,y,z]=scatterSite([0,1,0],[2,5,0],[0,4,1],u,v);
    assert.ok(x>=0&&z>=0&&x/2+z<=1.000001);
    assert.ok(Math.abs(y-(1+2*x+3*z))<1e-6);
  }
});

import {mineralFinish} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("weathering has a separate bypass and restores the previous material hook",()=>{
  let freed=false;
  const T={DataTexture:class{dispose(){freed=true}}};
  const original=s=>s.modified=true,m={onBeforeCompile:original},kit=mineralFinish(T,m);
  const sh={vertexShader:"",fragmentShader:"#include <normal_fragment_maps>",uniforms:{}};
  m.onBeforeCompile(sh);assert.ok(sh.modified);
  kit.update(false,true);assert.ok(sh.uniforms.deposits.value&&!sh.uniforms.bedrockOn.value);
  kit.update(true,false);assert.ok(!sh.uniforms.deposits.value&&sh.uniforms.bedrockOn.value);
  kit.dispose();assert.equal(m.onBeforeCompile,original);assert.ok(freed);
});

import {winterFold} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("winter relief holds a protected corridor at every sampled station",()=>{
  const peak=winterFold();
  for(const side of [-1,1])for(let d=-100;d<800;d+=3){
    assert.ok(peak(d,0,side)[1]<0&&peak(d,1,side)[1]>20);
    for(let k=0;k<=20;k++)assert.ok(peak(d,k/20,side)[0]*side>=29);
  }
});

import {buttress} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Layered fins never enter the flight corridor",()=>{
  const bend=z=>26*Math.sin(z*.013);
  for(const side of [-1,1])for(let seed=0;seed<24;seed++){
    const a=buttress(side,34,55,410,seed,bend);
    assert.equal(a.vertices.length,a.colors.length);
    for(let i=0;i<a.vertices.length;i+=3)
      assert.ok(side*(a.vertices[i]-bend(-a.vertices[i+2]))>=24.99);
  }
  assert.throws(()=>buttress(0,10,0,0,1,bend));
});

import {rockPoint} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Coherent fracture surfaces, buried roots and exposed snow caps",()=>{
  const crest=new Set();
  for(let i=0;i<=3;i++){
    const foot=rockPoint(0,-1,0,i),top=rockPoint(0,1,0,i);
    assert.ok(foot.shape[1]<-.5&&top.shape[1]>.4);
    assert.ok(top.shade>0);crest.add(top.shape.join(","));
    assert.deepEqual(top,rockPoint(0,1,0,i));
  }
  assert.equal(crest.size,4);
});

import {bedSection,rockUnit} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Bedding is continuous across mesh groups and protects low banks and root positions",()=>{
  let carved=0;
  for(const side of [-1,1])for(let d=-160;d<=4400;d+=5){
    assert.ok(Math.abs(rockUnit(d,side).tilt-rockUnit(d+.01,side).tilt)<.001);
    for(const h of [-1,7,19,72,164]){
      const x=side*37,[r,y]=bedSection(d,x,h,.1);
      assert.ok(r*side>=25&&Number.isFinite(y));
      if(h<21)assert.deepEqual([r,y],[x,h]);
      if(h<119)assert.deepEqual(bedSection(d,x,h,.62),[x,h]);
      if(Math.abs(y-h)>4)carved++;
    }
  }
  assert.ok(carved>200);
});

import {depositSite} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Sorted debris sits inside its source triangle with finer stones near water",()=>{
  const kinds=new Set();
  for(const side of [-1,1])for(let d=0;d<3400;d+=7){
    for(const main of [true,false]){
      const wet=depositSite(.2,d,side,main,1,.61,.73),dry=depositSite(12,d,side,main,1,.61,.73);
      if(!main)assert.ok(wet.scale[1]<dry.scale[1]);
      kinds.add(wet.kind);
      assert.ok(wet.burial>0&&wet.burial<wet.scale[1]*.3);
      assert.ok(wet.rotation.every(Number.isFinite));
    }
  }
  assert.equal(kinds.size,3);
});

import {spurSection} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
import {tape as replay} from "../examples/make-it-real/track.mjs";
test("visual spurs keep the river toe and both flight envelopes through the full replay",()=>{
  const pose=replay(),wall=escarpment();
  let changed=0;
  for(let i=0;i<480;i++){
    const p=pose(i/24);
    for(const [d,dx] of [[p.d*4.5,p.x*1.9],[p.d*4.5+75,4*Math.sin(p.t)]])
      for(const side of [-1,1])for(let j=0;j<=104;j++){
        const [x,h]=wall(d,j/104,side),[xx,y]=spurSection(d,x,h);
        assert.ok(Number.isFinite(y)&&xx*side>=Math.abs(x)&&Math.abs(xx-dx)>14);
        if(h<=6)assert.deepEqual([xx,y],[x,h]);
        if(h-y>50)changed++;
      }
  }
  assert.ok(changed>5000);
});

import {soleDistance} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Signed vertical contact checks every projected facet and excludes a miss",()=>{
  const f=[0,-1,0,2,1,0,0,-1,2,0,2,0,2,2,0,0,2,2];
  assert.equal(soleDistance(f,.5,0,.3),-.5);
  assert.equal(soleDistance(f,.5,-1,.3),.5);
  assert.equal(soleDistance(f,1,0,1),0);
  assert.equal(soleDistance(f,2,0,1),Infinity);
});

import {ridgeline} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("paired ridges keep the low river and both replay aircraft clear",()=>{
  assert.throws(()=>ridgeline({setback:67}),RangeError);
  const reshape=ridgeline(),wall=escarpment(),pose=replay();
  let openings=0;
  for(let i=0;i<480;i++){
    const p=pose(i/24);
    for(const [d,dx] of [[p.d*4.5,p.x*1.9],[p.d*4.5+75,4*Math.sin(p.t)]])
      for(const side of [-1,1])for(let j=0;j<=104;j++){
        const [a,b]=wall(d,j/104,side),[x,h]=spurSection(d,a,b);
        const [u,v]=reshape(d,x,h);
        assert.ok(Math.abs(u)>=Math.abs(x)&&Math.abs(u-dx)>14&&Number.isFinite(v));
        if(h<=18||Math.abs(x)<=32)assert.deepEqual([u,v],[x,h]);
        if(h-v>110)openings++;
      }
  }
  assert.ok(openings>10000);
});

import {splitFace} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
import {remoteStand} from "../skills/folkex-blender-studio/scripts/woodland.mjs";
test("fault blocks preserve the toe, lateral margin and planted slopes",()=>{
  let cuts=0,lips=0;
  for(let d=0;d<3000;d+=5)for(const x of [-90,90]){
    assert.deepEqual(splitFace(d,x,18,.18),[x,18]);
    assert.deepEqual(splitFace(d,x,80,.52),[x,80]);
    const [a,b]=splitFace(d,x,80,.19);
    assert.ok(a*x>0&&Math.abs(a)>39&&b>65);
    cuts+=Math.abs(a)>96;lips+=Math.abs(a)<83;
  }
  assert.ok(cuts>20&&lips>20);
  assert.ok(remoteStand(-175,174)&&!remoteStand(174,174)&&!remoteStand(400,Infinity));
});

import {wallRib} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("cliff ribs alternate with slots above the planted toe and inside the distant rim",()=>{
  for(const side of [-1,1]){
    let front=0,back=0;
    for(let d=0;d<2400;d+=4){
      for(const [x,y] of [[200,112],[620,221],[60,152]])assert.deepEqual(wallRib(d,x*side,y),[x*side,y]);
      const [x,y]=wallRib(d,240*side,205);
      assert.ok(x*side>60&&y>112);
      if(x*side<225)front++;
      if(x*side>255)back++;
    }
    assert.ok(front>40&&back>20);
  }
});

test("bare lower walls can break the shelf while the planted and river vertices stay fixed",()=>{
  assert.deepEqual(wallRib(560,-177,91),[-177,91]);
  assert.notDeepEqual(wallRib(560,-177,91,true),[-177,91]);
  assert.deepEqual(wallRib(560,177,48,true),[177,48]);
});

import {bedding} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("the rib switch restores jointed colours and positions and keeps planted faces flat",()=>{
  const attr=a=>({array:new Float32Array(a),count:a.length/3,
    getX(i){return this.array[3*i]},getY(i){return this.array[3*i+1]},getZ(i){return this.array[3*i+2]}});
  const position=attr([200,70,-10,201,70,-10,200,70,-11,200,240,-10,201,265,-10,200,240,-11]);
  const normal=attr([0,1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0,0]);
  const color=attr(Array(18).fill(.62));
  const geometry={index:{array:[0,1,2,3,4,5]},attributes:{position,normal,color},computeBoundingSphere(){}};
  const layers=bedding({root:{children:[{geometry}]}},()=>0,true);
  const original=position.array.slice();
  layers.update(true,true);
  const saved=position.array.slice(),shade=color.array.slice();
  layers.update(true,true,true);
  assert.deepEqual(saved.slice(0,9),position.array.slice(0,9));
  assert.notDeepEqual(saved,position.array);
  assert.notDeepEqual(shade,color.array);
  layers.update(true,true);
  assert.deepEqual(saved,position.array);
  assert.deepEqual(shade,color.array);
  layers.dispose();
  assert.deepEqual(original,position.array);
});

import {rockFan} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("runout fans leave gaps and separate larger inland blocks from isolated stacks",()=>{
  assert.throws(()=>rockFan(1,0,4,0));
  for(const side of [-1,1]){
    let teeth=0,gaps=0,crest=0;
    for(let i=0;i<1200;i++){
      const a=rockFan(i,side,.28,.93),b=rockFan(i,side,14,.93);
      if(a.stack>.2)teeth++;
      if(a.run===0)gaps++;
      if(b.size>1.25)crest++;
      assert.ok(a.height>0&&b.stack===0&&rockFan(i,side,.28,.93,false).stack===0);
    }
    assert.ok(teeth>30&&gaps>200&&crest>30);
  }
});

import {drainage} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("drainage scales with terrain and separates exposed ribs from channels",()=>{
  assert.throws(()=>drainage(1,2,3,0),RangeError);
  const grooves=[],outcrops=[];
  for(let d=0;d<700;d+=3){
    const p=drainage(d,-240,196);
    assert.deepEqual(p,drainage(d*2,-480,392,2));
    assert.ok(p.channel>=0&&p.rib>=0&&p.channel+p.rib<=1.000001);
    grooves.push(p.channel);outcrops.push(p.rib);
  }
  assert.ok(Math.max(...grooves)>.7&&Math.max(...outcrops)>.7);
});

import {rearRange} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
import * as RangeThree from "three";
test("overlapping ridges retain their crest at every draw distance",()=>{
  for(const climate of ["valley","coast","snow"]){
    const range=rearRange(RangeThree,d=>0,climate);
    assert.equal(range.root.children.length,2);
    for(const {geometry} of range.root.children){
      const p=geometry.attributes.position,c=geometry.attributes.color;
      assert.equal(c.count,p.count);
      assert.ok(p.array.every(Number.isFinite)&&c.array.every(Number.isFinite));
      for(let i=0;i<p.count;i++)assert.ok(Math.abs(p.getX(i))>100);
    }
    range.dispose();
  }
  assert.throws(()=>rearRange(RangeThree,()=>0,"unknown"),RangeError);
});
