// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {releases as ledger} from "./release-ledger.mjs";
const releases=ledger.filter(entry=>Number(entry.id)>=171);
import {studies} from "./studies.mjs";
import {compare} from "../../skills/folkex-blender-studio/scripts/comparison.mjs";
const $=id=>document.getElementById(id);
const positions=[100,50,0],buttons=[...document.querySelectorAll("#position button")];
const slider=compare($("stage"),$("divider"),{change:n=>{
  buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(positions[i]===n)));
  $("left").hidden=n<12;$("right").hidden=n>88;
}});
buttons.forEach((b,i)=>b.onclick=()=>slider.set(positions[i]));
const tabs=studies.map((s,i)=>{
  const b=document.createElement("button");
  b.textContent=s.topic;
  b.onclick=()=>show(i);$("tabs").append(b);return b;
});
// Decode one selected pair at a time, directly from an extracted gallery.
// The transport uses RGB byte differences modulo 256. Reconstruct both
// panels at native resolution before any browser scaling or clipping.
const packed=new Set(Object.keys(JSON.parse(document.body.dataset.deltas)));
let selection=0,photo=null;
async function loadPair(id){
  const ticket=++selection;
  const source="preview/mir-"+id;
  let src=source+".webp";
  if(packed.has(id)){
    const script=document.createElement("script");
    const payload=await new Promise((resolve,reject)=>{
      script.onload=()=>resolve(script.dataset.pair);
      script.onerror=()=>reject(Error("Missing pair "+id));
      script.src=source+".js";document.head.append(script);
    }).finally(()=>script.remove());
    if(selection!==ticket)return;
    const image=new Image();
    image.src="data:image/webp;base64,"+payload;
    await image.decode();
    if(selection!==ticket)return;
    const canvas=document.createElement("canvas");
    const w=canvas.width=image.naturalWidth,h=canvas.height=image.naturalHeight;
    if(w!==1920||h!==580)throw Error("Unexpected release panel");
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    ctx.drawImage(image,0,0);
    const pixels=ctx.getImageData(0,0,w,h),bytes=pixels.data;
    for(let y=0;y<h;y++){
      for(let i=4*y*w,end=i+2*w;i<end;i+=4){
        const k=i+2*w;
        for(let c=0;c<3;c++)bytes[k+c]=(bytes[i+c]+bytes[k+c])&255;
      }
    }
    ctx.putImageData(pixels,0,0);
    const png=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
    if(selection!==ticket)return;
    if(!png)throw Error("Could not materialize pair "+id);
    src=URL.createObjectURL(png);
  }
  if(photo)URL.revokeObjectURL(photo);
  photo=packed.has(id)?src:null;
  $("original").src=$("enhanced").src=src;
}
let url=null;
function show(i){
  tabs.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  const revision=i>=studies.length;
  const s=revision?releases[i-studies.length]:studies[i],[a,b]=s.runs;
  $("stage").classList.toggle("revision",revision);
  $("release").value=revision?s.id:"";
  $("film").hidden=!revision;
  if(revision)$("film").href="https://github.com/Folkex/folkex-blender-studio/raw/refs/heads/main/docs/video/mir-"+s.id+".mp4";
  window.pairReady=loadPair(s.id);
  window.pairReady.catch(error=>{$("note").textContent=error.message});
  $("stage").setAttribute("aria-label",s.topic+" at "+s.time+" seconds. "+s.note);
  $("name").textContent=s.name;
  $("subject").textContent=s.topic;
  $("shot").textContent=(revision?s.before+" → "+s.after:"0"+(i+1)+" / 05")+"     ·     "+s.time.toFixed(1)+" s     ·     v"+s.release;
  $("left").textContent=buttons[0].textContent=$("a").textContent=s.before;
  $("right").textContent=buttons[2].textContent=$("b").textContent=s.after;
  $("note").textContent=s.note;$("tip").textContent=s.tip;
  $("open").href=s.demo+"/index.html";
  const metrics=[["Median",r=>r.medianMs.toFixed(1)+" ms"],["95th percentile",r=>r.p95Ms.toFixed(1)+" ms"],
    ["Over 16.67 ms",r=>r.overBudget.toLocaleString("en")],["Intervals",r=>r.frames.toLocaleString("en")]];
  if(s.render){
    metrics.push(["Draw calls",r=>s.render[+(r===b)].draws.toLocaleString("en")],
      ["Triangles",r=>s.render[+(r===b)].triangles.toLocaleString("en")]);
  }
  $("metrics").replaceChildren(...metrics.map(([label,format])=>{
    const row=document.createElement("tr");row.insertCell().textContent=label;
    for(const run of [a,b])row.insertCell().textContent=format(run);
    return row;
  }));
  if(url)URL.revokeObjectURL(url);
  url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));
  $("save").href=url;$("save").download=s.id+"-desktop.json";
  slider.set(50);
}
for(const s of releases.slice().reverse()){
  $("release").append(new Option(s.after+" · "+s.name,s.id));
}
$("release").onchange=()=>{
  const i=releases.findIndex(s=>s.id===$("release").value);
  show(i<0?0:studies.length+i);
};
show(studies.length+releases.length-1);
