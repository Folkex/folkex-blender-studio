// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Exercise the extracted archive in a fresh offline browser, including each report and demo.
const path=require("node:path"),assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const {chromium}=require("playwright");
async function main(){
  const dir=path.resolve(process.argv[2]),browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const context=await browser.newContext({offline:true,hasTouch:true,viewport:{width:1440,height:920}});
    const problems=[],demos=new Set();
    context.on("request",r=>{if(/^https?:/.test(r.url()))problems.push("External request")});
    context.on("page",p=>{
      p.on("pageerror",e=>problems.push(e.message));
      p.on("console",m=>{if(m.type()==="error")problems.push(m.text())});
    });
    const page=await context.newPage();
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(path.join(dir,"index.html")).href);
    const tabs=page.locator("#tabs button"),range=page.locator("#divider");
    assert.equal(await tabs.count(),5);
    await page.evaluate(async()=>{await window.pairReady;await Promise.all([...document.images].map(im=>im.decode()))});
    const newest=Number(await page.locator("#release").inputValue());
    assert.ok(Number.isSafeInteger(newest)&&newest>=170);
    const first=newest>170?171:37;
    assert.equal(await page.locator("#release option").evaluateAll(rows=>rows.filter(row=>/^\d+$/.test(row.value)).length),newest-first+1);
    assert.equal(await page.locator(newest>=245?'a[href$="#from-0230-to-0245"]':newest>=230?'a[href$="#from-0215-to-0230"]':newest>=215?'a[href$="#from-0200-to-0215"]':newest>=200?'a[href$="#from-0185-to-0200"]':newest>170?'a[href$="#from-0170-to-0185"]':'a[href$="#from-0155-to-0170"]').count(),1);
    await page.screenshot({path:path.join(dir,"comparison-"+newest+".png"),fullPage:true});
    for(let n=first;n<=newest;n++){
      await page.selectOption("#release",String(n));
      await page.evaluate(async()=>{await window.pairReady;await Promise.all([...document.images].map(im=>im.decode()))});
      assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth===1920&&im.naturalHeight===580)));
      assert.ok((await page.locator("#film").getAttribute("href")).endsWith("mir-"+n+".mp4"));
      assert.ok((await page.locator("#name").textContent()).length>4);
      await page.evaluate(async id=>{
        const digest=JSON.parse(document.body.dataset.deltas)[id];
        if(!digest)return;
        const image=document.getElementById("enhanced"),canvas=document.createElement("canvas");
        canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
        const ctx=canvas.getContext("2d");
        ctx.drawImage(image,0,0);
        const rgba=ctx.getImageData(0,0,canvas.width,canvas.height).data;
        const bytes=await crypto.subtle.digest("SHA-256",rgba);
        const hex=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,"0")).join("");
        if(hex!==digest)throw Error("Browser pixels differ for "+id);
      },String(n));
      if(n>=81){
        const saved=await page.evaluate(async()=>await (await fetch(document.getElementById("save").href)).json());
        assert.deepEqual(saved.highPairs.map(group=>group.length),[3,3]);
        assert.equal(saved.render.length,2);
        assert.ok(saved.returnChecks.length===3&&saved.render[1].draws>0);
      }
      assert.equal(await range.inputValue(),"50");
    }
    console.log("Verified",newest-first+1,"successive release pairs and movie destinations");
    const expected=[[3.4,13.4],[6.7,16.7],[3.5,6.8],[6.8,10],[6.7,6.7]];
    for(let i=0;i<5;i++){
      await tabs.nth(i).click();
      await page.evaluate(async()=>{await window.pairReady;await Promise.all([...document.images].map(im=>im.decode()))});
      assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth===1920&&im.naturalHeight===584)));
      assert.equal(await range.inputValue(),"50");
      const rect=await page.locator("#stage").boundingBox();
      assert.ok(Math.abs(rect.width/rect.height-16/9)<.001);
      if(i===0||i===2)await page.screenshot({path:path.join(dir,"desktop-"+i+".png"),fullPage:true});
      await range.focus();await page.keyboard.press("ArrowRight");
      assert.equal(await range.inputValue(),"51");
      await page.keyboard.press("End");assert.equal(await range.inputValue(),"100");
      await page.locator("#position button").last().click();assert.equal(await range.inputValue(),"0");
      await page.mouse.move(rect.x+10,rect.y+30);await page.mouse.down();
      await page.mouse.move(rect.x+rect.width*.75,rect.y+40);await page.mouse.up();
      assert.equal(await range.inputValue(),"75");
      const [download]=await Promise.all([page.waitForEvent("download"),page.click("#save")]);
      const report=JSON.parse(require("node:fs").readFileSync(await download.path(),"utf8"));
      assert.deepEqual(report.runs.slice(0,2).map(x=>x.p95Ms),expected[i]);
      assert.ok((await page.locator("#metrics tr").nth(1).textContent()).includes(expected[i][1].toFixed(1)));
      if(!demos.has(report.demo)){
        const [demo]=await Promise.all([context.waitForEvent("page"),page.click("#open")]);
        // A new demo has its own startup timeout. Large offline scenes
        // may still be compiling shaders after the gallery is ready.
        try{
          await demo.waitForFunction(()=>!!window.demo||!!window.compareFlight,undefined,{timeout:120000});
        }catch(error){
          console.error("Could not start offline demo",report.demo,problems);
          throw error;
        }
        assert.ok(demo.url().endsWith("/"+report.demo+"/index.html"));
        assert.ok(await demo.locator("canvas").first().isVisible());
        await demo.close();demos.add(report.demo);
      }
      console.log(report.id,"split, pointer, keys and timing passed");
      assert.deepEqual(problems,[]);
    }
    assert.equal(demos.size,4);
    for(const width of [360,390,844]){
      await page.setViewportSize({width,height:width===844?390:844});
      await tabs.nth(3).tap();
      await page.locator("#stage").scrollIntoViewIfNeeded();
      const rect=await page.locator("#stage").boundingBox();
      await page.touchscreen.tap(rect.x+rect.width*.25,rect.y+60);
      assert.equal(await range.inputValue(),"25");
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.screenshot({path:path.join(dir,"compact-"+width+".png"),fullPage:true});
    }
    assert.deepEqual(problems,[]);console.log("All four demos opened offline. Three touch layouts passed.");
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
