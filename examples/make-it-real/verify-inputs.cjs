// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Compare two extracted offline galleries with an independent live input tape.
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {resolve}=require("node:path");
const {pathToFileURL}=require("node:url");

async function exercise(folder,route){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1440,height:960}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text())});
    page.setDefaultTimeout(120000);
    await page.goto(pathToFileURL(resolve(folder,route,"index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    const trace=await page.evaluate(async()=>{
      const d=window.demo,g=d.game,el=id=>document.getElementById(id);
      await g.ready;
      el("drive").click();el("play").click();
      const states=[],views=[],tiers=["low","medium","high","ultra","auto"];
      // A single browser task prevents wall-clock frames from adding steps.
      for(let i=0;i<1200;i++){
        const keys=new Set();
        if(i<230||i>=600)keys.add("ArrowUp");
        if(i>=300&&i<480)keys.add("ArrowDown");
        if(i>=140&&i<200)keys.add("ArrowRight");
        if(i>=600&&i<706)keys.add("ArrowLeft");
        g.step(1/60,keys);
        const p={...g.player()};
        states.push(p);
        if((i+1)%30)continue;
        el("tier").value=tiers[views.length%tiers.length];
        d.seek(false,p.t);
        const before=d.state();
        if(before.hud!==g.hud(p)||before.t!==p.t)throw Error("HUD or live clock changed");
        d.seek(true,p.t);
        if(JSON.stringify(d.state())!==JSON.stringify(before))throw Error("Original changed live state");
        d.seek(false,p.t);
        if(JSON.stringify(d.state())!==JSON.stringify(before))throw Error("Upgrade changed live state");
        views.push(before);
      }
      g.step(1/60,new Set(["ArrowUp"]));
      const final={...g.player()};
      if(final.t!==20||!final.contacts)throw Error("Expected a route boundary event and time cap");
      g.reset();
      return {states,views,final,reset:{...g.player()}};
    });
    assert.deepEqual(errors,[]);
    return trace;
  }finally{await browser.close()}
}
async function main(){
  const [baseline,candidate]=process.argv.slice(2);
  assert.ok(baseline&&candidate&&resolve(baseline)!==resolve(candidate),"Pass two different extracted directories");
  for(const route of ["chase","coast","rally"]){
    const a=await exercise(baseline,route),b=await exercise(candidate,route);
    assert.deepEqual(b,a);
    assert.equal(b.reset.contacts,0);assert.equal(b.reset.t,0);
    console.log(route,b.states.length,"steps",b.views.length,"views",b.final.contacts,"contacts",b.final.t,"seconds");
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
