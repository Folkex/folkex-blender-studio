// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A Chromium touch viewport validates input and layout only. Run separately from timing.
const path=require("node:path"),assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const {chromium}=require("playwright");
async function main(){
  const folder=path.resolve(process.argv[2]);
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true,isMobile:true,hasTouch:true,deviceScaleFactor:2,
      viewport:{width:390,height:844}});
    const problems=[];
    page.on("pageerror",e=>problems.push(e.message));
    page.on("console",m=>{if(m.type()==="error")problems.push(m.text())});
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(path.join(folder,"index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    await page.evaluate(async()=>{await window.demo.game.ready});
    const session=await page.context().newCDPSession(page);
    const active=await page.evaluate(()=>window.demo.game.adaptive);
    if(active){
      const views=await page.evaluate(()=>{
        const states=[],triangles=[];
        for(const tier of ["low","medium","high","ultra"]){
          document.getElementById("tier").value=tier;
          window.demo.seek(false,6);
          states.push(window.demo.state());
          triangles.push(window.demo.stats().triangles);
        }
        return {states,triangles};
      });
      assert.ok(views.states.every(x=>JSON.stringify(views.states[0])===JSON.stringify(x)));
      for(let i=1;i<views.triangles.length;i++)assert.ok(views.triangles[i-1]<views.triangles[i]);
      console.log("Submitted triangles per tier at six seconds",views.triangles);
      await page.selectOption("#tier","auto");
    }
    for(const [width,height] of [[360,800],[390,844],[844,390]]){
      await page.setViewportSize({width,height});
      await page.evaluate(()=>{scrollTo(0,0);window.demo.seek(false,6)});
      const layout=await page.evaluate(()=>{
        const box=id=>document.getElementById(id).getBoundingClientRect(),s=box("stage");
        return [...document.querySelectorAll("#layers label")].every(label=>{
          const bounds=label.getBoundingClientRect();
          return bounds.left>=0&&bounds.right<=innerWidth&&label.scrollWidth<=label.clientWidth+1;
        })&&document.documentElement.scrollWidth<=innerWidth&&["hud","mode"].every(id=>{
          const r=box(id);return r.left>=s.left&&r.right<=s.right&&r.top>=s.top&&r.bottom<=s.bottom;
        })&&box("hud").top>box("mode").bottom&&[...document.querySelectorAll("#keys button")].every(b=>{
          const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.bottom<=innerHeight;
        });
      });
      assert.ok(layout,"Verify HUD, viewport and keys at "+width);
      await page.locator("#drive").tap();
      const k=await page.locator('[data-key="ArrowRight"]').boundingBox();
      await session.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:k.x+k.width/2,y:k.y+k.height/2}]});
      await page.waitForFunction(()=>window.demo.game.player().x>.1,null,{timeout:8000});
      await session.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
      await page.waitForFunction(()=>Math.abs(window.demo.game.player().steer)<.04,null,{timeout:5000});
      await page.locator("#play").tap();
      await page.screenshot({path:path.join(folder,"touch-"+width+".png")});
      await page.locator("#drive").tap();
      console.log(width,height,"touch, release, HUD, layout OK");
    }
    assert.deepEqual(problems,[]);
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
