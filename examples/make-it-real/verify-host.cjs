// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A second local consumer with its own camera, flight path and renderer.
const {chromium}=require("playwright");
const path=require("node:path"),{pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true}),issues=[];
    page.on("pageerror",e=>issues.push(e.message));
    page.on("console",e=>{if(e.type()==="error")issues.push(e.text())});
    await page.goto(pathToFileURL(path.resolve(process.argv[2],"flight/index.html")).href,{timeout:120000});
    await page.waitForFunction(()=>!!window.flightState);
    const bundle=require("esbuild").buildSync({entryPoints:[path.resolve(__dirname,
      "../../skills/folkex-blender-studio/scripts/realtime.mjs")],bundle:true,write:false,globalName:"Runtime",format:"iife"});
    await page.addScriptTag({content:bundle.outputFiles[0].text});
    const result=await page.evaluate(()=>{
      const seen=new Map(),limits={formationMetres:41,seamMetres:4.2,plantCover:.8,facadeMetres:1.6,detailPixels:1.4};
      let draws=0,ended=0;
      const adapter=Runtime.realTime({scene:"coast",features:limits,draw(p,flags,original,tier){
        if(original&&flags.surfaceProfile)throw Error("Original received surface parameters");
        if(!original&&Object.keys(limits).some(k=>limits[k]!==flags.surfaceProfile[k]))throw Error("Lost host setting");
        if(p.t===0)window.shot(original?"before":tier==="ultra"?"studio":tier,p.t,flags);
        else window.draw(p.t);
        const state=window.flightState();
        const value=JSON.stringify([state.ship,state.camera]);
        if(original)seen.set(p.t,value);
        else if(value!==seen.get(p.t))throw Error("Independent host drift at "+p.t);
        draws++;
      }});
      adapter.own({dispose(){ended++}});
      try{
        for(const quality of [null,"low","medium","high","ultra"]){
          for(let k=0;k<60;k++){
            const pose=Object.freeze({t:k*.1});
            adapter.render(pose,{balance:true,siteScale:true,sceneDetail:true,routeFootprint:true,steadyPass:true,fastStart:true},!quality,quality||"high");
          }
        }
      }finally{adapter.dispose();adapter.dispose()}
      return {poses:seen.size,draws,ended};
    });
    assert.deepEqual(issues,[]);
    assert.deepEqual(result,{poses:60,draws:300,ended:1});
    console.log(JSON.stringify(result));
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
