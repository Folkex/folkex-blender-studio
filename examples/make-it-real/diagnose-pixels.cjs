// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Diagnose repeated frames without relaxing the exact comparisons in verify-scenes.cjs.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");

async function main(){
  const [folder,route="chase"]=process.argv.slice(2);
  if(!folder||!["chase","rally","coast"].includes(route))
    throw Error("Pass the extracted gallery directory and a route (chase, rally or coast)");
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:960},offline:true});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(resolve(folder,route,"index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    const ice=process.argv.includes("--ice");
    if(ice&&route!=="rally")throw Error("Choose rally for the 10.4 s ice check");
    const result=await page.evaluate(async ({staticOnly,ice})=>{
      const d=window.demo,c=document.querySelector("canvas"),gl=c.getContext("webgl2");
      const pick=document.getElementById("tier");
      await d.game.ready;
      function capture(){
        if(gl.isContextLost()||gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)!==null)
          throw Error("Expected an active default framebuffer");
        const a=new Uint8Array(c.width*c.height*4);
        gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,a);
        if(gl.getError()!==gl.NO_ERROR)throw Error("Could not read frame");
        return a;
      }
      if(ice){
        const time=10.4;
        const button=name=>document.querySelector('#layers input[name="'+name+'"]');
        const changed=(a,b)=>{
          let count=0,peak=0,first=-1;
          for(let i=0;i<a.length;i++){
            if(a[i]===b[i])continue;
            if(first<0)first=i;
            peak=Math.max(peak,Math.abs(a[i]-b[i]));count++;
          }
          return {count,peak,first:first<0?null:[(first>>2)%c.width,c.height-1-Math.floor((first>>2)/c.width)]};
        };
        pick.value="high";
        const results=[];
        for(const mask of [null,"spray","reflection","blur","contactWake","shadows",null]){
          if(mask)button(mask).click();
          for(let i=0;i<40;i++)d.seek(false,time);
          const state=JSON.stringify(d.state()),off=button("pressedIce");
          const staticOnly=[],toggle=[];
          for(let k=0;k<12;k++){
            const a=capture();
            d.seek(false,time);
            const b=capture();
            off.click();off.click();
            const c=capture();
            if(!off.checked||JSON.stringify(d.state())!==state)throw Error("Ice return pose changed");
            staticOnly.push(changed(a,b));toggle.push(changed(b,c));
          }
          results.push({mask,staticOnly,toggle});
          if(mask)button(mask).click();
        }
        return {time,results};
      }
      for(const tier of ["low","medium","high","ultra","high"]){
        pick.value=tier;
        d.seek(false,7);
      }
      const ref=capture(),state=JSON.stringify(d.state()),differences=[];
      let checks=0;
      function compare(label){
        checks++;
        if(JSON.stringify(d.state())!==state)throw Error("State changed at "+label);
        const a=capture();
        let count=0,peak=0,first=-1;
        const bounds=[c.width,c.height,0,0];
        for(let i=0;i<a.length;i++)if(a[i]!==ref[i]){
          const x=(i>>2)%c.width,y=c.height-1-Math.floor(i/(4*c.width));
          if(first<0)first=i;
          count++;
          peak=Math.max(peak,Math.abs(a[i]-ref[i]));
          bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
          bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
        }
        if(count)differences.push({label,peak,count,first,channel:"RGBA"[first%4],bounds});
      }
      for(let i=0;i<(staticOnly?64:3);i++){
        d.seek(false,7);
        compare("static "+i);
      }
      if(staticOnly)return {checks,changedFrames:differences.length,differences};
      const layers=document.querySelectorAll("#layers input");
      if(!layers.length)throw Error("No layers to test");
      for(const box of layers){
        box.click();
        box.click();
        if(!box.checked)throw Error("Layer did not return to enabled state");
        compare(box.name);
      }
      for(let i=0;i<3;i++)for(const t of [4.9,13,16.7]){
        d.seek(true,7);
        d.seek(false,t);
        d.seek(false,7);
        compare("return "+i+"/"+t);
      }
      return {checks,changedFrames:differences.length,differences};
    },{staticOnly:process.argv.includes("--static"),ice});
    if(errors.length)throw Error(errors.join(" / "));
    console.log(JSON.stringify({route,...result}));
  }finally{
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
