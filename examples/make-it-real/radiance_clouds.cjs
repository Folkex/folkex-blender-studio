// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Extract the registered transport fields from the existing valley shader before the display pass.
const { chromium } = require("playwright");
const fs = require("node:fs"), path = require("node:path"), zlib = require("node:zlib");
const root = path.resolve("build"), folder = path.join(root,"Radiance","Weather");
const poses = JSON.parse(fs.readFileSync(path.join(root,"low-path.json"),"utf8"));
const start = Number(process.argv[2] || 1), stop = Number(process.argv[3] || 480);
const id = n => String(n).padStart(4,"0");

function transport(text) {
  function replace(what, value) {
    const at=text.indexOf(what);
    if(at<0 || text.indexOf(what,at+1)>=0) throw Error("Unrecognized valley bundle at "+what.slice(0,60));
    text=text.replace(what,value);
  }
  replace("uniform sampler2D uWind,uDepth,uPlate,uSlope;",
    "uniform sampler2D uWind,uDepth,uPlate,uSlope; layout(location=1) out highp vec4 drift;");
  replace("vec3 src=texture2D(uPlate,screen).rgb;", "drift=vec4(0.,0.,end,1.);");
  replace("src=texture2D(uPlate,clamp(screen+offset,vec2(.0007),vec2(.9993))).rgb;",
    "drift.xy=(clamp(screen+offset,vec2(.0007),vec2(.9993))-screen)*vec2(1280.,-720.);");
  replace("gl_FragColor=vec4(sqrt(src*src*trans+glow),1.);","gl_FragColor=vec4(glow,trans);");
  replace("light=light/(1.+light*.73);","/* keep the cloud source in scene light */");
  replace("return function(time, skip, sea, interaction2 = true, source = null) {",
    `const buffer = new T.WebGLRenderTarget(1280,720,{count:2,type:T.HalfFloatType,depthBuffer:false});
    const packet = new Uint16Array(1280*720*8);
    return function(time, skip, sea, interaction2 = true, source = null) {`);
  replace("renderer2.render(overlay, ortho);",
    `renderer2.setRenderTarget(buffer);
     renderer2.render(overlay, ortho);
     renderer2.setRenderTarget(null);
     for(let j=0;j<2;j++)renderer2.readRenderTargetPixels(buffer,0,0,1280,720,
        packet.subarray(j*1280*720*4,(j+1)*1280*720*4),undefined,j);
     return packet;`);
  const a=text.indexOf("const im = new Image();",text.indexOf("window.fjordPlate ="));
  const b=text.indexOf("tex.dispose();",a);
  if(a<0 || b<0 || b-a>1200) throw Error("Missing plate hook");
  return text.slice(0,a)+`const packet=finishCloud(t,[outside.sky,outside.lake,climate.sky,climate.lake,...translucent],plain,true,weather.water);
        try {
          const result=await fetch("/field",{method:"POST",body:packet});
          if(!result.ok) throw Error("Render field transfer");
          return window.flightState();
        } finally {`+text.slice(b+"tex.dispose();".length);
}

async function run() {
  if(poses.length!==480 || !Number.isInteger(start)||!Number.isInteger(stop)||start<1||stop>480||start>stop)
    throw Error("Check the registered frame range");
  const html=transport(fs.readFileSync(path.join(root,"Cinema/Atmosphere/index.html"),"utf8"));
  fs.mkdirSync(folder,{recursive:true});
  const browser=await chromium.launch({channel:"chrome",headless:true,
    args:["--disable-background-networking","--no-first-run","--enable-unsafe-swiftshader"]});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:850},offline:true,serviceWorkers:"block"});
    let packet;
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,550))});
    // Both endpoints are intercepted in this process. No web server or external upload.
    const base="http://127.0.0.1/";
    await page.route("**/*", route=>{
      const r=route.request();
      if(r.url()===base) return route.fulfill({contentType:"text/html",body:html});
      if(r.url()===base+"field" && r.method()==="POST"){
        packet=r.postDataBuffer();
        return route.fulfill({status:200,body:"ok"});
      }
      return route.abort();
    });
    await page.goto(base);
    const began=Date.now();
    for(let i=start-1;i<stop;i++){
      const name=path.join(folder,"Field-"+id(i+1)+".z");
      if(fs.existsSync(name))throw Error("Existing field "+name);
      const wave=fs.readFileSync(path.join(root,"Spindrift/Coupled/waves","wave-"+String(i).padStart(3,"0")+".rgba"));
      packet=null;
      const state=await page.evaluate(args=>window.fjordPlate(args),{t:i/24,slope:wave.toString("base64"),pose:poses[i]});
      if(errors.length)throw Error(errors.join("\n").slice(0,1400));
      if(!packet || packet.length!==1280*720*16)throw Error("Missing two floating attachments");
      for(const [m,j] of [[state.ship,0],[state.camera,2]]){
        if(m.some((x,k)=>Math.abs(x-poses[i][j][k])>1e-6))throw Error("Pose drift at "+i);
      }
      const data=zlib.deflateSync(packet,{level:1});
      fs.writeFileSync(name+".tmp",data,{flag:"wx"});
      fs.renameSync(name+".tmp",name);
      console.log("Weather",i+1,data.length,Math.round((Date.now()-began)/1000));
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
