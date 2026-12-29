// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Run on an original local example in a fresh directory. Keep reports local by default.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const directory=path.resolve(process.argv[2]), measured=process.argv.includes("--measure");
const tune=process.argv.includes("--tune");
async function verify(){
  const browser=await require("playwright").chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1440,height:980}});
    const errors=[];
    page.on("pageerror",e=>{errors.push(e.message);console.error(e.message)});
    page.on("console",m=>{if(m.type()==="error"){errors.push(m.text());console.error(m.text())}});
    await page.goto(pathToFileURL(path.join(directory,"index.html")).href);
    assert.deepEqual(errors,[]);
    const gpu=await page.evaluate(()=>{
      const gl=document.querySelector("canvas").getContext("webgl2");
      const ext=gl.getExtension("WEBGL_debug_renderer_info");
      return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):"WebGL 2";
    });
    const device="Headless Chrome "+browser.version()+" · "+gpu;
    console.log(device);
    const write=(name,data)=>fs.writeFileSync(path.join(directory,name),data,{flag:"wx"});
    const flight=await page.evaluate(()=>typeof window.compareFlight==="function");
    const capture=async(before,time)=>{
      const result=await page.evaluate(({before,time,flight,tune})=>{
        if(flight)window.shot(before?"before":"studio",time);
        else {
          if(tune)document.getElementById("tier").value=before?"ultra":"high";
          window.demo.seek(tune?false:before,time);
        }
        const main=document.querySelector("canvas");
        const state=flight?window.flightState():window.demo.state();
        return {stats:flight?null:window.demo.stats(),data:main.toDataURL().split(",")[1],state:flight?
          {ship:state.ship,camera:state.camera}:state};
      },{before,time,flight,tune});
      return result;
    };
    const time=flight?2.8:6;
    const a=await capture(true,time), b=await capture(false,time), back=await capture(true,time);
    assert.deepEqual(a.state,b.state);
    if(tune){
      console.log("Ultra",a.stats,"High",b.stats);
      assert.ok(b.stats.triangles<a.stats.triangles,"No reduction in submitted triangles");
      await page.selectOption("#tier","high");
      await page.check("#tune");
    }
    assert.ok(a.data!==b.data,"No visual change");
    if(back.data!==a.data){
      for(const [key,frame] of [["a",a],["b",b],["restored",back]])
        write(key+".png",Buffer.from(frame.data,"base64"));
      throw new Error("Restoration changed pixels");
    }
    for(const [name,frame] of [["before",a],["after",b]])write(name+".png",Buffer.from(frame.data,"base64"));
    const pair=await page.evaluate(async ([a,b])=>{
      const c=document.createElement("canvas"),ctx=c.getContext("2d");
      c.width=1920;c.height=584;
      ctx.fillStyle="#0c1828";ctx.fillRect(0,0,1920,584);
      for(const [i,png] of [a,b].entries()){
        const im=new Image(); im.src="data:image/png;base64,"+png;await im.decode();
        ctx.drawImage(im,960*i,44,960,540);
        ctx.fillStyle=i?"#7be5d1":"#cdd8eb";ctx.font="bold 17px system-ui";
        ctx.fillText(i?"02    AFTER":"01    BEFORE",960*i+20,29);
      }
      return c.toDataURL().split(",")[1];
    },[a.data,b.data]);
    write("pair.png",Buffer.from(pair,"base64"));
    console.log("Matched poses and pixel-exact restoration at",time);
    if(!flight){
      const inspection=await page.evaluate(()=>{
        const output=[],canvas=document.querySelector("canvas");
        for(const original of [true,false]){
          window.demo.seek(original,6);
          const pixels=canvas.toDataURL(),state=JSON.stringify(window.demo.state());
          document.getElementById("audit").click();
          const {stats,actions}=window.demo.inspect();
          if(canvas.toDataURL()!==pixels||state!==JSON.stringify(window.demo.state())||
              document.getElementById("actions").children.length!==actions.length||
              document.getElementById("saveAudit").hidden)throw new Error("Inspection altered the view or missed the report");
          output.push({original,stats,hints:actions.map(x=>x.id)});
        }
        document.getElementById("inspection").hidden=true;
        return output;
      });
      console.log("Inspection",JSON.stringify(inspection));
      write("inspection.json",JSON.stringify(inspection,null,2));
      const check=await page.evaluate(()=>{
        const {game,seek,state}=window.demo, canvas=document.querySelector("canvas");
        const rows=[];
        for(const [id] of game.layers){
          const t=id==="reflection"?10:6;
          seek(false,t);
          const on=canvas.toDataURL(),s=JSON.stringify(state());
          const button=document.getElementsByName(id)[0];
          button.click();
          const changed=canvas.toDataURL()!==on;
          button.click();
          rows.push([id,changed,JSON.stringify(state())===s,canvas.toDataURL()===on]);
        }
        return rows;
      });
      console.log("Switches",check);
      assert.ok(check.every(r=>r.slice(1).every(Boolean)),"Missing response, drift or restore failure");
      const lake=await capture(false,10);
      write("middle.png",Buffer.from(lake.data,"base64"));
      await page.locator("#drive").click();
      await page.keyboard.down("ArrowRight");
      await page.waitForFunction(()=>window.demo.game.player().x>.1,null,{timeout:10000});
      await page.keyboard.up("ArrowRight");
      await page.locator("#drive").click();
      await page.setViewportSize({width:390,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Narrow overflow");
      await page.setViewportSize({width:1440,height:980});
      await capture(!tune,time);
    }
    if(measured){
      await page.exposeFunction("reportProgress",id=>console.log("Replay",id));
      const report=await page.evaluate(async ({device,flight})=>flight?
        window.compareFlight(device,()=>window.shot("before",2.8),window.reportProgress):
        window.demo.measure(device,window.reportProgress),{device,flight});
      write("metrics.json",JSON.stringify(report,null,2));
      if(tune)assert.match(report.route,/Ultra vs high/);
      console.table(report.runs);
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
verify().catch(e=>{console.error(e);process.exitCode=1});
