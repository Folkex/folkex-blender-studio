// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Compare a trusted earlier Git revision against the current checkout, offline.
// The timing passes never encode video. The capture pass seeks every frame independently.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const assert=require("node:assert/strict"),{once}=require("node:events");
const {chromium}=require("playwright"),esbuild=require("esbuild");
const [scene,folder,base,version,stamp="6",effect]=process.argv.slice(2);
// Summarize whole-system load without recording processes, credentials or file paths.
function cpu(){
  let idle=0,total=0;
  for(const {times} of require("node:os").cpus()){
    idle+=times.idle;
    total+=times.idle+times.user+times.sys+times.nice+times.irq;
  }
  return {idle,total};
}
const root=path.resolve(__dirname,"../.."),out=path.resolve(folder),time=Number(stamp);
assert.ok(["coast","rally","chase"].includes(scene)&&/^[a-f0-9]{7,40}$/.test(base));
assert.ok(/^0\.\d+\.0$/.test(version)&&time>=0&&time<20);
const git=(...args)=>cp.execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:16e6});
// Allow a fresh diagnostic of two recorded builds without touching the
// working files. Restrict historical candidates to still-only reviews.
const historic=process.argv[9];
if(historic)assert.ok(process.argv[8]==="--still"&&/^[0-9a-f]{12,40}$/.test(historic));
const read=(filename,revision=base)=>git("show",revision+":"+path.relative(root,filename).split(path.sep).join("/"));
const parentVersion=JSON.parse(read(path.join(root,"directory/plugin.json"))).version;
// The presentation patch kept 0.170.0 geometry and its measurement history.
const prior=parentVersion==="0.170.1"?"0.170.0":parentVersion==="0.177.1"?"0.177.0":parentVersion;
// Estimate immutable 2D texture storage only. Uncompressed levels, no multisample or driver padding.
function instrument(){
  const api=WebGL2RenderingContext.prototype,allocated=new Map();
  const allocate=api.texStorage2D,release=api.deleteTexture;
  api.texStorage2D=function(target,levels,fmt,w,h){
    allocate.call(this,target,levels,fmt,w,h);
    if(target!==this.TEXTURE_2D)return;
    const bytes=fmt===this.R8?1:[this.RG8,this.R16F,this.DEPTH_COMPONENT16].includes(fmt)?2:
      fmt===this.RGBA16F?8:fmt===this.RGBA32F?16:4;
    let total=0;
    for(let i=0;i<levels;i++){total+=w*h*bytes;w=Math.max(1,w>>1);h=Math.max(1,h>>1)}
    allocated.set(this.getParameter(this.TEXTURE_BINDING_2D),total);
  };
  api.deleteTexture=function(tex){allocated.delete(tex);return release.call(this,tex)};
  window.textureMiB=()=>[...allocated.values()].reduce((a,b)=>a+b,0)/1048576;
}
// Diagnostic geometry only. Source scenes remain intact. The colour pass never calls this function.
function survey(T,renderer,game){
  // Attribute projected coverage to new stands only. Use the exact bank and camera,
  // pin branches at rest and count the opaque mask after depth rejection by that bank.
  window.measureGroves=(byHeight=false)=>{
    const [layer,bank,camera]=game.groveStudy(),scene=new T.Scene(),objects=[];
    const target=new T.WebGLRenderTarget(640,360),buffer=new Uint8Array(640*360*4);
    const black=new T.MeshBasicMaterial({color:0,side:T.DoubleSide});
    const id=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`
      varying vec2 mark;
      void main(){
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        float d=length((modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz);
        mark=vec2(instanceColor.r,d<100.?.2:d<235.?.5:.8);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec2 mark;
        void main(){gl_FragColor=vec4(mark,1.,1.);}`});
    scene.background=new T.Color(0);
    for(const wall of bank){
      const m=new T.Mesh(wall.geometry,black);m.matrix.copy(wall.matrixWorld);m.matrixAutoUpdate=false;scene.add(m);
    }
    const matrix=new T.Matrix4(),color=new T.Color();
    layer.root.traverseVisible(o=>{
      if(!o.isInstancedMesh||!o.count)return;
      const proxy=new T.InstancedMesh(o.geometry,id,o.count);
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,matrix);proxy.setMatrixAt(i,matrix);
        // Heights are the actual packed root positions. Slope belongs to the
        // independent grade study, whose lookup uses the source surface.
        const sample=byHeight?matrix.elements[13]:layer.grade(matrix.elements[12],matrix.elements[14]);
        if(!Number.isFinite(sample))throw Error(byHeight?"Missing root height":"Missing tree slope");
        const code=byHeight?(sample<24?.2:sample<56?.5:.8):sample>.8?.8:.2;
        proxy.setColorAt(i,color.setRGB(code,0,0));
      }
      proxy.matrix.copy(o.matrixWorld);proxy.matrixAutoUpdate=false;objects.push(proxy);scene.add(proxy);
    });
    const prior=renderer.getRenderTarget();
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    renderer.readRenderTargetPixels(target,0,0,640,360,buffer);
    renderer.setRenderTarget(prior);target.dispose();black.dispose();id.dispose();
    for(const proxy of objects)proxy.dispose();
    const bins=Array.from({length:byHeight?3:2},()=>[0,0,0]);
    for(let i=0;i<buffer.length;i+=4)if(buffer[i+2]>128)
      bins[byHeight?(buffer[i]<90?0:buffer[i]<170?1:2):Number(buffer[i]>128)][buffer[i+1]<90?0:buffer[i+1]<170?1:2]++;
    return {bins,planted:layer.count};
  };
  window.branchPass=(enabled,fork=false,seconds=6,fine=false)=>{
    const tree=game.crownStudy(),frame=new T.Scene(),camera=new T.OrthographicCamera(-7,7,8,-8,.2,80);
    camera.position.set(0,10,-154);camera.lookAt(0,10,-180);
    frame.background=new T.Color(0);
    const light=new T.DirectionalLight(0xffffff,2.4);light.position.set(-3,2,1);
    frame.add(light,new T.HemisphereLight(0xffffff,0x779977,1.35),tree.root);
    const target=new T.WebGLRenderTarget(168,192),buffer=new Uint8Array(168*192*4);
    const prior=renderer.getRenderTarget(),result=[];
    renderer.setRenderTarget(target);
    try{
      const outward=Array.from({length:49},(_,i)=>112+2*i);
      const ranges=fine?[...outward,...outward.slice(0,-1).reverse()]:[112,140,162,180,208,180,162,140,112];
      for(const range of ranges){
        tree.sprays(true,true,enabled,1,fork);
        tree.update(seconds,180-range,true,1,true,true,true,true,false,240);
        const row={range},restore=[];
        for(const pass of ["colour","shadow"]){
          if(pass==="shadow")tree.root.traverseVisible(o=>{
            if(o.isInstancedMesh){restore.push([o,o.material]);o.material=o.customDepthMaterial}
          });
          renderer.render(frame,camera);
          renderer.readRenderTargetPixels(target,0,0,168,192,buffer);
          let pixels=0,sum=0;
          for(let i=0;i<buffer.length;i+=4){
            const light=buffer[i]+buffer[i+1]+buffer[i+2];
            if(light>0){pixels++;sum+=light}
          }
          if(!pixels)throw Error("Empty crown "+range);
          row[pass]=[pixels,Math.round(sum/pixels)];
        }
        for(const [o,m] of restore)o.material=m;
        result.push(row);
      }
      return result;
    }finally{renderer.setRenderTarget(prior);target.dispose();tree.dispose()}
  };
  window.study=(mode,scene)=>{
    const frame=new T.Scene(),camera=scene==="rally"?new T.PerspectiveCamera(55,16/9,.25,650):new T.PerspectiveCamera(scene==="chase"?52:49,16/9,scene==="chase"?.6:.8,2900);
    camera.matrix.fromArray(window.demo.state().camera).decompose(camera.position,camera.quaternion,camera.scale);
    if(mode==="roughness"||mode==="roadNormal"){
      let road;
      game.world.traverseVisible(o=>{if(o.isMesh&&o.geometry.hasAttribute("route"))road=o});
      if(!road)throw Error("Road geometry missing");
      const source=road.material,m=source.clone();
      m.onBeforeCompile=shader=>{
        source.onBeforeCompile(shader);
        shader.uniforms.glass={value:false};
        if(mode==="roadNormal"){
          shader.fragmentShader=shader.fragmentShader.replace("#include <emissivemap_fragment>",
            "gl_FragColor=vec4(.5+.5*normal,1.);return;");
        }else shader.fragmentShader=shader.fragmentShader.replace("#include <normal_fragment_maps>",
          "gl_FragColor=vec4(vec3(roughnessFactor),1.);return;");
      };
      const bed=new T.Mesh(road.geometry,m);
      bed.matrix.copy(road.matrixWorld);bed.matrixAutoUpdate=false;
      frame.background=new T.Color(0x132033);frame.add(bed);
      renderer.setRenderTarget(null);renderer.render(frame,camera);
      m.dispose();
      return;
    }
    let pins;
    if(mode==="shelf"){
      const pos=[],color=[];
      for(const {point:[x,y,d],low} of game.shelfStudy()){
        pos.push(x,y+.27,-d);color.push(...(low?[1,.54,.07]:[.05,.81,.48]));
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setAttribute("color",new T.Float32BufferAttribute(color,3));
      pins=new T.Points(g,new T.PointsMaterial({size:6,vertexColors:true,sizeAttenuation:false}));
      frame.add(pins);
    }
    const depth=["depth","debris","waterline","contactDepth"].includes(mode);
    const flat=mode==="outline",mat=depth?new T.ShaderMaterial({side:T.DoubleSide,
      vertexShader:`varying float z; varying float level;
        void main(){
          vec4 local=vec4(position,1.);
          #ifdef USE_INSTANCING
            local=instanceMatrix*local;
          #endif
          vec4 p=modelViewMatrix*local;
          level=(modelMatrix*local).y;z=-p.z;gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:mode==="waterline"?
        "varying float level;void main(){gl_FragColor=vec4(mix(vec3(.04,.17,.25),vec3(.8,.78,.65),smoothstep(-.08,.16,level))+vec3(.32,.06,.02)*(1.-smoothstep(.04,.27,abs(level))),1.);}":
        "varying float z; void main(){gl_FragColor=vec4(mix(vec3(.09,.17,.21),vec3(.71,.84,.89),smoothstep(40.,1250.,z)),1.);}"}):flat?new T.MeshBasicMaterial({color:0x121926,side:T.DoubleSide}):
      new T.MeshStandardMaterial({color:0xbababa,flatShading:true,side:T.DoubleSide});
    frame.background=new T.Color(0xeeeeee);
    const light=new T.DirectionalLight(0xffffff,3);light.position.set(-.65,.65,.4);
    frame.add(light,new T.HemisphereLight(0xffffff,0xaaaacc,1.3));
    game.world.traverseVisible(o=>{
      if(!o.isMesh||o.material?.transparent||o.material?.isShaderMaterial||o.material?.isMeshBasicMaterial)return;
      if(mode==="paving"&&!o.userData.crossing)return;
      if(mode==="grove"&&!o.userData.habit&&!o.geometry.hasAttribute("farCrown")){
        // Earlier releases have no quayTree flag. Identify their instanced
        // coloured crowns on the surveyed planting strip, on either bank.
        const m=o.instanceMatrix?.array;
        const prior=scene==="coast"&&o.isInstancedMesh&&o.material.vertexColors&&
          o.geometry.hasAttribute("color")&&m&&Math.abs(m[13]-2.69)<.001&&
          Math.abs(Math.abs(m[12])-56.95)<.67;
        if(!o.userData.quayTree&&!prior)return;
      }
      if(mode==="plants"&&!o.userData.habit)return;
      if(mode!=="grove"&&mode!=="plants"&&mode!=="contactDepth"&&mode!=="waterline"&&scene==="chase"&&!(mode==="debris"&&o.userData.shoreFragment)&&(o.isInstancedMesh||o.geometry.attributes.position.count<800))return;
      const mesh=o.isInstancedMesh?new T.InstancedMesh(o.geometry,mat,0):new T.Mesh(o.geometry,mat);
      if(o.isInstancedMesh){
        // Disposing the survey mesh also releases its instance attributes.
        // Keep the live scene buffer alive through the next colour pass.
        mesh.instanceMatrix=o.instanceMatrix.clone();mesh.count=o.count;
      }
      mesh.matrix.copy(o.matrixWorld);mesh.matrixAutoUpdate=false;frame.add(mesh);
    });
    renderer.setRenderTarget(null);renderer.render(frame,camera);
    const data=renderer.domElement.toDataURL().split(",")[1];
    for(const o of frame.children)if(o.isInstancedMesh)o.dispose();
    if(pins){pins.geometry.dispose();pins.material.dispose()}
    mat.dispose();return data;
  };
  return game;
}
if(historic)assert.equal(JSON.parse(read(path.join(root,"directory/plugin.json"),historic)).version,version);
async function bundle(old){
  const revision=old?base:historic;
  const result=await esbuild.build({stdin:{contents:'import {start} from "./play.mjs";import {create} from "./'+scene+'.mjs";start((T,r)=>('+survey.toString()+')(T,r,create(T,r)));',resolveDir:__dirname},
    bundle:true,write:false,legalComments:"inline",plugins:revision?[{name:"previous",setup(build){
      build.onLoad({filter:/\.mjs$/},args=>{
        if(!args.path.startsWith(root+path.sep)||args.path.includes("node_modules"))return;
        return {contents:read(args.path,revision),loader:"js",resolveDir:path.dirname(args.path)};
      });
    }}]:[]});
  const template=path.join(__dirname,"play.html");
  return (revision?read(template,revision):fs.readFileSync(template,"utf8")).replace("<title>","<script>("+instrument.toString()+")()</script><title>").replace("/* bundle */",
    ()=>result.outputFiles[0].text.replace(/<\/script/gi,"<\\/script"));
}
async function run(){
  fs.mkdirSync(path.dirname(out),{recursive:true});fs.mkdirSync(out);
  const ff=process.env.FFMPEG||"ffmpeg";
  cp.execFileSync(ff,["-version"]);
  const pages=[await bundle(true),await bundle(false)];
  fs.writeFileSync(path.join(out,"index.html"),pages[1]);
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||"chrome"});
  let encoder;
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1440,height:970}});
    const errors=[];
    page.on("pageerror",e=>{errors.push(e.message);console.error(e.message)});
    page.on("console",m=>{if(m.type()==="error"){errors.push(m.text());console.error(m.text())}});
    const check=()=>assert.deepEqual(errors,[]);
    const device=await page.evaluate(async ({pages,labels})=>{
      window.demos=[];window.views=[];window.exposureTrace=[];
      for(const html of pages){
        const frame=document.createElement("iframe");frame.width=680;frame.height=760;
        const ready=new Promise(resolve=>frame.onload=resolve);frame.srcdoc=html;
        document.body.appendChild(frame);await ready;
        const win=frame.contentWindow;
        if(!win.demo)throw Error("Cannot start demo");
        await win.demo.game.ready;
        win.document.getElementById("tier").value="high";
        win.demo.seek(false,6);demos.push(win.demo);views.push(win.document.querySelector("canvas"));
      }
      const gl=views[0].getContext("webgl2"),ext=gl.getExtension("WEBGL_debug_renderer_info");
      window.drawPair=(t,width,still,channel)=>{
        const h=width*9/16,bar=40;
        const surface=window.captureSurface??=document.createElement("canvas");
        if(surface.width!==2*width){surface.width=2*width;surface.height=h+bar}
        const ctx=surface.getContext("2d",{alpha:false});
        ctx.fillStyle="#0a1723";ctx.fillRect(0,0,surface.width,bar);
        const states=[];
        for(const [i,d] of demos.entries()){
          d.seek(false,t);states.push(JSON.stringify(d.state()));
          if(channel)views[i].ownerDocument.defaultView.study(channel,"rally");
          ctx.drawImage(views[i],i*width,bar,width,h);
          ctx.font="bold 15px system-ui";ctx.fillStyle=i?"#75efcf":"#cbd9e7";
          ctx.fillText((i?"AFTER    ":"BEFORE    ")+labels[i],i*width+15,26);
          ctx.font="14px system-ui";ctx.fillStyle="#f5fafe";
          ctx.fillText(d.state().hud,(i+1)*width-230,26);
        }
        if(states[0]!==states[1])throw Error("Simulation or camera drift at "+t);
        if(!still&&["0.94.0","0.109.0","0.124.0","0.185.0","0.200.0","0.215.0","0.230.0","0.245.0"].includes(labels[1])){
          // Sample both rendered halves at identical offsets. The header
          // is outside the measurement and timing passes do no readback.
          function sample(left){
            const pixels=ctx.getImageData(left,bar,width,h).data;
            let n=0,lum=0,white=0;
            for(let y=2;y<h;y+=6)for(let x=3;x<width;x+=6){
              const k=(width*y+x)*4,l=.21*pixels[k]+.72*pixels[k+1]+.07*pixels[k+2];
              n++;lum+=l;if(l>=249)white++;
            }
            return {mean:lum/n,hot:100*white/n};
          }
          const current=sample(width);
          exposureTrace.push(["0.185.0","0.200.0","0.215.0","0.230.0","0.245.0"].includes(labels[1])?{t,...current,before:sample(0)}:{t,...current});
        }
        return surface.toDataURL(still?"image/png":"image/jpeg",.94).split(",")[1];
      };
      return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):"WebGL2";
    },{pages,labels:[prior,version]});
    check();
    // Keep an independent pre-warm result. Shader compilation and stationary
    // redraw drift must not be confused with an irreversible control change.
    const cold=await page.evaluate(t=>demos.map((d,i)=>{
      const c=views[i],gl=c.getContext("webgl2"),n=c.width*c.height*4;
      const bytes=()=>{const v=new Uint8Array(n);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,v);return v};
      d.seek(false,t);
      const first=bytes(),pose=JSON.stringify(d.state());
      for(let k=0;k<40;k++)d.seek(false,t);
      const last=bytes();
      if(JSON.stringify(d.state())!==pose)throw Error("Stationary replay changed state");
      let count=0,peak=0;
      for(let k=0;k<n;k++)if(first[k]!==last[k]){count++;peak=Math.max(peak,Math.abs(first[k]-last[k]))}
      return {count,peak};
    }),time);
    console.log("Stationary before and after 40 redraws",cold);
    const still=await page.evaluate(t=>drawPair(t,960,true),time);
    fs.writeFileSync(path.join(out,"pair.png"),Buffer.from(still,"base64"));
    const proof=await page.evaluate(({effect,time})=>{
      const d=demos[1],c=views[1],state=JSON.stringify(d.state());
      const controls=[...c.ownerDocument.querySelectorAll("#layers input")];
      const frame=c.toDataURL(),diff=views[0].toDataURL()!==frame;
      const tests=[],gl=c.getContext("webgl2");
      function pixels(){
        const data=new Uint8Array(c.width*c.height*4);
        gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,data);
        return data;
      }
      const reference=pixels();
      for(const name of effect.split(",")){
        const cb=controls.find(el=>el.name===name);
        if(!cb)throw Error("Missing control "+name);
        cb.click();const changed=c.toDataURL()!==frame;
        if(JSON.stringify(d.state())!==state)throw Error("Control drift");
        cb.click();const exact=c.toDataURL()===frame;
        if(!exact){
          const result=pixels(),detail={name,count:0,peak:0};
          for(let j=0;j<result.length;j++){
            const gap=Math.abs(result[j]-reference[j]);
            if(!gap)continue;
            detail.count++;
            if(gap>detail.peak){
              detail.peak=gap;detail.x=(j>>2)%c.width;detail.y=c.height-1-Math.floor((j>>2)/c.width);
            }
          }
          console.error("Pixel return mismatch "+JSON.stringify(detail));
        }
        tests.push([name,changed,exact]);
      }
      d.seek(true,time);const baseline=c.toDataURL();
      d.seek(false,time);d.seek(true,time);
      return {diff,tests,restored:baseline===c.toDataURL()&&JSON.stringify(d.state())===state};
    },{effect,time});
    console.log(device,prior,version,proof);
    assert.ok(proof.diff&&proof.restored&&proof.tests.every(row=>row[1]&&row[2]));check();
    const checkpoints={chase:[.4,2.6,4.9,5.75,6,6.25,7.35,7.7,7.95,8.4,9.1,9.8,10.2,12,13.8,14.25,14.7,16.7,19.25],rally:[5,8.1,9.5,10.4,11.24,12,12.8,16.7],coast:[.6,.86,1.5,2.55,3.9,5.8,6.5,7,7.7,9.1,11.5,17]};
    for(const t of checkpoints[scene]){
      if(t===time)continue;
      const frame=await page.evaluate(t=>drawPair(t,960,true),t);
      fs.writeFileSync(path.join(out,"at-"+t+".png"),Buffer.from(frame,"base64"));
    }
    if(effect==="splitTide,windEdge"||effect==="inletShape"||effect==="tideline"){
      const closest=await page.evaluate(()=>demos[1].game.closestBank);
      assert.ok(Number.isFinite(closest)&&closest>=43);console.log("Closest bank vertex",closest);
      fs.writeFileSync(path.join(out,"inlet.json"),JSON.stringify({closest}));
    }
    if((effect==="heatFinish"||effect==="lightBalance")&&scene!=="coast"){
      const ungraded=await page.evaluate(({scene,time})=>{
        const labels=scene==="rally"?["grade","blur"]:["film","motion"];
        const boxes=views.flatMap(v=>labels.map(k=>v.ownerDocument.querySelector('#layers input[name="'+k+'"]')));
        for(const b of boxes)b.click();
        const rgb=drawPair(time,960,true);
        for(const b of boxes)b.click();
        return rgb;
      },{scene,time});
      fs.writeFileSync(path.join(out,"ungraded.png"),Buffer.from(ungraded,"base64"));
    }
    if(["sheet","lightBalance"].includes(effect)&&scene==="chase"){
      for(const [i,mode] of ["scene","direct","transmission","clear"].entries()){
        const data=await page.evaluate(i=>{
          const d=demos[1];d.game.lightView(i);d.seek(false,6);
          const frame=views[1].toDataURL().split(",")[1];d.game.lightView(0);return frame;
        },i);
        fs.writeFileSync(path.join(out,mode+"-6.png"),Buffer.from(data,"base64"));
      }
      const attenuation=await page.evaluate(()=>[.4,4.9,6,16.7].map(t=>[t,...demos[1].game.lightStudy(t)]));
      fs.writeFileSync(path.join(out,"sun.json"),JSON.stringify(attenuation));
    }
    if(["inletShelter","shorePockets","shoreSeason","splitTide,windEdge","gullyShelter","apronRoots","forestBelt","forestPatches","shelter","succession","treeline","screenTrees"].includes(effect)){
      const areas=await page.evaluate(scene=>(scene==="coast"?[.6,1.5,2.55,3.9]:[2.6,6,7.95,9.8,16.7]).map(t=>
        [t,...demos.map((d,i)=>{
          d.seek(false,t);return views[i].ownerDocument.defaultView.measureGroves(true);
        })]),scene);
      fs.writeFileSync(path.join(out,"heights.json"),JSON.stringify(areas));
    }
    if(effect==="groves"){
      const samples=await page.evaluate(scene=>(scene==="coast"?[.6,1.5]:[2.6,6]).map(t=>{
        demos[1].seek(false,t);
        return {t,...views[1].ownerDocument.defaultView.measureGroves()};
      }),scene);
      fs.writeFileSync(path.join(out,"groves.json"),JSON.stringify(samples));
      check();
    }
    if(effect==="forms"||effect==="shelfLife"){
      for(const t of scene==="chase"?[.4,4.9,6,12,16.7]:[.6,.86,1.5]){
        const data=await page.evaluate(({t,scene})=>{
          demos[1].seek(false,t);return views[1].ownerDocument.defaultView.study("plants",scene);
        },{t,scene});
        fs.writeFileSync(path.join(out,"plants-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(["quaySteps","floorLife","entranceWalk","roomGroups","portWork","cornerBays","quayFinish","bayDepth","quayDoors","recessView","baySections","streetLinks"].includes(effect)){
      const results=await page.evaluate(allSteps=>{
        const d=demos[1],gl=views[1].getContext("webgl2"),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
        function read(t,z){
          d.game.frontStudy(z);d.seek(false,t);
          const image=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,image);
          return image;
        }
        const rows=[];
        try{
          const checkpoints=[2.55,3.9,5.8,6.5,7.7,9.1,11.5];
          if(allSteps){
            const seen=new Set();
            for(let k=0;k<480;k++){
              const t=k/24,cell=Math.floor(-d.game.pose(t).d*3.23/12);
              if(seen.has(cell))continue;
              seen.add(cell);checkpoints.push(t);
            }
          }
          for(const t of checkpoints){
            d.seek(false,t);
            const z=-d.game.pose(t).d*3.23;
            const cut=Math.floor(z/12)*12+6;
            for(const dir of [1,-1]){
              const a=read(t,cut-dir*.001),b=read(t,cut+dir*.001);
              let changed=0,peak=0,total=0;
              for(let j=0;j<a.length;j+=4){
                const gap=Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
                if(gap>1)changed++;
                peak=Math.max(peak,gap);total+=gap;
              }
              rows.push({t,cut,dir,changed,peak,total});
            }
          }
        }finally{d.game.frontStudy(undefined);d.seek(false,6.5)}
        return rows;
      },effect==="recessView"||["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect));
      fs.writeFileSync(path.join(out,"steps.json"),JSON.stringify(results));
      check();
    }
    if(["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect)||effect==="recessView"||effect==="baySections"||effect==="suiteLights"||effect==="movingGlass"||effect==="frontFinish"){
      const observations=await page.evaluate(()=>{
        const d=demos[1],gl=views[1].getContext("webgl2"),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
        function read(t,i){
          d.game.windowView(i);d.seek(false,t);
          const rgba=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
          return rgba;
        }
        return Array.from({length:34},(_,i)=>{
          const t=(58+i)/10;
          const base=read(t,3),image=read(t,0);
          let affected=0,peak=0;
          for(let j=0;j<image.length;j+=4){
            const gap=Math.max(...[0,1,2].map(k=>Math.abs(image[j+k]-base[j+k])));
            if(gap>1)affected++;
            peak=Math.max(gap,peak);
          }
          return {t,affected,peak,camera:d.state().camera};
        });
      });
      assert.ok(observations.some(s=>s.affected>0));
      fs.writeFileSync(path.join(out,"glass.json"),JSON.stringify(observations));
    }
    if(["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect)||effect==="wallFinish"||effect==="skinWear"){
      for(const t of (["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect)?[3.9,5.8,6.5]:[3.9,6.5]))for(const i of effect==="wallFinish"||["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect)?[4,5,6]:[4,5]){
        const data=await page.evaluate(({t,i})=>{
          const d=demos[1];d.game.windowView(i);
          try{d.seek(false,t);return views[1].toDataURL().split(",")[1]}
          finally{d.game.windowView(0)}
        },{t,i});
        const name=i===4?"roughness":i===6?"albedo":"normals";
        fs.writeFileSync(path.join(out,name+"-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="recessView"||["floorLife","roomGroups","cornerBays","bayDepth"].includes(effect)){
      const directions=await page.evaluate(()=>{
        const d=demos[1],v=views[1];
        function image(mode,offset){
          d.game.windowView(mode,offset);d.seek(false,6.5);return v.toDataURL();
        }
        try{
          return {roomsFixed:image(1,-.15)===image(1,.15),skyMoves:image(2,-.15)!==image(2,.15)};
        }finally{d.game.windowView(0)}
      });
      assert.ok(directions.roomsFixed&&directions.skyMoves);
      fs.writeFileSync(path.join(out,"directions.json"),JSON.stringify(directions));
    }
    if(["floorLife","roomGroups","cornerBays","bayDepth","recessView","baySections","suiteLights","closeGlass","movingGlass","frontFinish"].includes(effect)){
      for(const t of [3.9,5.8,6.5,7.7])for(const [i,mode] of ["combined","rooms","glints"].entries()){
        const data=await page.evaluate(({i,t})=>{
          const d=demos[1];d.game.windowView(i);d.seek(false,t);
          const frame=views[1].toDataURL().split(",")[1];d.game.windowView(0);return frame;
        },{i,t});
        fs.writeFileSync(path.join(out,mode+"-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="gullyShelter"||effect==="apronRoots"||effect==="forestBelt"||effect==="shelter"||effect==="riverFinish"||effect==="forestEdge"){
      // Identify strong green patches with and without understory at a fixed pose.
      for(const enabled of [true,false]){
        const frame=await page.evaluate(enabled=>{
          const box=views[1].ownerDocument.querySelector('#layers input[name="cover"]');
          if(!enabled)box.click();
          try{return drawPair(16.7,960,true)}finally{if(!enabled)box.click()}
        },enabled);
        fs.writeFileSync(path.join(out,enabled?"cover.png":"bare.png"),Buffer.from(frame,"base64"));
      }
    }
    if(effect==="rind"||effect==="driftBeds"||effect==="seepFoot"||effect==="faultFaces"||effect==="splashBand"||effect==="mineralStrike"||effect==="jointGrain"||effect==="chutes"||effect==="dipGrain"){
      // Change the direct key alone. Keep environment, sky and replay time fixed.
      const alternate=await page.evaluate(t=>{
        const restore=[];
        for(const d of demos){
          const world=d.game.world,old=world.onBeforeRender;
          const key=world.children.find(o=>o.isDirectionalLight);
          const start=key.position.clone();
          world.onBeforeRender=function(...args){
            old.apply(this,args);
            key.position.copy(key.target.position).add(start.clone()
              .set(1,.46,-.29).normalize().multiplyScalar(start.distanceTo(key.target.position)));
            key.updateMatrixWorld();
          };
          restore.push(()=>{world.onBeforeRender=old;key.position.copy(start);key.updateMatrixWorld()});
        }
        try{return drawPair(t,960,true)}finally{for(const undo of restore)undo()}
      },time);
      fs.writeFileSync(path.join(out,"crosslight.png"),Buffer.from(alternate,"base64"));
    }
    if(["rind","driftBeds","seepFoot","splitTide","faultFaces","splashBand","mineralStrike","jointGrain","surgePools","dipGrain","riverFinish","tideline","chutes","fabric","substrate","facies","runoff"].includes(effect.split(",")[0])){
      for(const t of new Set([.4,6,time]))for(const [i,channel] of ["lit","albedo","normal","roughness"].entries()){
        const data=await page.evaluate(({i,t})=>{
          const d=demos[1];d.game.stoneView(i);d.seek(false,t);
          const frame=views[1].toDataURL().split(",")[1];d.game.stoneView(0);return frame;
        },{i,t});
        fs.writeFileSync(path.join(out,channel+"-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="quaySteps"||effect==="entranceWalk"||effect==="portWork"||effect==="quayDoors"||effect==="quayFinish"){
      for(const t of [2.55,3.9,6.5,7.7,9.1,11.5])for(const i of [0,1]){
        const png=await page.evaluate(({t,i})=>{
          demos[i].seek(false,t);return views[i].ownerDocument.defaultView.study("paving","coast");
        },{t,i});
        fs.writeFileSync(path.join(out,"paving-"+t+"-"+i+".png"),Buffer.from(png,"base64"));
      }
    }
    if(effect==="splitTide,windEdge"){
      for(const feature of ["splitTide","windEdge"]){
        const data=await page.evaluate(feature=>{
          const c=views[1],box=c.ownerDocument.querySelector('#layers input[name="'+feature+'"]');
          box.click();
          try{demos[1].seek(false,.6);return c.toDataURL().split(",")[1]}
          finally{box.click()}
        },feature);
        fs.writeFileSync(path.join(out,"without-"+feature+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="driftBeds"){
      for(const [name,off] of [["original",["joinFin","blockBreak","driftBeds"]],
        ["geometry",["driftBeds"]],["material",["joinFin","blockBreak"]],["combined",[]]]){
        const bytes=await page.evaluate(({time,off})=>{
          const d=demos[1],canvas=views[1];
          const boxes=off.map(id=>canvas.ownerDocument.querySelector('#layers input[name="'+id+'"]'));
          for(const box of boxes)box.click();
          d.seek(false,time);
          const png=canvas.toDataURL().split(",")[1];
          for(const box of boxes)box.click();
          return png;
        },{time,off});
        fs.writeFileSync(path.join(out,name+".png"),Buffer.from(bytes,"base64"));
      }
    }
    if(effect==="inletShelter"||effect==="shorePockets"||effect==="shoreSeason"||effect==="shelter"||(["gullyShelter","apronRoots","forestPatches","forestBelt"].includes(effect)&&scene==="chase")){
      for(const t of scene==="coast"?[.86,1.5,3.9]:[2.6,6,6.25,7.7,7.95,9.8,12,14.25,16.7,19.25])for(const mode of ["grove","plants"])for(const i of [0,1]){
        const data=await page.evaluate(({t,mode,i,scene})=>{
          demos[i].seek(false,t);return views[i].ownerDocument.defaultView.study(mode,scene);
        },{t,mode,i,scene});
        fs.writeFileSync(path.join(out,mode+"-"+t+"-"+i+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="boughTips"&&scene==="chase"){
      const phases=await page.evaluate(()=>[0,6].map(t=>[false,true].map(k=>
        views[1].ownerDocument.defaultView.branchPass(true,k,t,true))));
      for(const pair of phases)for(const rows of pair){
        assert.equal(rows.length,97);
        assert.deepEqual(rows.slice(0,48),rows.slice(-48).reverse());
        assert.ok(rows.every(r=>r.colour[0]&&r.shadow[0]));
      }
      fs.writeFileSync(path.join(out,"branch-levels.json"),JSON.stringify(phases));
    }
    if(effect==="frayedTips"){
      const sweep=await page.evaluate(()=>[false,true].map(k=>views[1].ownerDocument.defaultView.branchPass(k)));
      for(const rows of sweep)assert.deepEqual(rows.slice(0,4),rows.slice(-4).reverse());
      fs.writeFileSync(path.join(out,"crown.json"),JSON.stringify(sweep));
    }
    if(effect==="frayedTips"||effect==="ledgeGrowth"){
      for(const t of [.4,4.9,5.75,6,6.25,7.7,16.7]){
        const data=await page.evaluate(t=>{
          demos[1].seek(false,t);return views[1].ownerDocument.defaultView.study("shelf","chase");
        },t);
        fs.writeFileSync(path.join(out,"shelf-"+t+".png"),Buffer.from(data,"base64"));
      }
      check();
    }
    if(effect==="seepFoot"){
      for(const t of [4.9,5.75,9.8,12,16.7])for(const mode of ["contactDepth","waterline"]){
        const shot=await page.evaluate(({t,mode})=>{
          demos[1].seek(false,t);return views[1].ownerDocument.defaultView.study(mode,"chase");
        },{t,mode});
        fs.writeFileSync(path.join(out,mode+"-"+t+".png"),Buffer.from(shot,"base64"));
      }
    }
    if(effect==="bankBudget"||effect==="sortedFoot"){
      for(const t of [.4,4.9,6,16.7])for(const i of [0,1]){
        const data=await page.evaluate(({i,t})=>{
          demos[i].seek(false,t);return views[i].ownerDocument.defaultView.study("debris","chase");
        },{i,t});
        fs.writeFileSync(path.join(out,"debris-"+t+"-"+i+".png"),Buffer.from(data,"base64"));
      }
      check();
    }
    if(["districtCuts","buriedStone","rearSaddle","splitCrown","blockShape","snowCatchment","spurLedges","bendWall","portCrests","faultFaces","rearRange","fallAprons","spurReturn","districtRise","drainage","plateScars","splitSpur","blockBreak","alpineFlow","courtyards","joinFin","skyBlocks","yards","surgePools","seaSteps","riverScarps","bankJoints","bankForms","cleavage","parcels","ribs","beacon","inletShape","faults","crests","benches","quarters","profile","districtForm","localStone"].includes(effect)){
      const targets=["surgePools","seaSteps","inletShape","localStone"].includes(effect)?(scene==="coast"?[.6,1.5]:[5,8.1]):scene==="chase"?[.4,4.9,6,16.7]:[2.55,6.5,9.1];
      if(effect==="faultFaces")targets.push(...(scene==="chase"?[7.35,7.7,14.25]:[.6,.86]));
      if(effect==="buriedStone")targets.splice(0,targets.length,8.1,12,12.8);
      if(effect==="snowCatchment")targets.splice(0,targets.length,...(scene==="rally"?[5,12.8]:[5.75,19.25]));
      if(effect==="rearRange"&&scene==="rally")targets.push(5,9.5);
      if(effect==="rearRange"||effect==="drainage")targets.push(...(scene==="rally"?[12.8]:scene==="coast"?[]:[12,19.25]));
      if(effect==="alpineFlow")targets.push(12,19.25);
      if(effect==="blockBreak"||effect==="plateScars")targets.push(5.75,6.25,7.7,12,14.25);
      if(effect==="rearSaddle")targets.splice(0,targets.length,13.8,14.25,14.7);
      if(effect==="splitCrown")targets.splice(0,targets.length,9.1,9.8,10.2);
      if(effect==="bendWall")targets.splice(0,targets.length,7.95,8.4,9.1,9.8);
      if(effect==="fallAprons")targets.push(7.95,9.8,14.25);
      if(effect==="spurLedges"||effect==="spurReturn"||effect==="joinFin"||effect==="splitSpur")targets.push(7.35,7.7,7.95,12);
      if(effect==="districtCuts")targets.splice(0,targets.length,2.55,3.9,5.8,9.1);
      if(effect==="blockShape")targets.splice(0,targets.length,3.9,5.8,9.1,11.5);
      if(effect==="portCrests")targets.push(3.9,5.8);
      if(effect==="districtRise")targets.push(5.8);
      if(effect==="districtRise"||effect==="courtyards")targets.push(3.9,7.7);
      if(effect==="parcels")targets.push(5.8);
      if(effect==="yards"||effect==="skyBlocks")targets.push(3.9,11.5);
      if(["crests","ribs","riverScarps","bankJoints","bankForms","cleavage"].includes(effect))targets.push(5.75,6.25,7.7,12);
      for(const t of targets)for(const mode of ["snowCatchment","spurLedges","bendWall","crests","ribs","riverScarps","bankJoints","bankForms","cleavage","rearRange","fallAprons","spurReturn","drainage","plateScars","splitSpur","joinFin","blockBreak","alpineFlow"].includes(effect)?["clay","outline","depth",...(effect==="bankJoints"?["debris"]:[])]:["clay","outline"]){
        for(const i of [0,1]){
          const data=await page.evaluate(({i,t,mode,scene})=>{
            demos[i].seek(false,t);return views[i].ownerDocument.defaultView.study(mode,scene);
          },{i,t,mode,scene});
          fs.writeFileSync(path.join(out,mode+"-"+t+"-"+i+".png"),Buffer.from(data,"base64"));
        }
      }
    }
    if(["portCrests","districtRise","courtyards","parcels","beacon","districtForm"].includes(effect)){
      // Fixed shuffle without district names, identical upper frame crop at all three poses.
      const sheet=await page.evaluate(async()=>{
        const canvas=document.createElement("canvas");canvas.width=960;canvas.height=3*218;
        const ctx=canvas.getContext("2d");ctx.fillStyle="#0a1723";ctx.fillRect(0,0,960,654);
        for(const [i,t] of [9.1,2.55,6.5].entries()){
          demos[1].seek(false,t);
          const im=new Image();
          im.src="data:image/png;base64,"+views[1].ownerDocument.defaultView.study("clay","coast");
          await im.decode();
          ctx.drawImage(im,0,0,im.width,im.height/3,0,218*i,960,180);
          ctx.fillStyle="#e6f2f8";ctx.font="bold 18px system-ui";
          ctx.fillText("ABC"[i],18,218*i+205);
        }
        return canvas.toDataURL().split(",")[1];
      });
      fs.writeFileSync(path.join(out,"review.png"),Buffer.from(sheet,"base64"));
    }
    if(effect==="footSilt"||effect==="splashBand"||["channelReturn","bankCurrent","crossSwell"].includes(effect)){
      const controls=scene==="chase"?["river"]:["reflections"];
      const picks=scene==="chase"?(effect==="footSilt"?[8.4,14.25,16.7]:[7.95,16.7]):["channelReturn","bankCurrent","crossSwell"].includes(effect)?(effect==="channelReturn"?[6.5,7,17]:[6.5,17]):[.6,.86,1.5];
      for(const t of picks)for(const feature of controls){
        const data=await page.evaluate(({t,feature})=>{
          const box=views[1].ownerDocument.querySelector('#layers input[name="'+feature+'"]');
          box.click();try{demos[1].seek(false,t);return views[1].toDataURL().split(",")[1]}finally{box.click()}
        },{t,feature});
        fs.writeFileSync(path.join(out,"without-"+feature+"-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(effect==="wearZones"&&scene==="chase"){
      for(const t of [2.6,14.25]){
        const data=await page.evaluate(t=>{
          const box=views[1].ownerDocument.querySelector('#layers input[name="film"]');
          box.click();try{demos[1].seek(false,t);return views[1].toDataURL().split(",")[1]}finally{box.click()}
        },t);
        fs.writeFileSync(path.join(out,"without-film-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(["openFir","fineFir","needleFans"].includes(effect)||effect==="linkedSun"||effect==="sunAir"){
      const picks=["openFir","fineFir","needleFans"].includes(effect)?[5,8.1,11.24]:scene==="chase"?[6,14.25]:scene==="coast"?[11.5]:[5,12.8,16.7];
      const controls=["openFir","fineFir","needleFans"].includes(effect)?["shadows","blur","boughs"]:scene==="chase"?["air","mist","motion"]:scene==="coast"?["sheet"]:["shadows","spray","blur"];
      for(const t of picks)for(const feature of controls){
        const data=await page.evaluate(({t,feature})=>{
          const box=views[1].ownerDocument.querySelector('#layers input[name="'+feature+'"]');
          box.click();try{demos[1].seek(false,t);return views[1].toDataURL().split(",")[1]}finally{box.click()}
        },{t,feature});
        fs.writeFileSync(path.join(out,"without-"+feature+"-"+t+".png"),Buffer.from(data,"base64"));
      }
    }
    if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)){
      for(const t of [8.1,9.5,10.4,11.24,12.8]){
        const png=await page.evaluate(t=>{
          const v=views[1],box=v.ownerDocument.querySelector('#layers input[name="blur"]');
          box.click();try{demos[1].seek(false,t);return v.toDataURL().split(",")[1]}finally{box.click()}
        },t);
        fs.writeFileSync(path.join(out,"sharp-"+t+".png"),Buffer.from(png,"base64"));
      }
    }
    if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)||effect==="rutGlaze"){
      for(const t of [8.1,9.5,10.4,11.24,12,12.8]){
        const png=await page.evaluate(t=>{
          const v=views[1],box=v.ownerDocument.querySelector('#layers input[name="spray"]');
          box.click();try{demos[1].seek(false,t);return v.toDataURL().split(",")[1]}finally{box.click()}
        },t);
        fs.writeFileSync(path.join(out,"dry-"+t+".png"),Buffer.from(png,"base64"));
      }
    }
    if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)||effect==="rutGlaze"||effect==="blackIce"||effect==="floeRelief"){
      for(const t of [8.1,9.5,10.4,11.24,12,12.8]){
        const image=await page.evaluate(t=>{
          const v=views[1],d=demos[1],b=v.ownerDocument.querySelector('#layers input[name="reflection"]');
          d.seek(false,t);b.click();const frame=v.toDataURL().split(",")[1];b.click();
          return frame;
        },t);
        fs.writeFileSync(path.join(out,"matte-"+t+".png"),Buffer.from(image,"base64"));
      }
    }
    if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)||effect==="rutGlaze"||effect==="contactWake"||effect==="treadBreak"||effect==="floeRelief"){
      // Run the same live inputs on both builds in a single browser task.
      // Pause synchronously so requestAnimationFrame cannot add an extra step.
      for(const [name,keys,settle] of [["coast",[],0],["brake",["ArrowDown"],0],
        ["slip",["ArrowRight"],0],["settled",["ArrowRight"],50]]){
        const result=await page.evaluate(({keys,settle})=>{
          for(const [i,d] of demos.entries()){
            const doc=views[i].ownerDocument;
            doc.getElementById("drive").click();doc.getElementById("play").click();
            const free=new Set(),press=new Set(keys);
            for(let j=0;j<600+settle;j++)d.game.step(1/60,j>=580&&j<600?press:free);
          }
          const stamp=demos[0].game.player().t;
          const image=drawPair(stamp,960,true),pose=demos[1].game.player();
          const result={image,speed:pose.speed,slip:pose.slip,contacts:pose.contacts};
          for(const c of views)c.ownerDocument.getElementById("drive").click();
          return result;
        },{keys,settle});
        assert.equal(result.contacts,0);
        console.log(name,result.speed,result.slip);
        fs.writeFileSync(path.join(out,"wheel-"+name+".png"),Buffer.from(result.image,"base64"));
      }
      check();
    }
    if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)||effect==="rutGlaze"||effect==="pressedIce"||effect==="treadBreak"||effect==="floeRelief"){
      for(const t of [8.1,9.5,10.4]){
        const channel=await page.evaluate(t=>drawPair(t,960,true,"roughness"),t);
        fs.writeFileSync(path.join(out,"roughness-"+t+".png"),Buffer.from(channel,"base64"));
        if(["iceVeil","calmIce","brokenGlaze","icePores"].includes(effect)||effect==="rutGlaze"||effect==="floeRelief"){
          const normal=await page.evaluate(t=>drawPair(t,960,true,"roadNormal"),t);
          fs.writeFileSync(path.join(out,"normal-"+t+".png"),Buffer.from(normal,"base64"));
        }
      }
      check();
    }
    if(effect==="leeCaps,firGaps"){
      // These masks show the pixels affected by each switch, including
      // secondary lighting. A one-level rounding change is excluded.
      const impact=[];
      for(const t of [8.1,12]){
        const measured=await page.evaluate(t=>{
          const view=views[1],d=demos[1],canvas=document.createElement("canvas");
          canvas.width=view.width;canvas.height=view.height;
          const ctx=canvas.getContext("2d",{willReadFrequently:true});
          const frame=()=>{
            d.seek(false,t);ctx.drawImage(view,0,0);
            return ctx.getImageData(0,0,canvas.width,canvas.height);
          };
          const ref=frame().data,out=[];
          for(const feature of ["firGaps","leeCaps","contactWake","shadows"]){
            const c=view.ownerDocument.querySelector('#layers input[name="'+feature+'"]');
            if(!c?.checked)throw Error("Missing active switch "+feature);
            c.click();
            let mask;
            try{mask=frame()}finally{c.click()}
            const a=mask.data;
            let count=0;
            for(let k=0;k<a.length;k+=4){
              const lit=Math.max(Math.abs(a[k]-ref[k]),Math.abs(a[k+1]-ref[k+1]),Math.abs(a[k+2]-ref[k+2]))>1;
              if(lit)count++;
              a[k]=a[k+1]=a[k+2]=lit?255:0;a[k+3]=255;
            }
            ctx.putImageData(mask,0,0);
            out.push({t,feature,count,png:canvas.toDataURL().split(",")[1]});
          }
          return out;
        },t);
        for(const {png,...row} of measured){
          impact.push(row);
          fs.writeFileSync(path.join(out,"mask-"+row.feature+"-"+t+".png"),Buffer.from(png,"base64"));
        }
      }
      fs.writeFileSync(path.join(out,"impact.json"),JSON.stringify(impact));
      for(const t of [5,8.1,10.4,12,12.8])for(const feature of ["firGaps","leeCaps","shadows"]){
        const png=await page.evaluate(({feature,t})=>{
          const view=views[1],c=view.ownerDocument.querySelector('#layers input[name="'+feature+'"]');
          c.click();try{demos[1].seek(false,t);return view.toDataURL().split(",")[1]}finally{c.click()}
        },{feature,t});
        fs.writeFileSync(path.join(out,"without-"+feature+"-"+t+".png"),Buffer.from(png,"base64"));
      }
    }
    if(["icePores","brokenGlaze","calmIce","needleFans","fineFir","openFir","iceVeil","boughTips","rutGlaze","leeCaps,firGaps","floeRelief","frostShelves","treadBreak","cutBanks","ridgeCrowns","sprayDepth","contactWake","pressedIce","snowLoad","skirts","windDetail","spindrift","tips"].includes(effect)){
      for(const t of scene==="chase"?[.4,2.6,4.9,6]:[5,8.1,10.4,12,12.8]){
        const still=await page.evaluate(({scene,t})=>{
          const boxes=views.map(v=>v.ownerDocument.querySelector('#layers input[name="'+(scene==="rally"?"blur":"motion")+'"]'));
          for(const b of boxes)b.click();
          const image=drawPair(t,960,true);
          for(const b of boxes)b.click();
          return image;
        },{scene,t});
        fs.writeFileSync(path.join(out,"sharp-"+t+".png"),Buffer.from(still,"base64"));
      }
    }
    const returns=await page.evaluate(()=>{
      const d=demos[1],c=views[1];
      const get=()=>{d.seek(false,7);return [JSON.stringify(d.state()),c.toDataURL()]};
      const bytes=()=>{
        const gl=c.getContext("webgl2"),v=new Uint8Array(c.width*c.height*4);
        gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,v);
        return v;
      };
      const [state,ref]=get(),first=bytes();
      return [4.9,13,16.7].map(t=>{
        d.seek(true,7);d.seek(false,t);
        const [next,px]=get();
        if(next!==state)throw Error("Return drift at "+t);
        const v=bytes();let count=0,peak=0;
        for(let k=0;k<v.length;k++)if(v[k]!==first[k]){
          count++;peak=Math.max(peak,Math.abs(v[k]-first[k]));
        }
        return {from:t,exact:px===ref&&!count,count,peak};
      });
    });
    console.log("Return to 7 s",returns);check();
    // A motion-only comparison has no performance samples. Save the
    // independent pose and framebuffer checks alongside it for review.
    if(["--motion","--still"].includes(process.argv[8])){
      const report={scene,base,prior,version,time,cold,returns,proof,device,browser:browser.version()};
      fs.writeFileSync(path.join(out,"metrics.json"),JSON.stringify(report,null,2));
    }
    if(process.argv[8]==="--still"){
      console.log("Verified still only",scene,time);
      return;
    }
    if(process.argv[8]!=="--motion"){
    const geometry=await page.evaluate(t=>demos.map((d,i)=>{
      d.seek(true,t);d.seek(false,t);
      const {calls,triangles}=d.stats();return {calls,triangles,textureMiB:views[i].ownerDocument.defaultView.textureMiB()};
    }),time);
    console.log("Draws and geometry",geometry);
    const samples=[[],[]];
    for(const i of process.argv[8]==="--secondary"?[]:[0,1,1,0,0,1]){
      const startCPU=cpu();
      const row=await page.evaluate(async i=>{
        const d=demos[i],tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
        let prev=await tick(),start=prev;
        const times=[];
        for(const duration of [2000,20000]){
          start=prev;
          while(prev-start<duration){
            if(document.hidden)throw Error("Page hidden");
            d.seek(false,(prev-start)/1000);
            const now=await tick();if(now<=prev)throw Error("Non-monotonic clock");
            if(duration===20000)times.push(now-prev);
            prev=now;
          }
        }
        times.sort((a,b)=>a-b);
        const n=times.length;
        return {intervals:n,median:(times[(n-1)>>1]+times[n>>1])/2,p95:times[Math.ceil(.95*n)-1],
          missed:times.filter(t=>t>1000/60).length};
      },i);
      const endCPU=cpu(),duration=endCPU.total-startCPU.total;
      if(duration>0)row.cpuBusyPct=Math.round(1000*(1-(endCPU.idle-startCPU.idle)/duration))/10;
      console.log(i?"after":"before",row);samples[i].push(row);check();
    }
    const runs=samples.map(group=>[...group].sort((a,b)=>a.p95-b.p95)[1]);
    // Keep the primary timing pairs isolated. Exercise every other tier along the full route.
    const tiers=await page.evaluate(async time=>{
      const d=demos[1],doc=views[1].ownerDocument,select=doc.getElementById("tier"),rows=[];
      const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      d.seek(false,time);const reference=JSON.stringify(d.state());
      for(const level of ["low","medium","high","ultra"]){
        select.value=level;d.seek(false,time);
        if(JSON.stringify(d.state())!==reference)throw Error("Preset changed state");
        const {calls,triangles}=d.stats(),values=[];
        let prev=await tick();
        for(const span of [1000,4000]){
          const begin=prev;
          while(prev-begin<span){
            d.seek(false,20*(prev-begin)/span);
            const next=await tick();
            if(span===4000)values.push(next-prev);
            prev=next;
          }
        }
        values.sort((a,b)=>a-b);
        rows.push({level,calls,triangles,frames:values.length,p95:values[Math.ceil(.95*values.length)-1]});
      }
      select.value="high";d.seek(false,time);
      return rows;
    },time);
    check();
    const support=await page.evaluate(()=>demos[1].game.support);
    if(support?.fan){
      const {tested,unsupported,stacks,minOffset}=support.fan;
      assert.ok(tested>0&&stacks>0&&minOffset>=22);assert.equal(unsupported,0);
    }
    if(support?.feet?.slabs){
      const f=support.feet;
      assert.equal(f.unsupported,0);assert.ok(f.tested>=f.slabs);
      const route=await page.evaluate(()=>[4.9,9.8,16.7].map(t=>[t,demos[1].game.pose(t).d*4.5]));
      f.windows=route.map(([time,d])=>{
        const rows=f.stations.filter(([s])=>s>=d&&s<d+125);
        return {time,station:d,count:rows.length,min:Math.min(...rows.map(v=>v[1])),max:Math.max(...rows.map(v=>v[2]))};
      });
      delete f.stations;
    }
    if(support){assert.equal(support.gaps,0);assert.ok(support.maxError<.00001&&support.blocks>0)}
    const roots=await page.evaluate(t=>{
      const d=demos[1];d.seek(false,t);
      if(d.game.census)return {...d.game.roots,...d.game.census()};
      return d.game.roots;
    },time);
    if(roots){assert.equal(roots.water+roots.steep+roots.road,0);assert.ok(roots.grass+roots.brush+roots.moss>0)}
      const auto=await page.evaluate(async()=>{
        const window=views[1].ownerDocument.defaultView,document=window.document;
        const d=window.demo,select=document.getElementById("tier"),button=document.getElementById("play");
        select.value="auto";select.dispatchEvent(new Event("change"));d.seek(false,6);
        const state=d.state(),tick=()=>new Promise(resolve=>requestAnimationFrame(resolve)),levels={};
        let last=await tick();button.click();
        const samples=[];
        for(const duration of [2000,20000]){
          const start=last;
          while(last-start<duration){
            if(document.hidden)throw Error("Auto replay lost focus");
            const now=await tick();
            if(duration===20000){
              const tier=document.getElementById("mode").textContent.split(" · ").at(-1);
              levels[tier]=(levels[tier]||0)+1;
              samples.push(now-last);
            }
            last=now;
          }
        }
        button.click();d.seek(false,6);
        if(JSON.stringify(d.state())!==JSON.stringify(state))throw Error("Auto changed the state");
        samples.sort((a,b)=>a-b);
        const n=samples.length;
        return {level:"auto",levels,intervals:n,median:+samples[n>>1].toFixed(1),
          p95:+samples[Math.ceil(.95*n)-1].toFixed(1),missed:samples.filter(ms=>ms>1000/60).length};
      });
      assert.ok(Object.keys(auto.levels).every(k=>["high","medium","low"].includes(k)));
      check();console.log(auto);
      await page.evaluate(()=>{
        const menu=views[1].ownerDocument.getElementById("tier");
        menu.value="high";menu.dispatchEvent(new Event("change"));
      });
    const report={cold,auto,roots,support,returns,samples,tiers,scene,base,prior,version,time,browser:browser.version(),device,proof,runs,geometry};
    fs.writeFileSync(path.join(out,"metrics.json"),JSON.stringify(report,null,2));
    if(process.argv[8]==="--secondary"&&Number(version.split(".")[1])<99)return;
    }
    const movie=path.join(out,"comparison.mp4");
    encoder=cp.spawn(ff,["-loglevel","error","-f","image2pipe","-framerate","24","-c:v","mjpeg","-i","pipe:0",
      "-an","-c:v","libx264","-preset","veryfast","-threads","4","-profile:v","high","-pix_fmt","yuv420p",
      "-crf","20","-maxrate","2900k","-bufsize","4400k","-movflags","+faststart",movie],{stdio:["pipe","ignore","inherit"]});
    const done=once(encoder,"close");
    for(let i=0;i<480;i+=8){
      const frames=await page.evaluate(i=>Array.from({length:8},(_,j)=>drawPair((i+j)/24,640,false)),i);
      for(const f of frames)if(!encoder.stdin.write(Buffer.from(f,"base64")))await once(encoder.stdin,"drain");
      check();
    }
    encoder.stdin.end();assert.equal((await done)[0],0);encoder=null;
    const log=cp.execFileSync(ff,["-v","error","-xerror","-i",movie,"-progress","pipe:1","-f","null","-"],{encoding:"utf8"});
    assert.match(log,/frame=480\s/);assert.match(log,/out_time=00:00:20\.000000/);
    if(["0.94.0","0.109.0","0.124.0","0.185.0","0.200.0","0.215.0","0.230.0","0.245.0"].includes(version))fs.writeFileSync(path.join(out,"trace.json"),
      JSON.stringify(await page.evaluate(()=>exposureTrace)));
    const input=await page.evaluate(()=>{
      const d=demos[1],p=d.game.player();d.game.reset();
      for(let i=0;i<30;i++)d.game.step(1/60,new Set(["ArrowRight"]));
      return d.game.player().x>0&&p!==d.game.player();
    });
    assert.ok(input);check();console.log("480 matched frames, 20 s decoded",fs.statSync(movie).size);
    fs.writeFileSync(path.join(out,"passed.txt"),"Verified\n");
  }finally{encoder?.kill();await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
