// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Run the same enhanced route at each fixed quality tier, without video encoding.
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
    if(process.argv.includes("--sustained")){
      await page.exposeFunction("machineTimes",cpu);
      const report=await page.evaluate(async()=>{
        const d=window.demo,select=document.getElementById("tier"),play=document.getElementById("play");
        select.value="auto";select.dispatchEvent(new Event("change"));d.seek(false,6);
        const pose=d.state(),initial=d.resources(),windows=[];
        const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
        const first=await tick();play.click();
        let last=first;
        while(last-first<2000)last=await tick();
        // Queue one system counter sample per boundary without waiting
        // for Node in the render loop. Never enumerate individual processes.
        const start=last,readings=[window.machineTimes()];
        for(let i=1;i<=6;i++){
          const levels={},ms=[];
          while(last-start<20000*i){
            if(document.hidden)throw Error("Sustained replay lost focus");
            const now=await tick();
            const tier=document.getElementById("mode").textContent.split(" · ").at(-1);
            levels[tier]=(levels[tier]||0)+1;
            ms.push(now-last);last=now;
          }
          readings.push(window.machineTimes());
          ms.sort((a,b)=>a-b);
          const intervals=ms.length;
          if(!intervals)throw Error("No animation frames in Auto window "+i+". Repeat the complete run.");
          windows.push({end:20*i,intervals,levels,p95Raw:ms[Math.ceil(.95*intervals)-1],p95:+ms[Math.ceil(.95*intervals)-1].toFixed(1),
            missed:ms.filter(v=>v>1000/60).length,...d.resources()});
        }
        play.click();d.seek(true,6);d.seek(false,6);
        if(JSON.stringify(d.state())!==JSON.stringify(pose))throw Error("Sustained replay changed the return pose");
        const times=await Promise.all(readings);
        windows.forEach((r,i)=>{
          const [idle,total]=times[i],[nextIdle,nextTotal]=times[i+1];
          r.systemBusy=+(100*(1-(nextIdle-idle)/(nextTotal-total))).toFixed(1);
        });
        return {initial,windows,recovered:d.resources()};
      });
      assert.deepEqual(errors,[]);
      for(const row of report.windows){
        assert.ok(row.systemBusy>=0&&row.systemBusy<=100);
        assert.ok(row.intervals>0&&Number.isFinite(row.p95)&&row.textures>0&&row.instanceBytes>0);
        assert.ok(Object.keys(row.levels).every(k=>["high","medium","low"].includes(k)));
      }
      fs.writeFileSync(process.argv[3],JSON.stringify(report,null,2)+"\n",{flag:"wx"});
      console.log("Checked 120 seconds of adaptive replay and the return pose");return;
    }
    let baseline;
    // A fresh Auto-only session isolates the governor from a fixed-tier sweep.
    const autoOnly=process.argv.includes("--auto-only");
    for(const level of autoOnly?[]:["high","low","ultra","medium"]){
      const [idle,total]=cpu();
      const row=await page.evaluate(async level=>{
        document.getElementById("tier").value=level;
        window.demo.seek(false,6);
        const state=window.demo.state(),{triangles,calls}=window.demo.stats();
        const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
        let last=await tick();
        const samples=[];
        for(const duration of [2000,20000]){
          const start=last;
          while(last-start<duration){
            if(document.hidden)throw Error("Keep the replay in the foreground");
            window.demo.seek(false,(last-start)/1000);
            const now=await tick();
            if(duration===20000)samples.push(now-last);
            last=now;
          }
        }
        samples.sort((a,b)=>a-b);
        const n=samples.length;
        return {level,triangles,calls,state,intervals:n,median:+((samples[(n-1)>>1]+samples[n>>1])/2).toFixed(1),
          p95:+samples[Math.ceil(n*.95)-1].toFixed(1),missed:samples.filter(ms=>ms>1000/60).length};
      },level);
      const [endIdle,endTotal]=cpu();
      row.busy=+(100*(1-(endIdle-idle)/(endTotal-total))).toFixed(1);
      baseline??=row.state;assert.deepEqual(row.state,baseline);delete row.state;
      assert.deepEqual(errors,[]);console.log(row);runs.push(row);
    }
    if(autoOnly||process.argv.includes("--auto")){
      const auto=await page.evaluate(async()=>{
        const d=window.demo,select=document.getElementById("tier"),button=document.getElementById("play");
        select.value="auto";select.dispatchEvent(new Event("change"));d.seek(false,6);
        const state=d.state(),tick=()=>new Promise(resolve=>requestAnimationFrame(resolve)),levels={};
        let last=await tick();button.click();
        const samples=[];
        for(const duration of [2000,20000]){
          const start=last;
          while(last-start<duration){
            if(document.hidden)throw Error("Auto replay lost focus");
            const now=await tick();
            if(duration===20000){
              const tier=document.getElementById("mode").textContent.split(" · ").at(-1);
              levels[tier]=(levels[tier]||0)+1;
              samples.push(now-last);
            }
            last=now;
          }
        }
        button.click();d.seek(false,6);
        if(JSON.stringify(d.state())!==JSON.stringify(state))throw Error("Auto changed the state");
        samples.sort((a,b)=>a-b);
        const n=samples.length;
        return {level:"auto",levels,intervals:n,median:+samples[n>>1].toFixed(1),
          p95:+samples[Math.ceil(.95*n)-1].toFixed(1),missed:samples.filter(ms=>ms>1000/60).length};
      });
      assert.ok(Object.keys(auto.levels).every(k=>["high","medium","low"].includes(k)));
      assert.deepEqual(errors,[]);console.log(auto);runs.push(auto);
    }
    fs.writeFileSync(process.argv[3],JSON.stringify(runs,null,2)+"\n",{flag:"wx"});
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
