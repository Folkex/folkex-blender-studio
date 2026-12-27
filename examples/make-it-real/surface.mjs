// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Sample the same registered scene height function as the renderer, including the original inlet.
import * as T from "three";
import {readFileSync,writeFileSync} from "node:fs";
import {baseHeight} from "./inlet.mjs";
import {valley} from "../../skills/folkex-blender-studio/scripts/valley.mjs";
const folder=process.argv[2],packet={};
for(const key of ["surface","mist","high","relief"]){
  packet[key]=readFileSync(folder+"/"+key+(key==="relief"?".u8":".rgba")).toString("base64");
}
const world=valley(T,packet),n=512,h=new Float32Array(n*n);
for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=-2560+10*i+5,z=-3800+10*j+5;
  h[j*n+i]=Math.max(0,world.terrain(x,z,baseHeight(x,z)));
}
writeFileSync(process.argv[3],new Uint8Array(h.buffer),{flag:"wx"});
