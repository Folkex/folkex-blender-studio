// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Reuse the valley renderer to add the advected mist and the local slope response to Cycles plates.
const {chromium}=require("playwright"),{pathToFileURL}=require("node:url");
const fs=require("node:fs"),path=require("node:path");
const {setTimeout:sleep}=require("node:timers/promises");
const breakers=process.argv.includes("--breakers");
const surge=process.argv.includes("--surge");
const prism=process.argv.includes("--prism");
const littoral=prism||process.argv.includes("--littoral");
const capillary=littoral||process.argv.includes("--capillary");
const spindrift=capillary||process.argv.includes("--spindrift");
const coupled=spindrift||surge||breakers||process.argv.includes("--estuary");
const base=prism?"build/Prism":littoral?"build/Littoral":capillary?"build/Capillary":spindrift?"build/Spindrift":surge?"build/Surge":breakers?"build/Breakers":coupled?"build/Estuary":"build/Cinema",output=base+"/Clouds";
const fields=capillary?"build/Spindrift/Coupled":coupled?base+"/Coupled":"build/low-fields";
const poses=JSON.parse(fs.readFileSync("build/low-path.json","utf8"));
const frame=(i,n)=>String(i).padStart(n,'0');
const reuseTail=prism&&process.argv.includes("--reuse-littoral-tail");
const plate=i=>(reuseTail&&i>=36?"build/Littoral":base)+"/Frames/clean-"+frame(i+1,4)+".png";
async function run(){
  if(poses.length!==480)throw Error("Expected the 480-frame low pass");
  fs.mkdirSync(output);
  const browser=await chromium.launch({channel:'chrome',headless:true,
    args:['--disable-background-networking','--no-first-run','--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:1280,height:850},offline:true});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    await page.goto(pathToFileURL(path.resolve("build/Cinema/Atmosphere/index.html")).href);
    for(let i=0;i<poses.length;i++){
      const limit=Date.now()+180000;
      let bytes;
      while(Date.now()<=limit){
        if(fs.existsSync(plate(i))){
          bytes=fs.readFileSync(plate(i));
          if(bytes.subarray(-8).toString("hex")==="49454e44ae426082")break;
        }
        await sleep(550);
      }
      if(!bytes||bytes.subarray(-8).toString("hex")!=="49454e44ae426082")throw Error("Check Cycles frame "+(i+1));
      const wave=fs.readFileSync(fields+"/waves/wave-"+frame(i,3)+".rgba");
      const [png,state]=await page.evaluate(args=>window.fjordPlate(args),{
        t:i/24,image:bytes.toString("base64"),slope:wave.toString("base64"),pose:poses[i]});
      if(errors.length)throw Error(errors.join("\n"));
      for(const [m,j] of [[state.ship,0],[state.camera,2]]){
        if(m.some((x,k)=>Math.abs(x-poses[i][j][k])>1e-6))throw Error("Pose drift at "+i);
      }
      fs.writeFileSync(output+"/clean-"+frame(i,3)+".png",Buffer.from(png,"base64"),{flag:'wx'});
      if(i%24===0)console.log("Verified plate",i);
    }
    fs.writeFileSync(output+"/verified.json",JSON.stringify(poses),{flag:'wx'});
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
