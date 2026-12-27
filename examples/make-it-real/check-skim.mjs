// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import {writeFileSync,readFileSync} from "node:fs";
import {skimPosition,skimCamera} from "./skim.mjs";
import {baseHeight} from "./inlet.mjs";
import {cameraRipple,shutterTimes} from "../../skills/folkex-blender-studio/scripts/flight-effects.mjs";
import {bands} from "../../skills/folkex-blender-studio/scripts/physical.mjs";
const m=JSON.parse(readFileSync(process.argv[2],"utf8")), rows=[];
const pts=m.parts.flatMap(p=>{
  const a=[];for(let i=0;i<p.xyz.length;i+=3)a.push(new T.Vector3().fromArray(p.xyz,i));
  return a;
});
const jet=new T.Object3D(),cam=new T.PerspectiveCamera(44,16/9,.5,15400);
let seabed=-Infinity,wing=1e6,centre=1e6,peak=0,shore=1e6;
const crest=bands.reduce((s,b)=>s+.94*b[3],0);
for(let i=0;i<480;i++){
  for(const t of shutterTimes(i/24,{angle:195,samples:5})){
    const here=skimPosition(T,t),head=skimPosition(T,t+.01).sub(here).normalize();
    const bank=.397*Math.sin(.68*t+.23);
    jet.position.copy(here);
    jet.rotation.set(.03,-Math.atan2(head.x,-head.z),bank,"YXZ");
    jet.updateMatrixWorld(true);
    const e=jet.matrixWorld.elements;
    for(const p of pts)wing=Math.min(wing,p.x*e[1]+p.y*e[5]+p.z*e[9]+e[13]);
    centre=Math.min(centre,here.y);peak=Math.max(peak,here.y);
    for(let a=-12;a<=12;a+=3)for(let b=-12;b<=12;b+=3)
      seabed=Math.max(seabed,baseHeight(here.x+a,here.z+b));
    if(t===i/24){
      for(let d=-215;d<=215;d++)if(baseHeight(here.x+d,here.z)>-1)shore=Math.min(shore,Math.abs(d));
      skimCamera(T,cam,here,head,bank,t);
      cam.updateMatrixWorld();const bare=cam.matrixWorld.toArray();
      const [rx,ry,rz]=cameraRipple(t,Math.abs(bank)/.397,1);
      cam.rotateX(rx);cam.rotateY(ry);cam.rotateZ(rz);cam.updateMatrixWorld();
      rows.push([jet.matrixWorld.toArray(),bare,cam.matrixWorld.toArray()]);
    }
  }
}
const result={rows:rows.length,vertices:pts.length,seabed,shore,wing,centre,peak,crest,margin:wing-crest};
console.log(result);
if(rows.length!==480||seabed>=-1||wing-crest<.6)throw Error("Check the flight envelope");
writeFileSync(process.argv[3],JSON.stringify(rows),{flag:"wx"});
