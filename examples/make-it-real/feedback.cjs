// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Create an offline report for the two model runs. No scene files are embedded.
const fs=require("node:fs"), path=require("node:path");
const [off,on,dest]=process.argv.slice(2);
const outputs=[off,on].map((folder,i)=>{
  const run=JSON.parse(fs.readFileSync(path.join(folder,"exchange.json"),"utf8"));
  if(run.feedback!==Boolean(i)||!run.forced||run.frames!==480||run.substeps!==4||
     run.values.length!==480||!run.values.every((row,k)=>row.length===6&&row[0]===k&&row.every(Number.isFinite)))
    throw Error("Supply the complete open-loop run first and the coupled run second");
  return run;
});
if(outputs[0].parcels!==outputs[1].parcels)throw Error("Use matching particle counts");
const series=outputs.map(run=>run.values.map(([,count,height,air,spray])=>[-air,height*1000,spray,count]));
const doc=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Air and water · North Passage</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0b1621;color:#e8f0f2;font:15px/1.52 system-ui,sans-serif}
main{width:min(1020px,94%);margin:4vh auto}header,.line,.legend,.control{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{border-bottom:1px solid #315065;padding-bottom:12px}header strong{font-size:12px;letter-spacing:.22em;color:#89e2d3}small,p{color:#a7bbcb}p{max-width:82ch;margin:6px 0 24px}
h1{font-size:clamp(26px,4vw,43px);line-height:1.14;margin:24px 0 8px;font-weight:550;letter-spacing:-.032em}
h2{font-weight:550;font-size:clamp(19px,2.5vw,25px);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}
button{border:1px solid #345268;background:transparent;color:#dfebf3;cursor:pointer;border-radius:7px;padding:9px 13px;font:inherit}
button[aria-pressed=true],button:hover{background:#d6edf4;color:#0b1621}article{margin:15px 0;background:#101f2e;border:1px solid #263e50;padding:clamp(10px,2.1vw,22px);border-radius:14px}
.legend{justify-content:flex-start;font-variant-numeric:tabular-nums;margin:8px 0 4px}
.legend span:first-child{color:#ffc083}.legend span:last-child{color:#7fe7dc}
canvas{width:100%;height:clamp(205px,33vh,365px);display:block;touch-action:none;cursor:crosshair}
input{accent-color:#7fe7dc;flex:1;min-width:90px}
output,b{font-variant-numeric:tabular-nums}
table{border-collapse:collapse;width:100%;font-size:14px;text-align:right;font-variant-numeric:tabular-nums}
th,td{padding:9px;border-bottom:1px solid #263e50}th{text-align:left;font-weight:450}thead th{color:#acc3d5}thead th+th{text-align:right}
@media(max-width:600px){table,small{font-size:12px}th,td{padding:8px 3px}nav button{padding:7px 10px}main{margin:18px auto}p{font-size:14px}}
</style></head>
<body><main><header><strong>FOLKEX STUDIO</strong><small>NORTH PASSAGE &nbsp; / &nbsp; 20 s &nbsp; / &nbsp; 24 fps</small></header>
<h1>What changes when water pushes back?</h1>
<p>Both runs use the same incoming wind and aircraft path. The orange run withholds the return impulses on air. The teal run lets water contact and droplet drag change the local air velocity.</p>
<nav aria-label="Measured quantity"></nav>
<article><div class="line"><h2 id="quantity"></h2><output id="time"></output></div>
<div class="legend"><span>● &nbsp;Reaction off &nbsp;<b id="off"></b></span><span>● &nbsp;Reaction on &nbsp;<b id="on"></b></span></div>
<canvas aria-label="Response over time. Use the time control for exact readings."></canvas>
<div class="control"><button id="play">Play</button><input type="range" min="0" max="479" step="1" value="131" aria-label="Choose frame"><button id="match">Frame 132</button></div></article>
<h2>Mean across 480 frames</h2>
<table><thead><tr><th>Measure</th><th>Off</th><th>On</th><th>Change</th></tr></thead><tbody></tbody></table>
<p>Values come from a local model. Peak deflection measures the added surface response alongside the existing swell. The previous film includes other scene changes. This test isolates the feedback switch.</p>
</main><script>
const data=${JSON.stringify(series)};
const metrics=[["Air","Peak downward air speed","m/s",2],["Surface","Peak absolute deflection","mm",2],["Spray","Mean visible spray height","m",3],["Particles","Active spray slots","",0]];
const get=s=>document.querySelector(s),clock=get("input"),cv=get("canvas"),ctx=cv.getContext("2d");
let metric=0,playing=false,start;
const fmt=(m,v)=>v.toFixed(metrics[m][3])+" "+metrics[m][2];
const colors=["#ffc083","#7fe7dc"];
function draw(){
 const i=+clock.value,m=metric,W=cv.clientWidth,H=cv.clientHeight,d=Math.min(2,devicePixelRatio);
 cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.scale(d,d);
 get("#time").textContent=(i/24).toFixed(2)+" s   /   Frame "+(i+1);
 get("#off").textContent=fmt(m,data[0][i][m]);get("#on").textContent=fmt(m,data[1][i][m]);
 get("#quantity").textContent=metrics[m][1];
 const top=Math.max(...data.flatMap(r=>r.map(f=>f[m])))*1.08;
 const x=n=>48+(W-65)*n/479,y=v=>H-32-(H-52)*v/top;
 ctx.font="12px system-ui";ctx.lineWidth=1;ctx.strokeStyle="#2a4055";ctx.fillStyle="#adbfcd";
 for(let j=0;j<=4;j++){
  const v=j*top/4;ctx.beginPath();ctx.moveTo(48,y(v));ctx.lineTo(W-17,y(v));ctx.stroke();
  ctx.textAlign="right";ctx.fillText(v.toFixed(m===2?2:m===3?0:1),41,y(v)+4);
  ctx.textAlign="center";ctx.fillText(5*j+"s",x(j*479/4),H-10);
 }
 ctx.strokeStyle="#708599";ctx.beginPath();ctx.moveTo(x(i),10);ctx.lineTo(x(i),H-32);ctx.stroke();
 data.forEach((r,k)=>{ctx.strokeStyle=colors[k];ctx.lineWidth=1.7;ctx.beginPath();
   r.forEach((f,j)=>ctx.lineTo(x(j),y(f[m])));ctx.stroke();
   ctx.fillStyle=colors[k];ctx.beginPath();ctx.arc(x(i),y(r[i][m]),4,0,2*Math.PI);ctx.fill();
 });
}
function choose(m){metric=m;document.querySelectorAll("nav button").forEach((b,k)=>b.setAttribute("aria-pressed",String(k===m)));draw()}
metrics.forEach(([key,label],m)=>{
 const b=document.createElement("button");b.textContent=key;b.onclick=()=>choose(m);get("nav").append(b);
 const tr=document.createElement("tr");get("tbody").append(tr);
 const [a,z]=data.map(r=>r.reduce((s,f)=>s+f[m],0)/r.length);
 [label,fmt(m,a),fmt(m,z),((z-a)/a*100).toFixed(1)+"%"].forEach((t,i)=>{
  const cell=document.createElement(i?"td":"th");cell.textContent=t;tr.append(cell);
 });
});
function pause(){playing=false;get("#play").textContent="Play"}
function step(t){if(!playing)return;clock.value=Math.min(479,Math.floor((t-start)*.024));draw();if(+clock.value===479)pause();else requestAnimationFrame(step)}
get("#play").onclick=()=>{if(playing){pause();return}if(+clock.value===479)clock.value=0;playing=true;start=performance.now()-clock.value/.024;get("#play").textContent="Pause";requestAnimationFrame(step)};
clock.oninput=()=>{pause();draw()};get("#match").onclick=()=>{pause();clock.value=131;draw()};
function point(e){pause();clock.value=Math.round((e.clientX-cv.getBoundingClientRect().left-48)/(cv.clientWidth-65)*479);draw()}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);point(e)};cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))point(e)};
window.onresize=draw;choose(0);
</script></body></html>`;
fs.writeFileSync(dest,doc,{flag:"wx"});
