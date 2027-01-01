// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {scaleOf,outcrop} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {face} from "../examples/make-it-real/rock-face.mjs";
test("Metric pitch and embedded CC0 stone plates",()=>{
  assert.equal(scaleOf(2.7,100),1/270);
  for(const s of [0,Infinity,-1,NaN])assert.throws(()=>scaleOf(s));
  const data=Object.values(face);
  assert.equal(data.length,3);
  for(const url of data)assert.equal(Buffer.from(url.split(",")[1],"base64").toString("ascii",8,12),"WEBP");
});
test("Outcrop keeps host hooks, validates all maps and returns the material",()=>{
  const saved=()=>3,m={onBeforeCompile:saved,customProgramCacheKey:()=>"rock"};
  assert.throws(()=>outcrop(null,m,{}));
  const a=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  a.update(true);assert.match(m.customProgramCacheKey(),/rock-face/);
  a.dispose();assert.equal(m.onBeforeCompile,saved);assert.equal(m.customProgramCacheKey(),"rock");
});

test("All projection layers share the bypass and retain the scan scale",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"base"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh,null);f.update(true,true);
  assert.equal(sh.uniforms.geology.value,true);
  assert.equal(sh.uniforms.stoneSpan.value,1/2.7);
  f.update(true);assert.equal(sh.uniforms.geology.value,false);
  assert.equal(sh.uniforms.struck.value,true);
  assert.equal(sh.uniforms.filterRelief.value,false);
  f.update(true,true,false,false,false,false,{filterRelief:true,riverFinish:true,dipGrain:true});
  assert.equal(sh.uniforms.dipGrain.value,true);
  assert.equal(sh.uniforms.riverFinish.value,true);
  assert.equal(sh.uniforms.filterRelief.value,true);
  f.update(true);
  assert.equal(sh.uniforms.dipGrain.value,false);
  assert.equal(sh.uniforms.riverFinish.value,false);
  assert.equal(sh.uniforms.filterRelief.value,false);
  f.dispose();
});

import {coating} from "../skills/folkex-blender-studio/scripts/patina.mjs";
test("Coating families protect marks, glowing jets and unknown finishes",()=>{
  for(const n of ["Glass","Rally glazing"])assert.equal(coating(n),3);
  for(const n of ["Aluminum rim","Rally chrome"])assert.equal(coating(n),2);
  assert.equal(coating("Rally enamel"),1);
  for(const n of ["Exhaust","Panel gap","Unassigned"])assert.equal(coating(n),0);
});

import {compaction} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("Tyre load holds the road, slip loosens the deposit",()=>{
  assert.equal(compaction(0,1),1);assert.equal(compaction(.8,0),0);
  assert.ok(compaction(1,1)<compaction(.2,1));
  assert.throws(()=>compaction(NaN,0));
});

test("Bank grains keep metric pitch across both orientations and scaled instances",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"bank"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])),{bank:true});
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh);f.update(true,true);
  assert.equal(sh.uniforms.bankStone.value,true);
  assert.match(sh.vertexShader,/instanceMatrix\*rfLocal[^]*modelMatrix\*rfLocal/);
  assert.match(sh.fragmentShader,/exposed\*dry/);
  for(const side of [-1,1])for(const scale of [1,2]){
    const pitch=x=>side*scale*x*sh.uniforms.stoneSpan.value;
    assert.equal(Math.abs(pitch(2.7/scale)-pitch(0)),1);
  }
  f.update(false);assert.equal(sh.uniforms.struck.value,false);f.dispose();
});

import {inletPoint} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
test("Exposed stone retains the waterline, winter caps and distinct coastal coverage",()=>{
  for(let d=-300;d<1700;d+=8)for(const x of [-51,51]){
    for(const h of [-8,0])assert.deepEqual(inletPoint(x,h,d),[x,h]);
    assert.ok(Math.abs(inletPoint(x,12,d)[0])>39);
  }
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"zone"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  assert.throws(()=>outcrop(null,m,maps,{climate:"elsewhere"}));
  for(const [climate,n] of [["winter",1],["coast",2]]){
    const controller=outcrop(null,m,maps,{climate});
    const sh={uniforms:{},vertexShader:"",fragmentShader:"#include <lights_physical_fragment>"};
    m.onBeforeCompile(sh);assert.equal(sh.uniforms.province.value,n);controller.dispose();
  }
});

test("Field masks use the transformed instance point, with reversible material diagnostics",()=>{
  for(const span of [2.7,5.4]){
    const m={onBeforeCompile(){},customProgramCacheKey:()=>"rock"};
    const a=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])),{width:span});
    const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>\n#include <opaque_fragment>"};
    m.onBeforeCompile(sh);a.update(true,true,true,true);
    assert.equal(sh.uniforms.facies.value,true);assert.equal(sh.uniforms.stoneSpan.value,1/span);
    assert.match(sh.vertexShader,/modelMatrix\*rfLocal/);assert.match(sh.vertexShader,/instanceMatrix\*rfLocal/);
    for(const v of [1,2,3,0]){a.inspect(v);assert.equal(sh.uniforms.rockView.value,v)}
    assert.throws(()=>a.inspect(4));a.update(true);assert.equal(sh.uniforms.facies.value,false);a.dispose();
  }
});

import {coastalCut} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {windStone} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Tidal breaks retain the channel and lee caps do not cover the whole slab",()=>{
  for(const s of [-1,1])for(let d=0;d<310;d+=6){
    assert.deepEqual(coastalCut(s*49,-2,d),[s*49,-2]);
    for(const h of [1,4,9,26,82]){const [x,y]=coastalCut(s*49,h,d);assert.ok(x*s>=43&&y>0)}
  }
  assert.equal(windStone(.2,-.4,.2).snow,0);assert.equal(windStone(.2,.8,.2).snow,1);
});

import {strataSet} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
import {scans} from "../examples/make-it-real/sediment.mjs";
test("independent metric layers require complete licensed maps",()=>{
  assert.throws(()=>strataSet(null,face,[scans[0]]));
  assert.throws(()=>strataSet(null,face,[scans[0],{name:"missing",width:1,maps:{}}]));
  assert.deepEqual(scans.map(s=>s.width),[90,2.53]);
  for(const scan of scans)for(const url of Object.values(scan.maps)){
    assert.equal(Buffer.from(url.split(",")[1],"base64").toString("ascii",8,12),"WEBP");
  }
});

test("a shared drainage field can isolate colour, wet highlights and growth",()=>{
  const mat={onBeforeCompile(){},customProgramCacheKey:()=>"test"};
  const rock=outcrop(null,mat,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  const s={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  mat.onBeforeCompile(s);
  for(const k of ["iron","polish","growth"]){
    rock.update(true,true,true,true,true,false,{runoff:true,[k]:true});
    for(const j of ["iron","polish","growth"])assert.equal(s.uniforms[j].value,j===k);
    assert.equal(s.uniforms.runoff.value,true);
  }
  rock.update(false);
  assert.equal(s.uniforms.runoff.value,false);
  assert.match(s.fragmentShader,/float catchment/);
});

import {promontory} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
test("asymmetric erosion preserves the sea, port limit and channel",()=>{
  for(let d=-100;d<=300;d+=2){
    for(const x of [-68,68]){
      assert.deepEqual(promontory(x,-2,d),[x,-2,-d]);
      const p=promontory(x,48,d);
      assert.ok(p[0]*Math.sign(x)>=43&&p[1]>0&&p.every(Number.isFinite));
      if(d>=275)assert.deepEqual(p,[x,48,-d]);
    }
  }
  assert.notEqual(promontory(-77,60,166)[1],promontory(77,60,166)[1]);
});

import {inletBanks} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
test("headlands share edge samples and never bend the submerged part",()=>{
  class Attribute{
    constructor(array){this.xyz=array;this.count=array.length/3}
    getX(i){return this.xyz[i*3]}
    getY(i){return this.xyz[i*3+1]}
    getZ(i){return this.xyz[i*3+2]}
  }
  class Geometry{
    setAttribute(k,v){this.attributes={[k]:v}}
    setIndex(v){this.index={array:v}}
    computeBoundingSphere(){}
    computeVertexNormals(){}
  }
  const source=new Geometry();
  source.setAttribute("position",new Attribute([-71,-7,-70,-72,-7,-90,-86,19,-70,-89,21,-90]));
  source.setIndex([0,1,2,1,3,2]);
  const result=inletBanks({BufferAttribute:Attribute,BufferGeometry:Geometry},source);
  const a=result.attributes.position;
  assert.equal(a.count,9);assert.equal(result.index.array.length,24);
  assert.equal(a.getY(0),-7);assert.equal(a.getY(1),-7);
  assert.equal(a.getY(5),6);assert.equal(a.getY(6),6);
  assert.equal(a.getX(5),-79);assert.equal(a.getZ(5),-80);
  assert.equal(source.attributes.position.getY(3),21);
});

test("a centimetre host aligns the bedding coordinates and preserves independent fallback",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"aligned"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])),{width:3.8,unitsPerMetre:100});
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh,null);
  f.update(true,true,true,true,true,true,{fabric:true});
  assert.equal(sh.uniforms.worldMetre.value,.01);
  assert.ok(Math.abs(sh.uniforms.stoneSpan.value/sh.uniforms.worldMetre.value-1/3.8)<1e-8);
  assert.equal(sh.uniforms.fabric.value,true);
  f.update(true);
  assert.equal(sh.uniforms.fabric.value,false);
  f.dispose();
});

test("high snow follows runoff and can be removed independently of surface scale",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"snow"};
  const f=outcrop(null,m,Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}])));
  const sh={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(sh,null);
  f.update(true,true,true,true,true,false,{fabric:true,chutes:true,runoff:true});
  assert.equal(sh.uniforms.chutes.value,true);
  assert.equal(sh.uniforms.runoff.value,true);
  f.update(true,true,true,true,true,false,{fabric:true,runoff:true});
  assert.equal(sh.uniforms.chutes.value,false);
  assert.equal(sh.uniforms.fabric.value,true);
  assert.equal(sh.uniforms.runoff.value,true);
  f.dispose();
});

import {tideSites} from "../skills/folkex-blender-studio/scripts/lithology.mjs";
test("the tide samples the real water intersection and respects the fairway",()=>{
  function triangle(x,low){
    const position={getX:i=>i===0?x-2:x+2,getY:i=>i===0?low:2,getZ:i=>[-120,-95,-145][i]};
    return {attributes:{position},index:{array:[0,1,2]}};
  }
  for(const side of [-1,1]){
    const s=tideSites(triangle(side*56,-2));
    assert.ok(s.length>0);
    assert.ok(s.every(p=>p.x===side*56&&p.height>0&&Math.abs(p.x)-1.65*p.width>=43));
    assert.deepEqual(tideSites(triangle(side*56,2)),[]);
    assert.deepEqual(tideSites(triangle(side*38,-2)),[]);
  }
});

import {rutFraction} from "../skills/folkex-blender-studio/scripts/winter.mjs";
test("pressure polishes the strip and the lip and frost close it without leaking past the ice",()=>{
  const sample=(p,l,c)=>rutFraction(.86,.6,.55,p,l,c);
  assert.ok(sample(.92,0,.24)>sample(.05,0,.24));
  assert.ok(sample(.85,.82,.24)<sample(.85,0,.24));
  assert.ok(sample(.85,0,.94)<sample(.85,0,.24));
  assert.equal(rutFraction(0,0,1,1,0,0),0);
  assert.throws(()=>rutFraction(1,.1,2,.5,0,0));
});

import {throwSnow as castFlake} from "../skills/folkex-blender-studio/scripts/impressions.mjs";
test("wheel-local powder and clumps settle at ground level and respond to slip and braking",()=>{
  for(const x of [-.82,.82])for(const b of [.36,.85]){
    const at=(age,speed,slip)=>{
      const p=[];
      castFlake(p,0,{x,z:1.23},age,b,.55,speed,slip,.49,-.3,true);
      return p;
    };
    assert.ok(Math.abs(at(0,22,.2)[0]-x)<.1);
    assert.ok(at(.5,22,.58)[1]>at(.5,22,.04)[1]);
    assert.ok(at(.5,22,.24)[2]>at(.5,11,.24)[2]);
    assert.ok(at(1,22,.32)[1]<1e-7);
  }
});

import {rockUnit} from "../skills/folkex-blender-studio/scripts/highlands.mjs";
test("Continuous bedding has the same slope as the local joint field",()=>{
  for(const side of [-1,1])for(let d=0;d<2800;d+=17){
    const height=z=>-26.25*Math.cos(.004*z+side)+.064*side*z;
    assert.ok(Math.abs((height(d+.01)-height(d-.01))/.02-rockUnit(d,side).tilt)<1e-7);
  }
});

test("Inclined sea benches end under water and keep the fairway open",async()=>{
  const three=await import("three"),lib=await import("../skills/folkex-blender-studio/scripts/lithology.mjs");
  for(const side of [-1,1]){
    const position={getX:i=>side*67+(i?2:-2),getY:i=>i?2:-2,getZ:i=>[-120,-95,-145][i]};
    const bank={attributes:{position},index:{array:[0,1,2]}};
    const g=lib.waveCuts(three,bank,true),p=g.attributes.position;
    assert.ok(p.count>=19*12);
    for(let i=0;i<p.count;i++){
      assert.ok(side*p.getX(i)>43&&Number.isFinite(p.getY(i)+p.getZ(i)));
      if(i%12===0||i%12===11)assert.ok(p.getY(i)<0);
    }
    g.dispose();
  }
});

test("formation scale is reusable in hosts without injected constructors",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"metric"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps);
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const value=shader.uniforms.surfaceScale.value;
  assert.deepEqual(value,[1,1,1]);
  const surfaceProfile={formationMetres:40,seamMetres:5.8,detailPixels:1.4};
  rock.update(true,true,true,true,true,true,{surfaceProfile});
  assert.equal(shader.uniforms.surfaceScale.value,value);
  assert.deepEqual(value,[.75,.5,1.4]);
  rock.update(true);
  assert.deepEqual(value,[1,1,1]);
  rock.dispose();
});

test("fracture patina reuses the active scans and resets independently",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"patina"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps,{climate:"coast"});
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const flag=shader.uniforms.rind;
  assert.equal(flag.value,false);
  rock.update(true,true,true,true,true,true,{rind:true});
  assert.equal(flag.value,true);
  assert.equal(shader.uniforms.rf_surface.value,maps.surface);
  assert.match(shader.fragmentShader,/chipSlope/);
  rock.update(true);assert.equal(flag.value,false);
  rock.dispose();
});

test("faultFaces is reversible and keeps the scan binding",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"patina"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps,{climate:"coast"});
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const flag=shader.uniforms.faultFaces;
  assert.equal(flag.value,false);
  rock.update(true,true,true,true,true,true,{faultFaces:true});
  assert.equal(flag.value,true);
  assert.equal(shader.uniforms.rf_surface.value,maps.surface);
  assert.match(shader.fragmentShader,/stopBand/);
  assert.match(shader.fragmentShader,/exposedBed/);
  rock.update(true);assert.equal(flag.value,false);
  rock.dispose();
});

test("wet stone controls the film independently of the stone scan",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"patina"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps,{climate:"coast"});
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const flag=shader.uniforms.splashBand;
  assert.equal(flag.value,false);
  rock.update(true,true,true,true,true,true,{splashBand:true});
  assert.equal(flag.value,true);
  assert.equal(shader.uniforms.rf_surface.value,maps.surface);
  assert.match(shader.fragmentShader,/swash/);
  rock.update(true);assert.equal(flag.value,false);
  rock.dispose();
});

test("mineral strike reuses triplanar maps across a wet joint",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"patina"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps,{climate:"coast"});
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const flag=shader.uniforms.mineralStrike;
  assert.equal(flag.value,false);
  rock.update(true,true,true,true,true,true,{mineralStrike:true});
  assert.equal(flag.value,true);
  assert.equal(shader.uniforms.rf_surface.value,maps.surface);
  assert.match(shader.fragmentShader,/veinPhase/);
  assert.match(shader.fragmentShader,/exposedBed/);
  rock.update(true);assert.equal(flag.value,false);
  rock.dispose();
});

test("joint grain shares its offset across packed surface maps",()=>{
  const m={onBeforeCompile(){},customProgramCacheKey:()=>"patina"};
  const maps=Object.fromEntries(Object.keys(face).map(k=>[k,{isTexture:true}]));
  const rock=outcrop(null,m,maps,{climate:"coast"});
  const shader={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <lights_physical_fragment>"};
  m.onBeforeCompile(shader,null);
  const flag=shader.uniforms.jointGrain;
  assert.equal(flag.value,false);
  rock.update(true,true,true,true,true,true,{jointGrain:true});
  assert.equal(flag.value,true);
  assert.equal(shader.uniforms.rf_surface.value,maps.surface);
  assert.match(shader.fragmentShader,/bedSlip/);
  assert.match(shader.fragmentShader,/exposedBed/);
  rock.update(true);assert.equal(flag.value,false);
  rock.dispose();
});
