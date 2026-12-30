// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Complement the strict first-cycle test with an archived reference. Record
// every change from the first seek and compare texture allocation and release.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
async function probe(browser,dir){
  const page=await browser.newPage({offline:true}),errors=[];
  try{
    page.on("pageerror",err=>errors.push(err.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    await page.goto(pathToFileURL(resolve(dir,"coast","index.html")).href,{timeout:120000});
    await page.waitForFunction(()=>!!window.demo);
    const data=await page.evaluate(async()=>{
      const d=window.demo;
      await d.game.ready;
      if(d.game.scene!=="coast")throw Error("Expected coastal flight");
      document.getElementById("tier").value="high";
      d.seek(false,6);
      const ref=JSON.stringify(d.state()),before=d.resources(),cycles=[],changes=[];
      const proto=WebGL2RenderingContext.prototype;
      const create=proto.createTexture,release=proto.deleteTexture;
      let added=0,removed=0;
      proto.createTexture=function(...args){
        const resource=create.apply(this,args);
        if(resource)added++;
        return resource;
      };
      proto.deleteTexture=function(texture){
        if(texture)removed++;
        return release.call(this,texture);
      };
      try{
        for(let i=0;i<36;i++){
          added=removed=0;
          for(const original of [true,false]){
            d.seek(original,6);
            if(JSON.stringify(d.state())!==ref)throw Error("Pose or HUD mismatch");
          }
          cycles.push(d.resources());
          changes.push({added,removed});
        }
      }finally{
        proto.createTexture=create;
        proto.deleteTexture=release;
      }
      return {before,cycles,changes};
    });
    assert.deepEqual(errors,[]);
    return data;
  }finally{await page.close()}
}
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const [archive,current]=process.argv.slice(2);
    assert.ok(archive&&current&&resolve(archive)!==resolve(current));
    const original=await probe(browser,archive),latest=await probe(browser,current);
    console.log(JSON.stringify({original,latest}));
    const history=z=>[z.before,...z.cycles].map(row=>row.textures);
    assert.deepEqual(history(latest),history(original));
    assert.deepEqual(latest.changes,original.changes);
    for(const data of [original,latest]){
      assert.equal(data.cycles.length,36);
      for(const row of data.cycles){
        assert.equal(row.instanceBytes,data.before.instanceBytes);
        assert.equal(row.geometries,data.cycles[0].geometries);
      }
      for(const row of data.cycles.slice(1))assert.deepEqual(row,data.cycles[1]);
      for(const {added,removed} of data.changes.slice(2))assert.equal(added,removed);
    }
  }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
