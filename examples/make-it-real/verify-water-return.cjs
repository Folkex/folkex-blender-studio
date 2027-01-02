// SPDX-FileCopyrightText: 2027 Folkex
// SPDX-License-Identifier: MIT
// Offline diagnostic only. Read linear colour and depth AFTER the displayed
// frame is complete. This is deliberately separate from every timing trial.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const assert=require("node:assert/strict");
async function main(){
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1440,height:960}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
    page.setDefaultNavigationTimeout(120000);
    await page.goto(pathToFileURL(resolve(process.argv[2],"coast/index.html")).href);
    await page.waitForFunction(()=>!!window.demo);
    await page.evaluate(async()=>{await demo.game.ready});
    const report=await page.evaluate(warm=>{
      const d=window.demo,world=d.game.world,c=document.querySelector("canvas");
      const gl=c.getContext("webgl2"),pick=document.getElementById("tier");
      const pose=()=>JSON.stringify(d.state());
      const passes=new Map(),previous=world.onAfterRender;
      let renderer;
      world.onAfterRender=function(r,...args){
        previous.call(this,r,...args);
        renderer=r;
        const target=r.getRenderTarget();
        if(!target)return;
        const fb=gl.getParameter(gl.FRAMEBUFFER_BINDING);
        if(!fb)throw Error("Missing target");
        passes.set(target.depthTexture?"reflection":"scene",{fb,w:target.width,h:target.height});
      };
      function check(where){
        const code=gl.getError();
        if(code!==gl.NO_ERROR||gl.isContextLost())throw Error(where+" WebGL error "+code);
      }
      const tex=(format,width,height)=>{
        const t=gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D,t);
        gl.texStorage2D(gl.TEXTURE_2D,1,format,width,height);
        for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])
          gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);
        return t;
      };
      // WebGL disallows a direct depth read. Blit to a same-format depth
      // texture, then read a single texel per sample through a float target.
      function depth(fb,w,h){
        const f=gl.FRAMEBUFFER;
        gl.bindFramebuffer(f,fb);
        const bits=gl.getParameter(gl.DEPTH_BITS);
        const format=bits===24?gl.DEPTH_COMPONENT24:bits===16?gl.DEPTH_COMPONENT16:gl.DEPTH_COMPONENT32F;
        if(!gl.getExtension("EXT_color_buffer_float"))throw Error("Float output unavailable");
        const copy=gl.createFramebuffer(),out=gl.createFramebuffer();
        gl.activeTexture(gl.TEXTURE0);
        const z=tex(format,w,h);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,copy);
        gl.framebufferTexture2D(gl.DRAW_FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0);
        gl.drawBuffers([gl.NONE]);
        if(gl.checkFramebufferStatus(gl.DRAW_FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error("Depth target incomplete");
        gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.DEPTH_BUFFER_BIT,gl.NEAREST);
        check("copy depth "+bits);
        gl.bindFramebuffer(f,out);
        const color=tex(gl.RGBA32F,w,h);
        gl.framebufferTexture2D(f,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,color,0);
        if(gl.checkFramebufferStatus(f)!==gl.FRAMEBUFFER_COMPLETE)throw Error("Read target incomplete");
        const p=gl.createProgram();
        function part(type,src){
          const s=gl.createShader(type);gl.shaderSource(s,"#version 300 es\n"+src);
          gl.compileShader(s);
          if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
          gl.attachShader(p,s);gl.deleteShader(s);
        }
        part(gl.VERTEX_SHADER,"void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}");
        part(gl.FRAGMENT_SHADER,"precision highp float; uniform highp sampler2D z; out vec4 result; void main(){result=vec4(texelFetch(z,ivec2(gl_FragCoord.xy),0).r);}");
        gl.linkProgram(p);
        if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
        gl.useProgram(p);gl.bindVertexArray(null);
        gl.bindTexture(gl.TEXTURE_2D,z);
        gl.uniform1i(gl.getUniformLocation(p,"z"),0);
        gl.viewport(0,0,w,h);
        for(const flag of [gl.CULL_FACE,gl.DEPTH_TEST,gl.BLEND,gl.SCISSOR_TEST])gl.disable(flag);
        gl.colorMask(true,true,true,true);
        gl.drawArrays(gl.TRIANGLES,0,3);
        const raw=new Float32Array(w*h*4),a=new Float32Array(w*h);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,raw);
        let low=1,high=0;
        for(let i=0;i<a.length;i++){a[i]=raw[i*4];low=Math.min(low,a[i]);high=Math.max(high,a[i])}
        if(!(low<high&&low>=0&&high<=1))throw Error("Invalid depth range "+low+" / "+high);
        gl.useProgram(null);gl.deleteProgram(p);gl.deleteFramebuffer(copy);gl.deleteFramebuffer(out);
        gl.deleteTexture(z);gl.deleteTexture(color);check("read depth");
        return {a,w,h,low,high,bits};
      }
      const scales=[];
      function capture(){
        const image={},screen=new Uint8Array(c.width*c.height*4);
        if(gl.getParameter(gl.FRAMEBUFFER_BINDING)!==null||passes.size!==2)throw Error("Incomplete coast frame");
        gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,screen);
        image.screen={a:screen,w:c.width,h:c.height};check("screen");
        for(const [key,{fb,w,h}] of passes){
          gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
          const color=new Float32Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,color);check("read "+key);
          image[key]={a:color,w,h};image[key+"Depth"]=depth(fb,w,h);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);renderer.resetState();check("reset");
        return image;
      }
      function compare(a,b){
        const delta={};
        for(const key of Object.keys(a)){
          const {a:first,w,h}=a[key],last=b[key].a,stride=first.length/(w*h);
          if(w!==b[key].w||h!==b[key].h)throw Error("Size changed");
          let count=0,peak=0,pixel=null;
          for(let i=0;i<first.length;i++){
            if(first[i]===last[i])continue;
            count++;
            const diff=Math.abs(first[i]-last[i]);
            if(!Number.isFinite(diff))throw Error("Invalid texel");
            if(diff>peak){peak=diff;const j=Math.floor(i/stride);pixel=[j%w,h-1-Math.floor(j/w)]}
          }
          delta[key]={count,peak,pixel};
        }
        return delta;
      }
      try{
        d.seek(false,7);
        const start=pose();
        for(const tier of ["low","medium","high","ultra","high"]){
          passes.clear();pick.value=tier;d.seek(false,7);
          if(pose()!==start)throw Error("Route changed at "+tier);
          const v=passes.get("reflection");
          scales.push([tier,v?.w||0,v?.h||0]);
        }
        for(let i=0;i<warm;i++)d.seek(false,7);
        const initial=capture(),ranges={};
        for(const [key,{w,h,low,high,bits}] of Object.entries(initial))ranges[key]={w,h,low,high,bits};
        d.seek(true,7);d.seek(false,13);d.seek(false,7);
        if(pose()!==start)throw Error("Return changed pose");
        const back=capture(),delta=compare(initial,back);
        d.seek(false,7);
        const repeated=compare(back,capture());
        if(pose()!==start)throw Error("Redraw changed pose");
        return {warm,scales,ranges,delta,repeated,restored:true};
      }finally{world.onAfterRender=previous}
    },process.argv.includes("--warmup")?40:0);
    assert.deepEqual(errors,[]);assert.ok(report.restored);
    console.log(JSON.stringify(report));
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
