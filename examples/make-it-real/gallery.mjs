// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {releases} from "./release-ledger.mjs";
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
let url=null;
function show(i){
  tabs.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  const revision=i>=studies.length;
  const s=revision?releases[i-studies.length]:studies[i],[a,b]=s.runs;
  $("stage").classList.toggle("revision",revision);
  $("release").value=revision?s.id:"";
  $("film").hidden=!revision;
  if(revision)$("film").href="https://github.com/Folkex/folkex-blender-studio/raw/refs/heads/main/docs/video/mir-"+s.id+".mp4";
  const source="preview/mir-"+s.id+".webp";
  $("original").src=$("enhanced").src=source;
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
