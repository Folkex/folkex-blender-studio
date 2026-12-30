// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Observe lazy allocations across original and enhanced branches.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(resolve(process.argv[2],"index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    const report=await page.evaluate(async()=>{
      const d=window.demo;
      await d.game.ready;
      document.getElementById("tier").value="high";
      d.seek(false,6);
      const ref=JSON.stringify(d.state()),before=d.resources(),cycles=[];
      for(let i=0;i<12;i++){
        d.seek(true,6);
        if(JSON.stringify(d.state())!==ref)throw Error("Original pose drift");
        d.seek(false,6);
        if(JSON.stringify(d.state())!==ref)throw Error("Enhanced pose drift");
        cycles.push(d.resources());
      }
      return {before,cycles};
    });
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(report));
    for(const row of report.cycles.slice(1))assert.deepEqual(row,report.cycles[0]);
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
