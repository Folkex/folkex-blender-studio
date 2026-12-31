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
    // Start with the first upload. Count only the 256 square, nine-level
    // RGBA8 allocations identified by the wear-tile ownership test.
    await page.addInitScript(()=>{
      const proto=WebGL2RenderingContext.prototype;
      const allocate=proto.texStorage2D,release=proto.deleteTexture,live=new Set();
      let added=0,removed=0;
      window.wearCounts=()=>({added,removed,live:live.size});
      proto.texStorage2D=function(target,levels,format,w,h){
        if(w===256&&h===256&&levels===9&&format===this.RGBA8&&target===this.TEXTURE_2D){
          live.add(this.getParameter(this.TEXTURE_BINDING_2D));added++;
        }
        return allocate.call(this,target,levels,format,w,h);
      };
      proto.deleteTexture=function(t){
        if(live.delete(t))removed++;
        return release.call(this,t);
      };
    });
    await page.goto(pathToFileURL(resolve(dir,"coast","index.html")).href,{timeout:120000});
    await page.waitForFunction(()=>!!window.demo);
    const data=await page.evaluate(async()=>{
      const d=window.demo;
      await d.game.ready;
      if(d.game.scene!=="coast")throw Error("Expected coastal flight");
      document.getElementById("tier").value="high";
      d.seek(false,6);
      const ref=JSON.stringify(d.state()),before=d.resources(),cycles=[],changes=[];
      const coldTiles=window.wearCounts();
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
      const switchedTiles=window.wearCounts();
      window.dispatchEvent(new PageTransitionEvent("pagehide",{persisted:false}));
      return {before,cycles,changes,coldTiles,switchedTiles,closedTiles:window.wearCounts()};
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
    assert.ok(history(latest).every(n=>n===latest.before.textures));
    assert.ok(latest.before.textures<=Math.max(...history(original)));
    assert.deepEqual(latest.coldTiles,latest.switchedTiles);
    assert.equal(latest.coldTiles.live,1);
    assert.equal(latest.closedTiles.live,0);
    assert.equal(latest.closedTiles.added,latest.closedTiles.removed);
    for(const {added,removed} of latest.changes)assert.equal(added,removed);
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
