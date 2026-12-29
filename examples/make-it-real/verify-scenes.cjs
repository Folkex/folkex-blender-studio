// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Check the extracted 0.65 demos at each fixed tier before testing touch.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    for(const scene of ["chase","rally","coast"]){
      const page=await browser.newPage({offline:true,viewport:{width:1440,height:960}});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
      await page.goto(pathToFileURL(resolve(process.argv[2],scene,"index.html")).href);
      const report=await page.evaluate(()=>{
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
        const before=stage.toDataURL();
        for(const box of switches){
          box.click();if(state()!==reference)throw Error(box.name+" changed the route");
          box.click();if(!box.checked||state()!==reference)throw Error(box.name+" could not restore");
        }
        d.seek(true,7);const original=stage.toDataURL();
        if(original===before||state()!==reference)throw Error("Invalid original");
        d.seek(false,13);d.seek(false,7);
        const restored=stage.toDataURL()===before;
        const stats=d.inspect().stats;
        document.getElementById("audit").click();
        const audit=!document.getElementById("inspection").hidden;
        return {tierCounts:tiers,layers:switches.length,restored,audit,meshes:stats.meshes};
      });
      console.log(scene,report);
      assert.equal(report.audit,true);
      assert.ok(report.meshes>0&&report.layers>5&&report.restored);
      assert.deepEqual(errors,[]);await page.close();
    }
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
