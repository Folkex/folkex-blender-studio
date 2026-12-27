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
fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><title>Folkex · North Passage</title>'+
  '<style>body{margin:0;background:#0e171f;color:#eff6ff;font:16px system-ui}canvas{width:100%!important;max-width:1280px;height:auto!important;display:block}select,button{font:inherit;margin:12px;padding:6px 12px}input{vertical-align:middle;width:36vw}</style>'+
  '<body><select aria-label="Version"><option>before</option><option>low</option><option>medium</option><option selected>high</option><option>ultra</option></select>'+
  '<button>Play</button><input aria-label="Flight time" type="range" min="0" max="20" step=".01" value="2.8"> <output>2.80 s</output><script>'+bundle.replace(/<\/script/gi,"<\\/script")+'</script>'+
  '<script>const q=document.querySelector("select"),play=document.querySelector("button"),s=document.querySelector("input"),o=document.querySelector("output");let start=null;function show(t){s.value=t;o.textContent=t.toFixed(2)+" s";window.draw(t)}function frame(now){if(start==null)return;show(((now-start)/1000)%20); requestAnimationFrame(frame)}play.onclick=()=>{if(start!=null){start=null;play.textContent="Play"}else{start=performance.now()-s.value*1000;play.textContent="Pause";requestAnimationFrame(frame)}};q.onchange=()=>window.shot(q.value,+s.value);s.oninput=()=>{if(start!=null)start=performance.now()-s.value*1000;show(+s.value)}</script>');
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
    const first=await snap("before",2.8);
    fs.writeFileSync(path.join(out,"depth.png"),await depthPlate());
    fs.writeFileSync(path.join(out,"before.png"),first);
    for(const t of [2.8,8,14,19]){
      fs.writeFileSync(path.join(out,"high"+t+".png"),await snap("high",t));
    }
    assert.ok(first.equals(await snap("before",2.8)),"Restoration changed the original frame");
    if(process.argv.includes("--movie")){
      for(const q of ["before","high"]) for(let i=0;i<96;i++){
        const data=await snap(i===0?q:null,1+i/24);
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
