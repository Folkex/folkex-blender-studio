// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
const path=require("node:path"), fs=require("node:fs"), assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const out=path.resolve(process.argv[2]);
const define={};
if(process.argv.includes("--sky")){
  const file=process.argv[process.argv.indexOf("--sky")+1];
  if(!file?.endsWith(".hdr")||!fs.statSync(file).isFile()||fs.statSync(file).size>16000000)
    throw new Error("Use a local .hdr up to 16 MB");
  define.FOLKEX_SKY=JSON.stringify(fs.readFileSync(file).toString("base64"));
}
const valleyArg=process.argv.indexOf("--valley");
let fieldFolder=null;
if(valleyArg!==-1){
  fieldFolder=path.resolve(process.argv[valleyArg+1]);
  const packet={};
  for(const key of ["relief","surface","mist","high"]){
    const data=fs.readFileSync(path.join(fieldFolder,key+(key==="relief"?".u8":".rgba")));
    if(data.length!==(key==="relief"?1024**2:96*108*4))throw new Error("Check wind textures");
    packet[key]=data.toString("base64");
  }
  define.FOLKEX_VALLEY=JSON.stringify(packet);
}
if(process.argv.includes("--skim")){
  if(!fieldFolder)throw new Error("Low flight requires registered valley fields");
  define.FOLKEX_SKIM="true";
}
const radianceArg=process.argv.indexOf("--radiance");
if(radianceArg!==-1){
  if(!define.FOLKEX_SKIM||define.FOLKEX_SKY)throw new Error("Use the matched low path and baked sun");
  const file=fs.readFileSync(process.argv[radianceArg+1]);
  if(file.length!==512**2*4)throw new Error("Invalid valley irradiance");
  define.FOLKEX_LIGHT=JSON.stringify(file.toString("base64"));
}
const traceArg=process.argv.indexOf("--trace");
if(traceArg!==-1){
  if(!define.FOLKEX_LIGHT||!fieldFolder)throw new Error("Tracing requires matched radiance and valley data");
  const file=fs.readFileSync(process.argv[traceArg+1]);
  if(file.length!==512**2*4)throw new Error("Invalid tracing surface");
  define.FOLKEX_TRACE=JSON.stringify(file.toString("base64"));
}
const sprayArg=process.argv.indexOf("--spray");
if(sprayArg!==-1){
  if(!define.FOLKEX_TRACE)throw new Error("Supply the ray water and low flow fields first");
  const driver=fs.readFileSync(process.argv[sprayArg+1]);
  if(driver.length!==480*8*4)throw new Error("Invalid spray driver");
  define.FOLKEX_SPRAY=JSON.stringify(driver.toString("base64"));
}
const bundle=require("esbuild").buildSync({entryPoints:[path.join(__dirname,"flight.mjs")],
  write:false,bundle:true,define,legalComments:"inline"}).outputFiles[0].text;
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.mkdirSync(out);
const html=path.join(out,"index.html");
fs.writeFileSync(html,`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Folkex · North Passage</title>
<style>
*{box-sizing:border-box}body{margin:0;font:15px system-ui,sans-serif;color:#edf4fe;background:#070f1c}
main{max-width:min(1320px,calc((100svh - 282px)*16/9 + 40px));min-width:min(720px,100%);margin:auto;padding:0 20px}
header,footer,section,fieldset{display:flex;align-items:center;flex-wrap:wrap;gap:14px}header,footer{padding:15px 0}
b{color:#accef6;letter-spacing:.17em;font-size:12px}h1{font-size:21px;font-weight:520;margin:0 auto 0 0}
select,button{font:inherit;padding:8px 14px;border:1px solid #344764;background:#122338;color:inherit;border-radius:7px;cursor:pointer}
button{color:#122338;background:#a8d7ff;font-weight:bold;min-width:84px}button:hover{background:white}
canvas{width:100%!important;height:auto!important;display:block;border-radius:9px}
input{accent-color:#fec083;vertical-align:middle;cursor:pointer}
input[type=range]{flex:1;min-width:95px}output{font-variant-numeric:tabular-nums}
fieldset{border:none;padding:0;margin:0 0 0 auto}fieldset:disabled{opacity:.5}label{cursor:pointer;white-space:nowrap}
small{color:#91a5c2}#motion{margin:0 0 14px;justify-content:center;gap:12px 24px}#windPanel{padding:12px 14px;background:#101f32;border:1px solid #21364d;border-radius:9px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:12px}
#windPanel label{display:grid;grid-template-columns:1fr auto;align-items:center;font-size:13px;gap:4px}
#windPanel output{color:#ffcb8d}#windPanel input{width:100%;grid-column:1/-1;margin:2px 0}section{padding-top:12px;border-top:1px solid #203049}
@media(max-width:780px){main{padding:0 12px}header,footer,section,fieldset{gap:9px}fieldset{margin:auto}select{font-size:14px}h1{font-size:17px}}
</style>
<body><main><header><b>FOLKEX</b><h1>North Passage</h1>
<select aria-label="Version"><option value="before">Original</option><option value="low">Low</option>
<option value="medium">Medium</option><option value="high">High · daylight</option>
<option value="ultra">Ultra</option><option value="studio">Studio · materials</option><option value="flight">Flight · previous</option><option value="airflow" selected>Airflow · weather</option></select></header>
<div id="view"></div><footer>
<button>Play</button><input id="clock" aria-label="Flight time" type="range" min="0" max="20" step=".01" value="2.8">
<output for="clock">2.80 s</output>
<fieldset aria-label="Studio layers"><label><input id="pbr" type="checkbox" checked> Materials</label>
<label><input id="clouds" type="checkbox" checked> Cloud volume</label>
<label><input id="waves" type="checkbox" checked> Waves</label></fieldset></footer>
<fieldset id="motion" aria-label="Flight effects">
<label><input id="blur" type="checkbox" checked> Motion blur</label>
<label><input id="shake" type="checkbox" checked> Camera shake</label>
<label><input id="heat" type="checkbox" checked> Heat shimmer</label>
<label><input id="vapor" type="checkbox" checked> Condensation</label></fieldset>
<fieldset id="windPanel" aria-label="Airflow">
<label>Crosswind <output for="wind">+9 m/s</output><input type="range" id="wind" min="-18" max="18" value="9"></label>
<label>Turbulence <output for="turbulence">100%</output><input type="range" id="turbulence" min="0" max="180" step="5" value="100"></label>
<label>Relative humidity <output for="humidity">96.4%</output><input type="range" id="humidity" min="55" max="100" step=".1" value="96.4"></label>
<label>Exhaust <output for="exhaust">780 °C</output><input type="range" id="exhaust" min="4" max="1200" value="780"></label>
</fieldset>
<section><small>Live 3D · Air at 4 °C · Compare Flight and Airflow at the same time. Try dry air, then reverse the wind. Camera finishing is in the separate film.</small></section>
<section id="bench"><button id="measure">Compare Studio</button><small>5 runs × 20 s after warm-up · keep this tab visible</small>
<output aria-live="polite" id="status"></output><a id="save" style="color:#fec083" hidden download="Flight.json">Save report</a></section></main>
<script>`+bundle.replace(/<\/script/gi,"<\\/script")+ `</script>
<script>
const q=document.querySelector("select"),play=document.querySelector("button"),s=document.querySelector("#clock"),
  o=document.querySelector("output"),layers=document.querySelector("fieldset"),motion=document.querySelector("#motion");
const panel=document.querySelector("#windPanel"),values=Array.from(panel.querySelectorAll("input"));
let start=null,request=0,time=2.8;
function show(t){time=t;s.value=t;o.textContent=t.toFixed(2)+" s";window.draw(t)}
function frame(now){if(start==null)return;show((Math.max(0,now-start)/1000)%20);request=requestAnimationFrame(frame)}
play.onclick=()=>{
  if(start!=null){cancelAnimationFrame(request);start=null;play.textContent="Play"}
  else{start=performance.now()-time*1000;play.textContent="Pause";request=requestAnimationFrame(frame)}
};
q.onchange=layers.onchange=motion.onchange=()=>{
  panel.disabled=q.value!=="airflow";
  motion.disabled=panel.disabled&&q.value!=="flight";
  layers.disabled=motion.disabled&&q.value!=="studio";
  const inputs=[...layers.elements,...motion.elements];
  const options=Object.fromEntries(inputs.map(e=>[e.id,e.checked]));
  for(const e of values)options[e.id]=Number(e.value);
  options.humidity/=100;
  options.turbulence/=100;
  options.samples=3;
  window.shot(q.value,time,options);
  if(start!=null)start=performance.now()-time*1000;
};
panel.oninput=e=>{
  const f=e.target,v=+f.value;
  f.previousElementSibling.textContent=f.id==="wind"?(v>0?"+":"")+v+" m/s":f.id==="exhaust"?v+" °C":v+"%";
  window.weather({wind:+values[0].value,turbulence:+values[1].value/100,humidity:+values[2].value/100,exhaust:+values[3].value},time);
};
s.oninput=()=>{if(start!=null)start=performance.now()-s.value*1000;show(+s.value)};
const measure=document.querySelector("#measure"),statusText=document.querySelector("#status"),save=document.querySelector("#save");
let cancel;
measure.onclick=async()=>{
  if(cancel){cancel.abort();return}
  cancel=new AbortController();
  const playing=start!=null;
  if(playing)play.click();
  const locked=[...document.querySelectorAll("main :is(button,input,select)")].filter(x=>x!==measure&&!x.disabled);
  locked.forEach(x=>x.disabled=true);
  measure.textContent="Cancel";
  if(save.href)URL.revokeObjectURL(save.href);
  save.hidden=true;
  try{
    const report=await window.compareFlight("Local browser",()=>q.onchange(),
      (id,i,n)=>statusText.textContent=(i+1)+" / "+n+" · "+id,cancel.signal);
    statusText.textContent="Median / p95 · "+report.runs.slice(0,2).map(r=>r.id+" "+r.medianMs.toFixed(1)+" / "+r.p95Ms.toFixed(1)+" ms").join(" · ");
    save.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:"application/json"}));
    save.hidden=false;
  } catch(e){statusText.textContent=e.name==="AbortError"?"Cancelled":e.message}
  finally{
    locked.forEach(x=>x.disabled=false);
    measure.textContent="Compare Studio";cancel=null;
    if(playing)play.click();
  }
};
</script></html>`);
async function capture(){
  const browser=await require("playwright").chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
    await page.goto(pathToFileURL(html).href);
    const snap=async(q,t)=>{
      const url=await page.evaluate(([q,t])=>{
        if(q==="clean")window.shot("airflow",t,{heat:false,vapor:false});
        else if(q)window.shot(q,t); else window.draw(t);
        return document.querySelector("canvas").toDataURL();
      },[q,t]);
      if(errors.length)throw new Error(errors.join("\n"));
      return Buffer.from(url.split(",")[1],"base64");
    };
    async function depthPlate(){
      const url=await page.evaluate(()=>{window.distancePlate(); return document.querySelector("canvas").toDataURL();});
      return Buffer.from(url.split(",")[1],"base64");
    }
    const clean=process.argv.includes("--cfd");
    const airflow=clean||process.argv.includes("--airflow"),flight=airflow||process.argv.includes("--flight"),studio=flight||process.argv.includes("--studio");
    const first=await snap("before",2.8);
    fs.writeFileSync(path.join(out,"depth.png"),await depthPlate());
    fs.writeFileSync(path.join(out,"before.png"),first);
    for(const t of [2.8,8,14,19]){
      fs.writeFileSync(path.join(out,"high"+t+".png"),await snap("high",t));
      if(studio) fs.writeFileSync(path.join(out,"studio"+t+".png"),await snap("studio",t));
      if(flight) fs.writeFileSync(path.join(out,"flight"+t+".png"),await snap("flight",t));
      if(airflow) fs.writeFileSync(path.join(out,"airflow"+t+".png"),await snap("airflow",t));
    }
    assert.ok(first.equals(await snap("before",2.8)),"Restoration changed the original frame");
    if(process.argv.includes("--movie")){
      const rows=[];
      const tour=clean||process.argv.includes("--tour");
      const views=clean?["clean"]:airflow?["airflow"]:flight?["flight"]:studio?["studio"]:tour?["high"]:["before","high"];
      for(const q of views) for(let i=0;i<(tour?480:96);i++){
        if(clean&&fieldFolder){
          const wave=fs.readFileSync(path.join(fieldFolder,"waves","wave-"+String(i).padStart(3,"0")+".rgba"));
          await page.evaluate(w=>window.applyWave(w),wave.toString("base64"));
        }
        const data=await snap(i===0?q:null,(tour?0:1)+i/24);
        const suffix="-"+String(i).padStart(3,"0")+".png";
        fs.writeFileSync(path.join(out,q+suffix),data);
        if(clean){
          const state=await page.evaluate(()=>window.flightState());
          rows.push([state.ship,null,state.camera]);
        }
        if(q==="before") fs.writeFileSync(path.join(out,"depth"+suffix),await depthPlate());
      }
      if(clean)fs.writeFileSync(path.join(out,"verified.json"),JSON.stringify(rows));
    }
    assert.deepEqual(errors,[]);
    console.log("Verified restoration and four locations");
  } finally { await browser.close(); }
}
if(process.argv.includes("--capture"))capture().catch(e=>{console.error(e);process.exitCode=1});
