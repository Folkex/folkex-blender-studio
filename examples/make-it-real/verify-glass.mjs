// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Independent planar reference for a moving actor. Supply compare-release's glass.json.
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {resolve,dirname} from "node:path";
import * as T from "three";
import {districtPlan,skyline,wallGrid} from "../../skills/folkex-blender-studio/scripts/harbour.mjs";
import {lane} from "../../skills/folkex-blender-studio/scripts/waterfront.mjs";
const yards=process.argv.includes("--yards");
const samples=JSON.parse(readFileSync(process.argv[2],"utf8"));
const camera=new T.PerspectiveCamera(49,16/9,.8,2900);
const traces=new Map();
for(const {t,camera:m} of samples){
  camera.matrix.fromArray(m).decompose(camera.position,camera.quaternion,camera.scale);
  camera.updateMatrixWorld();
  for(const lot of districtPlan().lots.filter(p=>p.row===0)){
    const side=Math.sign(lot.x);
    const parts=skyline(lot,yards?"yards":"beacon").sections;
    for(const [level,p] of parts.entries()){
      if(p.shape!=="box")continue;
      const wall=p.x-side*p.w/2,cols=wallGrid(p.w,p.l).flank;
      for(let j=0;j<52;j++){
        const water=j>=46,index=j%46,[x,y,z]=lane(t,index,water);
        if(x*side<0)continue;
        const target=new T.Vector3(x,y+(water?.19*Math.sin(2.1*t+index):0),z);
        const virtual=target.clone();virtual.x=2*wall-x;
        const hit=camera.position.clone().lerp(virtual,(wall-camera.position.x)/(virtual.x-camera.position.x));
        if(Math.abs(hit.y-p.y)>=p.h/2||Math.abs(hit.z-p.z)>=p.l/2||hit.distanceTo(target)>156||hit.distanceTo(camera.position)>213)continue;
        const ray=hit.clone().sub(camera.position).normalize().reflect(new T.Vector3(-side,0,0));
        assert.ok(ray.distanceTo(target.clone().sub(hit).normalize())<1e-8);
        const pos=hit.clone().project(camera);
        if(Math.abs(pos.y)>1||Math.abs(pos.z)>1)continue;
        const bay=Math.floor(((hit.z-p.z)/p.l+.5)*cols);
        const id=[lot.zone,side,lot.block,level,water?"launch":"car",index].join("/");
        if(!traces.has(id))traces.set(id,[]);
        traces.get(id).push([t,+z.toFixed(2),+hit.z.toFixed(2),Math.round(640*(pos.x+1)),Math.round(360*(1-pos.y)),bay]);
      }
    }
  }
}
const exits=[...traces].filter(([,rows])=>rows.some(r=>r[3]>=0&&r[3]<1280)&&rows.some(r=>r[3]<0||r[3]>=1280))
  .sort((a,b)=>b[1].length-a[1].length);
const route=yards?exits.find(([,r])=>r[0][3]>=0&&r[0][3]<1280&&r[0][4]>8&&r[0][4]<711):exits.find(([id])=>id==="business/-1/8/1/car/14");
assert.ok(route,"Expected a trace across the left business front");
const {chromium}=createRequire(import.meta.url)("playwright");
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
try{
  const page=await browser.newPage({offline:true});
  await page.goto(pathToFileURL(resolve(dirname(process.argv[2]),"index.html")).href);
  await page.waitForFunction(()=>!!window.demo);
  const rows=await page.evaluate(async path=>{
    const d=window.demo;
    await d.game.ready;
    document.getElementById("tier").value="high";
    const gl=document.querySelector("canvas").getContext("webgl2");
    const results=[];
    for(const [t,z,wall,x,y,bay] of path){
      if(x<0||x>1279)break;
      const left=Math.max(x-8,0),bottom=719-y-8;
      const capture=mode=>{
        d.game.windowView(mode);d.seek(false,t);
        const result=new Uint8Array(17*17*4);
        gl.readPixels(left,bottom,17,17,gl.RGBA,gl.UNSIGNED_BYTE,result);
        return result;
      };
      const a=capture(3),b=capture(0);
      let affected=0,peak=0;
      for(let i=0;i<a.length;i+=4){
        const delta=Math.max(...[0,1,2].map(k=>Math.abs(a[i+k]-b[i+k])));
        if(delta>1)affected++;
        peak=Math.max(peak,delta);
      }
      results.push({t,x,y,bay,affected,peak});
    }
    return results;
  },route[1]);
  console.table(rows);
  console.log("Last visible and first outside",route[1].slice(rows.length-1,rows.length+1));
  assert.ok(rows.some(r=>r.affected>0));
}finally{await browser.close()}
