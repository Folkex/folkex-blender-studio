// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Measure a fresh Auto launch. No recording or scene readback during play.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
const fs=require("node:fs");
function cpu(){
  let idle=0,total=0;
  for(const {times:t} of require("node:os").cpus()){
    total+=t.user+t.sys+t.idle+t.irq+t.nice;idle+=t.idle;
  }
  return [idle,total];
}
async function main(){
  // A hardware request is a hint. Require the actual WebGL renderer
  // to match before accepting measurements on a specified adapter.
  const adapter=process.env.MIR_GPU_LUID,expected=process.env.MIR_EXPECT_RENDERER;
  const args=[];
  if(adapter){
    assert.match(adapter,/^-?[0-9]+,[0-9]+$/);
    assert.ok(expected,"Name the expected GPU when selecting a Windows adapter");
    args.push("--use-adapter-luid="+adapter);
  }
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome",args});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1440,height:970}});
    const errors=[],runs=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(resolve(process.argv[2],"index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    await page.evaluate(async()=>{await window.demo.game.ready});
    const actual=await page.evaluate(()=>{
      const gl=document.querySelector("#stage canvas")?.getContext("webgl2");
      const ext=gl?.getExtension("WEBGL_debug_renderer_info");
      return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):"unknown";
    });
    console.error("WebGL renderer",actual);
    if(expected)assert.ok(actual.toLowerCase().includes(expected.toLowerCase()),"Unexpected WebGL renderer");
    const active=!process.argv.includes("--legacy");
    const report=await page.evaluate(async active=>{
      const d=window.demo,select=document.getElementById("tier"),play=document.getElementById("play");
      const box=document.querySelector('#layers input[name="fastStart"]');
      if(!box)throw Error("Missing fastStart control");
      if(box.checked!==active)box.click();
      select.value="auto";select.dispatchEvent(new Event("change"));d.seek(false,6);
      const state=JSON.stringify(d.state()),tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const read=()=>document.getElementById("mode").textContent.split(" · ").at(-1);
      const changes=[[0,read()]],ms=[];
      const start=await tick();let last=start;play.click();
      while(last-start<20000){
        const now=await tick(),level=read();
        if(document.hidden)throw Error("Launch trial lost focus");
        if(level!==changes.at(-1)[1])changes.push([Math.round(now-start),level]);
        ms.push(now-last);last=now;
      }
      play.click();d.seek(false,6);
      if(JSON.stringify(d.state())!==state)throw Error("Pose changed during launch check");
      const p95=rows=>rows.slice().sort((a,b)=>a-b)[Math.ceil(.95*rows.length)-1];
      return {active,changes,intervals:ms.length,first:ms.slice(0,12),p95:p95(ms),
        early:p95(ms.slice(0,12)),late:p95(ms.slice(-Math.ceil(ms.length*.25)))};
    },active);
    assert.equal(report.first.length,12);
    assert.ok(report.changes.every(([,tier])=>["high","medium","low"].includes(tier)));
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({...report,actual}));
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
