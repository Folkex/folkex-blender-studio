// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Check the extracted demos at each fixed tier and verify strict returns.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
async function main(){
  const options={offline:true,viewport:{width:1440,height:960}};
  const shared=process.argv.includes("--shared");
  const common=shared?await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"}):null;
  const context=common?await common.newContext(options):null;
  try{
  const selected=process.argv.find(s=>s.startsWith("--route="))?.slice(8);
  const routes=["chase","rally","coast"];
  assert.ok(!selected||routes.includes(selected));
  for(const scene of selected?[selected]:routes){
    const browser=common||await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
    try{
      const page=context?await context.newPage():await browser.newPage(options);
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
      page.setDefaultNavigationTimeout(120000);
      await page.goto(pathToFileURL(resolve(process.argv[2],scene,"index.html")).href);
      await page.waitForFunction(()=>!!window.demo);
      await page.evaluate(async()=>{await window.demo.game.ready});
      const report=await page.evaluate(warmup=>{
        const d=window.demo,stage=document.querySelector("canvas"),pick=document.getElementById("tier");
        const state=()=>JSON.stringify(d.state());
        const switches=[...document.querySelectorAll("#layers input")];
        const tiers=[];
        d.seek(false,7);const reference=state();
        for(const level of ["low","medium","high","ultra"]){
          pick.value=level;d.seek(false,7);
          if(state()!==reference)throw Error(level+" changed the route");
          const {triangles,calls}=d.stats();tiers.push([level,triangles,calls]);
        }
        pick.value="high";d.seek(false,7);
        // Read the completed default framebuffer outside the timing pass.
        const gl=stage.getContext("webgl2");
        function capture(){
          if(gl.isContextLost()||gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)!==null)
            throw Error("Expected an active default framebuffer");
          const bytes=new Uint8Array(stage.width*stage.height*4);
          gl.readPixels(0,0,stage.width,stage.height,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
          if(gl.getError()!==gl.NO_ERROR)throw Error("Could not read frame");
          return {bytes,png:stage.toDataURL()};
        }
        // The default run keeps the first reference. A separate run exercises a warmed renderer.
        for(let i=0;i<warmup;i++){
          d.seek(false,7);
          if(state()!==reference)throw Error("Warm-up changed the pose");
          capture();
        }
        const before=capture();
        function compare(t){
          const result=capture();
          let count=0,max=0,first=-1;
          for(let i=0;i<result.bytes.length;i++){
            const delta=Math.abs(before.bytes[i]-result.bytes[i]);
            if(delta){if(first<0)first=i;count++;max=Math.max(max,delta)}
          }
          if(count||result.png!==before.png)
            throw Error("Return from "+t+" s changed "+count+" channels, peak "+max+
              ", first byte "+first+", PNG equality "+(result.png===before.png));
          return true;
        }
        if(warmup){d.seek(false,7);compare("one static redraw at 7")}
        for(const box of switches){
          box.click();if(state()!==reference)throw Error(box.name+" changed the route");
          box.click();if(!box.checked||state()!==reference)throw Error(box.name+" could not restore");
        }
        d.seek(true,7);const original=capture();
        if(original.png===before.png||state()!==reference)throw Error("Invalid original");
        d.seek(false,13);d.seek(false,7);
        const restored=compare(13);
        for(const t of [4.9,13,16.7]){
          d.seek(true,7);d.seek(false,t);d.seek(false,7);
          compare(t);
          if(state()!==reference)throw Error("Pose mismatch after returning from "+t+" s");
        }
        const stats=d.inspect().stats;
        document.getElementById("audit").click();
        const audit=!document.getElementById("inspection").hidden;
        return {warmup,tierCounts:tiers,layers:switches.length,restored,audit,meshes:stats.meshes};
      },process.argv.includes("--warmup")?40:0);
      console.log(scene,report);
      assert.equal(report.audit,true);
      assert.ok(report.meshes>0&&report.layers>5&&report.restored);
      assert.deepEqual(errors,[]);await page.close();
    }finally{if(!common)await browser.close()}
  }
  }finally{if(common)await common.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
