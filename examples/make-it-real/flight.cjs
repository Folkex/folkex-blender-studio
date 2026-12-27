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
const bundle=require("esbuild").buildSync({entryPoints:[path.join(__dirname,"flight.mjs")],
  write:false,bundle:true,define,legalComments:"inline"}).outputFiles[0].text;
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.mkdirSync(out);
const html=path.join(out,"index.html");
fs.writeFileSync(html,`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Folkex · North Passage</title>
<style>
*{box-sizing:border-box}body{margin:0;font:15px system-ui,sans-serif;color:#edf4fe;background:#070f1c}
main{max-width:min(1320px,calc((100svh - 205px)*16/9 + 40px));min-width:min(720px,100%);margin:auto;padding:0 20px}
header,footer,section,fieldset{display:flex;align-items:center;flex-wrap:wrap;gap:14px}header,footer{padding:15px 0}
b{color:#accef6;letter-spacing:.17em;font-size:12px}h1{font-size:21px;font-weight:520;margin:0 auto 0 0}
select,button{font:inherit;padding:8px 14px;border:1px solid #344764;background:#122338;color:inherit;border-radius:7px;cursor:pointer}
button{color:#122338;background:#a8d7ff;font-weight:bold;min-width:84px}button:hover{background:white}
canvas{width:100%!important;height:auto!important;display:block;border-radius:9px}
input{accent-color:#fec083;vertical-align:middle;cursor:pointer}
input[type=range]{flex:1;min-width:95px}output{font-variant-numeric:tabular-nums}
fieldset{border:none;padding:0;margin:0 0 0 auto}fieldset:disabled{opacity:.5}label{cursor:pointer;white-space:nowrap}
small{color:#91a5c2}#motion{margin:0 0 14px;justify-content:center;gap:12px 24px}section{padding-top:12px;border-top:1px solid #203049}
@media(max-width:780px){main{padding:0 12px}header,footer,section,fieldset{gap:9px}fieldset{margin:auto}select{font-size:14px}h1{font-size:17px}}
</style>
<body><main><header><b>FOLKEX</b><h1>North Passage</h1>
<select aria-label="Version"><option value="before">Original</option><option value="low">Low</option>
<option value="medium">Medium</option><option value="high">High · daylight</option>
<option value="ultra">Ultra</option><option value="studio">Studio · previous</option><option value="flight" selected>Flight · motion</option></select></header>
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
<section><small>Live 3D · 20 s flight · Switch between Studio and Flight at any time. Camera finishing is in the separate film.</small></section></main>
<script>`+bundle.replace(/<\/script/gi,"<\\/script")+ `</script>
<script>
const q=document.querySelector("select"),play=document.querySelector("button"),s=document.querySelector("#clock"),
  o=document.querySelector("output"),layers=document.querySelector("fieldset"),motion=document.querySelector("#motion");
let start=null,request=0,time=2.8;
function show(t){time=t;s.value=t;o.textContent=t.toFixed(2)+" s";window.draw(t)}
function frame(now){if(start==null)return;show((Math.max(0,now-start)/1000)%20);request=requestAnimationFrame(frame)}
play.onclick=()=>{
  if(start!=null){cancelAnimationFrame(request);start=null;play.textContent="Play"}
  else{start=performance.now()-time*1000;play.textContent="Pause";request=requestAnimationFrame(frame)}
};
q.onchange=layers.onchange=motion.onchange=()=>{
  motion.disabled=q.value!=="flight";
  layers.disabled=motion.disabled&&q.value!=="studio";
  const inputs=[...layers.elements,...motion.elements];
  const options=Object.fromEntries(inputs.map(e=>[e.id,e.checked]));
  options.samples=3;
  window.shot(q.value,time,options);
  if(start!=null)start=performance.now()-time*1000;
};
s.oninput=()=>{if(start!=null)start=performance.now()-s.value*1000;show(+s.value)};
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
        if(q)window.shot(q,t); else window.draw(t);
        return document.querySelector("canvas").toDataURL();
      },[q,t]);
      if(errors.length)throw new Error(errors.join("\n"));
      return Buffer.from(url.split(",")[1],"base64");
    };
    async function depthPlate(){
      const url=await page.evaluate(()=>{window.distancePlate(); return document.querySelector("canvas").toDataURL();});
      return Buffer.from(url.split(",")[1],"base64");
    }
    const flight=process.argv.includes("--flight"),studio=flight||process.argv.includes("--studio");
    const first=await snap("before",2.8);
    fs.writeFileSync(path.join(out,"depth.png"),await depthPlate());
    fs.writeFileSync(path.join(out,"before.png"),first);
    for(const t of [2.8,8,14,19]){
      fs.writeFileSync(path.join(out,"high"+t+".png"),await snap("high",t));
      if(studio) fs.writeFileSync(path.join(out,"studio"+t+".png"),await snap("studio",t));
      if(flight) fs.writeFileSync(path.join(out,"flight"+t+".png"),await snap("flight",t));
    }
    assert.ok(first.equals(await snap("before",2.8)),"Restoration changed the original frame");
    if(process.argv.includes("--movie")){
      const tour=process.argv.includes("--tour");
      const views=flight?["flight"]:studio?["studio"]:tour?["high"]:["before","high"];
      for(const q of views) for(let i=0;i<(tour?480:96);i++){
        const data=await snap(i===0?q:null,(tour?0:1)+i/24);
        const suffix="-"+String(i).padStart(3,"0")+".png";
        fs.writeFileSync(path.join(out,q+suffix),data);
        if(q==="before") fs.writeFileSync(path.join(out,"depth"+suffix),await depthPlate());
      }
    }
    assert.deepEqual(errors,[]);
    console.log("Verified restoration and four locations");
  } finally { await browser.close(); }
}
if(process.argv.includes("--capture"))capture().catch(e=>{console.error(e);process.exitCode=1});
