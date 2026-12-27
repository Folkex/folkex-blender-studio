// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
const {chromium}=require("playwright"),{pathToFileURL}=require("node:url"), fs=require("node:fs"),path=require("node:path")
;(async()=>{
let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--no-first-run','--enable-unsafe-swiftshader']})
try{
let page=await browser.newPage({viewport:{width:1280,height:850},offline:true})
page.on("pageerror",e=>console.error(e.message))
page.on("console",m=>{if(m.type()==='error')console.error(m.text().slice(0,1400))})

const folder="build/Cinema/SkyMaps";
fs.mkdirSync(folder);
let errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.goto(pathToFileURL(path.resolve("build/Cinema/Atmosphere/index.html")).href);
for(let i=0;i<=20;i++){
 const bytes=Buffer.from(await page.evaluate(t=>window.environmentAt(t),i),'base64');
 if(errors.length||bytes.length!==2048*1024*4)throw Error(errors[0]??"Sky packet");
 let brightest=0,covered=0;
 for(let j=3;j<bytes.length;j+=4){
   if(bytes[j])covered++;
   brightest=Math.max(brightest,bytes[j]);
 }
 if(brightest<130||covered<2048*1024*.5)throw Error("Empty or unlit environment");
 const file=folder+'/Sky-'+String(i+1).padStart(3,'0')+'.hdr';
 const packed=Buffer.alloc(2048*1024*4);
 for(let row=0;row<1024;row++)bytes.copy(packed,(1023-row)*8192,row*8192,(row+1)*8192);
 fs.writeFileSync(file,Buffer.concat([Buffer.from('#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 1024 +X 2048\n'),packed]),{flag:'wx'});
 if(i%5===0) console.log(i);
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
