// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import {Reflector} from "three/addons/objects/Reflector.js";
import {HDRLoader} from "three/addons/loaders/HDRLoader.js";
import {makeReal} from "../../skills/folkex-blender-studio/scripts/make-real.mjs";
import {outdoorLayers,noiseField} from "../../skills/folkex-blender-studio/scripts/outdoor.mjs";
import {surfacePass} from "../../skills/folkex-blender-studio/scripts/physical.mjs";
import {flightEffects} from "../../skills/folkex-blender-studio/scripts/flight-effects.mjs";
import {aircraft} from "./plane.mjs";

import {valley,cloudPass} from "../../skills/folkex-blender-studio/scripts/valley.mjs";
import {skimPosition,skimCamera} from "./skim.mjs";
import {radiance} from "../../skills/folkex-blender-studio/scripts/radiance.mjs";
import {rayWater} from "../../skills/folkex-blender-studio/scripts/ray_water.mjs";
import {wakeSpray} from "../../skills/folkex-blender-studio/scripts/spray.mjs";
let spray=null;
const traced=typeof FOLKEX_TRACE!=="undefined";
const lighting=typeof FOLKEX_LIGHT!=="undefined";
let illuminate=null;
const skim=typeof FOLKEX_SKIM!=="undefined"&&FOLKEX_SKIM;
const weather=typeof FOLKEX_VALLEY!=="undefined"?valley(T,FOLKEX_VALLEY,skim):null;
let lowCloud=null,interaction=true;
if(weather){
  window.applyWave=weather.update;
  window.interaction=enabled=>{interaction=!!enabled;};
}
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,16/9,.5,15400);
renderer.setSize(1280,720);
document.querySelector("#view").append(renderer.domElement);
scene.background=new T.Color(0xaccde4);
const direction=[-.27,.155,-1];
// Optional local-only, sun-bearing Radiance HDR. Preserve the true solar elevation.
function usePanorama(base64) {
  const bytes=Uint8Array.from(atob(base64),ch=>ch.charCodeAt(0));
  const {data,width,height}=new HDRLoader().setDataType(T.FloatType).parse(bytes.buffer);
  if(width!==2*height) throw new Error("Use a 2:1 equirectangular Radiance sky");
  let bright=-1,idx=0;
  const sky=[];
  for(let j=0;j<width*height*2;j+=4){
    const y=data[j]*.2126+data[j+1]*.7152+data[j+2]*.0722;
    if(y>bright){idx=j/4; bright=y;}
    if(j%64===0)sky.push(y);
  }
  sky.sort((a,b)=>a-b);
  const mid=sky[sky.length>>1];
  if(!mid || bright<mid*16) throw new Error("Check sky orientation. A distinct sun is required.");
  const elevation=Math.PI*(.5-(Math.floor(idx/width)+.5)/height);
  const azimuth=Math.PI*2*((idx%width+.5)/width-.5);
  direction[1]=Math.tan(elevation)*Math.hypot(direction[0],direction[2]);
  const texture=new T.DataTexture(data,width,height,T.RGBAFormat,T.FloatType);
  texture.flipY=true;
  texture.wrapS=T.RepeatWrapping;
  texture.minFilter=texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return {texture,rotation:azimuth-Math.atan2(direction[2],direction[0]),brightness:.112/mid};
}
const panorama=typeof FOLKEX_SKY!=="undefined" ? usePanorama(FOLKEX_SKY) : null;
const outside=outdoorLayers(T,{direction,cover:.47,altitude:2580,Reflector,panorama,
  water:{span:22200,resolution:1024,chop:.94}});
const plain=new T.Mesh(new T.PlaneGeometry(22200,22200),new T.MeshStandardMaterial({color:0x346578}));
plain.rotation.x=-Math.PI/2;
const fill=new T.HemisphereLight(0xffffff,0xbfd4e0,2.3);
scene.add(plain,fill,outside.sky,outside.lake);

import {baseHeight,channel,noise,rnd} from "./inlet.mjs";
function terrain(x,z){
  const original=baseHeight(x,z);
  return weather?weather.terrain(x,z,original):original;
}
// The existing height function is the only bathymetry source. Do not infer water from color.
function channelDepth(){
  const w=512,h=1024,bounds=[-640,-4120,1280,4550],bytes=new Uint8Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const x=bounds[0]+(i+.5)/w*bounds[2],z=bounds[1]+(j+.5)/h*bounds[3];
    bytes[i+j*w]=Math.round(255*Math.max(0,Math.min(1,-terrain(x,z)/16)));
  }
  const texture=new T.DataTexture(bytes,w,h,T.RedFormat);
  texture.magFilter=texture.minFilter=T.LinearFilter;texture.needsUpdate=true;
  return {texture,bounds,range:16};
}
let climate=null;
function studioSky(){
  if(!climate){
    climate=outdoorLayers(T,{direction,cover:.49,altitude:920,Reflector,panorama,cloudSteps:64,
      water:{span:22200,resolution:1024,chop:.94,segments:512,focus:[0,-1120],
        color:0x093646,bed:channelDepth()}});
    if(weather){
      weather.couple(climate);
      if(lighting)illuminate=radiance(T,climate,detailed,FOLKEX_LIGHT);
      if(traced)window.traceInfo=rayWater(T,climate.lake,ship,FOLKEX_TRACE);
      if(typeof FOLKEX_SPRAY!=="undefined"){
        spray=wakeSpray(T,FOLKEX_SPRAY,climate.lake.material.uniforms.uGather.value);
        scene.add(spray.points);translucent.push(spray.points);
      }
      lowCloud=cloudPass(T,renderer,scene,camera,weather.mist,skim,lighting);
    }
    scene.add(climate.sky,climate.lake);
  }
  return climate;
}
function ridgeMesh(){
  const cols=494,rows=640;
  const geo=new T.PlaneGeometry(1,1,cols,rows);
  const pos=geo.attributes.position, light=[];
  for(let r=0;r<=rows;r++) {
    const f=r/rows,z=760-2700*f-6100*f**3;
    for(let c=0;c<=cols;c++) {
      const k=c/cols*2-1,x=k*(675+4350*k*k);
      const y=terrain(x,z);
      const distance=Math.min(1,Math.abs(x-channel(z))/390);
      light.push(.47+.53*noise(x*.003-1.5,z*.003)*distance);
      pos.setXYZ(c+(cols+1)*r,x,y,z);
    }
  }
  const index=geo.index.array;
  // PlaneGeometry normally lies in XY. Reverse the winding for an upward surface.
  for(let i=0;i<index.length;i+=3) [index[i+1],index[i+2]]=[index[i+2],index[i+1]];
  geo.setAttribute("occlusion",new T.Float32BufferAttribute(light,1));
  geo.computeVertexNormals();
  return geo;
}
const geometry=ridgeMesh();
const ridge=new T.Mesh(geometry,new T.MeshStandardMaterial({color:0x899199}));
const detailed=new T.Mesh(geometry,new T.ShaderMaterial({
  uniforms:{physical:{value:false},field:{value:noiseField(T,132)},sun:{value:new T.Vector3().fromArray(direction).normalize()}},
  vertexShader:`
    attribute float occlusion;
    varying float ao;
    varying vec3 wp,norm;
    void main(){
      wp=position; norm=normal; ao=occlusion;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    varying float ao;
    varying vec3 wp,norm;
    uniform bool physical;
    uniform sampler2D field;
    uniform vec3 sun;
    vec3 grain(vec2 p){return texture2D(field,p/256.).rgb;}
    vec3 detail(vec2 p) {
      vec3 h=vec3(0.); float a=.48;
      for(int i=0;i<6;i++){
        h+=grain(p)*a; a*=.53;
        p=mat2(1.77,.92,-.92,1.77)*p;
      }
      return h;
    }
    void main(){
      vec3 d=wp-cameraPosition;
      float dist=length(d),height=wp.y;
      vec3 v=d/dist;
      vec3 a=detail((wp.xz+vec2(.35,.9)*height)*.153);
      vec3 b=detail(vec2(wp.x+wp.z*.57,wp.y*.78)*.042);
      vec3 n=normalize(norm+vec3(a.x-.5,.65*(b.r-.5),a.y-.5)*.97);
      float slope=n.y;
      float snow=smoothstep(0.,.16,slope+height*.0028+.55*b.y+.28*a.z-1.46);
      float forest=(1.-smoothstep(32.,265.,height+120.*(a.y-.5)))*smoothstep(.31,.79,slope);
      vec3 stone=mix(vec3(.018,.028,.043),vec3(.35,.332,.315),smoothstep(.25,.73,a.b))*(.42+b.x);
      vec3 albedo=mix(stone,vec3(.025,.08,.059)*(.24+a.g*1.2),forest);
      albedo=mix(albedo,vec3(.85,.91,.98),snow);
      float diffuse=max(0.,dot(n,sun));
      float gully=smoothstep(.245,.67,detail(wp.xz*.011+wp.y*.003).r-.03+.18*(a.r-.5));
      float strip=sin(wp.y*.28+7.*b.x+6.*a.y);
      float shore=exp(-height*.33);
      albedo*=1.-.54*shore;
      albedo*=mix(.32,1.,gully)*(.905+.095*strip);
      float light=pow(max(.01,slope*.5+.5),1.6);
      vec3 col=albedo*(ao*light*vec3(.44,.65,1.)+diffuse*vec3(2.83,1.6,.85)*smoothstep(.22,.6,b.g+.1));
      if(physical){
        // A rough dielectric lobe on rock and snow, with a smoother wet band at the shore.
        float wet=(1.-smoothstep(.8,8.,height))*(1.-snow);
        float rough=mix(mix(.67+.19*a.g,.86,snow),.21,wet);
        vec3 V=-v, H=normalize(V+sun);
        float nv=max(.001,dot(n,V)), nh=max(.0,dot(n,H)), vh=max(.0,dot(V,H));
        float alpha2=pow(rough,4.);
        float D=alpha2/(3.14159*pow(nh*nh*(alpha2-1.)+1.,2.));
        float k=(rough+1.)*(rough+1.)/8.;
        float G=nv/(nv*(1.-k)+k)*diffuse/(diffuse*(1.-k)+k);
        float f0=mix(.043,.020,wet);
        float F=f0+(1.-f0)*pow(1.-vh,5.);
        float spec=D*G*F/max(.005,4.*nv*diffuse);
        vec3 direct=vec3(3.05,1.85,.96)*smoothstep(.23,.60,b.g+.115);
        vec3 ambient=light*ao*vec3(.38,.59,.91);
        float frost=pow(max(0.,dot(V,-sun)),5.)*snow*.067;
        col=albedo*ambient+direct*(albedo*(1.-F)*diffuse+spec*diffuse+frost);
      }
      float horizon=pow(max(0.,dot(v,sun)),9.);
      vec3 air=vec3(.214,.32,.485)+vec3(.445,.152,.054)*horizon;
      float fog=1.-exp(-dist*(.000194+.00016*exp(-max(0.,height)/72.)));
      col=mix(col,air,fog);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}));
detailed.visible=false;
scene.add(ridge,detailed);
// Vary branch density at the silhouette. Apply the same distance law as the shore.
const trees=new T.InstancedMesh(new T.ConeGeometry(1,1,6,1,true),new T.ShaderMaterial({
  uniforms:{sun:{value:new T.Vector3().fromArray(direction).normalize()}},
  vertexShader:`
    varying vec3 q,wp;
    void main(){
      q=position;
      wp=(instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
  fragmentShader:`
    varying vec3 q,wp;
    uniform vec3 sun;
    void main(){
      vec3 d=wp-cameraPosition;
      float dist=length(d);
      float tip=q.y+.5;
      float twig=sin(51.*q.y+6.*q.x-2.*q.z);
      if(tip<.2 || (twig<-.55 && abs(q.x)>.38*(1.-tip))) discard;
      vec3 leaf=vec3(.028,.073,.064)*(.41+tip*tip*.56+.15*twig);
      float horizon=pow(max(0.,dot(d/dist,sun)),9.);
      vec3 air=vec3(.214,.32,.485)+vec3(.445,.152,.054)*horizon;
      float fog=1.-exp(-dist*(.000194+.00016*exp(-max(0.,wp.y)/72.)));
      gl_FragColor=vec4(mix(leaf,air,fog),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}),48000);
const matrix=new T.Object3D();
let cursor=0;
for(let i=0;i<65000 && cursor<48000;i++){
  const z=350-4400*rnd[i], x=channel(z)+(i%2?1:-1)*(183+590*rnd[(i+333)&65535]);
  const y=terrain(x,z);
  if(y<4||y>202||noise(x*.014,z*.012)<.32||Math.abs(terrain(x+4,z)-y)>5)continue;
  const scale=5+8*rnd[(i+853)&65535];
  matrix.position.set(x,y+scale*.15,z);
  matrix.scale.set(scale*.231,scale,scale*.231);
  matrix.updateMatrix();
  trees.setMatrixAt(cursor++,matrix.matrix);
}
trees.count=cursor;
trees.visible=false;
trees.userData.folkexSkip=true;
scene.add(trees);
const probe=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType});
const sensor=new T.CubeCamera(2,16000,probe);
const ship=aircraft(),translucent=[];
ship.traverse(o=>{if(o.isMesh&&o.material?.transparent)translucent.push(o)});
scene.add(ship);
function path(t){
  if(skim)return skimPosition(T,t);
  const z=-80-t*102;
  return new T.Vector3(72*Math.sin(t*.425),104+18*Math.sin(t*.49),z);
}
let pass,finish,flight,air;
const targetPose=new T.Object3D();
function aircraftAt(t,target){
  const here=path(t),head=path(t+.01).sub(here).normalize();
  const bank=.397*Math.sin(.68*t+.23);
  target.position.copy(here);
  target.rotation.set(.03,-Math.atan2(head.x,-head.z),bank,"YXZ");
  return {here,head,bank};
}
function samplePose(t,dest){
  aircraftAt(t,targetPose);
  targetPose.updateMatrix();
  dest.copy(targetPose.matrix);
}
function motionPass(){
  return flight??=flightEffects(T,{renderer,scene,camera,poseAt:samplePose,
    nozzles:[-1,1].map(s=>new T.Vector3(s*.96,0,4.974)),
    tips:[-1,1].map(s=>new T.Vector3(s*6.81,.255,3.39))});
}
function mode(quality="high",effects={}){
  const coupled=quality==="airflow";
  air=coupled||quality==="flight"?{
    angle:effects.blur===false?0:195,samples:effects.samples??5,heat:effects.heat===false?0:1.45,
    shake:effects.shake===false?0:1,vapor:effects.vapor===false?0:1,
    airflow:coupled?{humidity:effects.humidity??.964,crosswind:effects.wind??9,headwind:1.4,
      turbulence:effects.turbulence??1,exhaust:effects.exhaust??780}:null
  }:null;
  finish?.restore(); finish=null;
  pass?.restore(); pass=null;
  if(spray)spray.at(0,false);
  detailed.material.uniforms.physical.value=false;
  scene.environment=null;
  if(quality!=="before"){
    const physical=coupled||quality==="studio"||quality==="flight", next=physical?studioSky():outside;
    const breeze=climate?.lake.material.uniforms.uBreeze.value;
    if(breeze)breeze.set(air?.airflow?.crosswind??0,air?.airflow?.headwind??0,air?.airflow?.turbulence??0);
    const sky=physical&&effects.clouds!==false?next.sky:outside.sky;
    const lake=physical&&effects.waves!==false?next.lake:outside.lake;
    pass=makeReal(T,{scene,renderer,quality:physical?"high":quality,lighting:"add",direction,radius:15,center:[0,0,0],
      layers:{sky:{after:sky,before:fill,min:"low"},relief:{after:detailed,before:ridge,min:"low"},
        forest:{after:trees,min:"medium"},water:{after:lake,before:plain,min:"high"}},effects});
    if(physical&&effects.pbr!==false){
      detailed.material.uniforms.physical.value=true;
      finish=surfacePass(T,ship,{"Enamel white":"enamel","Enamel signal":"signal",
        "Glass":"canopy","Aluminum rim":"alloy","Metal charcoal":"graphite"});
    }
    ship.visible=false;
    outside.update(0);climate?.update(0);
    const visible=lake.visible;
    lake.visible=false; plain.visible=true;
    sensor.position.copy(path(2.8));
    sensor.update(renderer,scene);
    scene.environment=probe.texture;
    lake.visible=visible; plain.visible=!visible;
    ship.visible=true;
  }
}
function place(t){
  const {here,head,bank}=aircraftAt(t,ship);
  if(pass){
    const key=scene.children.find(o=>o.isDirectionalLight);
    if(key){
      key.target.position.copy(here);
      key.position.copy(here).addScaledVector(new T.Vector3().fromArray(direction),32);
    }
  }
  if(skim)skimCamera(T,camera,here,head,bank,t);
  else{
  camera.position.copy(here).addScaledVector(head,-21);
  camera.position.y+=5.2+1.4*Math.sin(t*1.2); camera.position.x+=5.7*Math.cos(t*.46-.66);
  camera.lookAt(here.clone().addScaledVector(head,9).add(new T.Vector3(0,3.15+1.2*Math.sin(t*1.2),0)));
  camera.rotateZ(bank*.18);
  }
  spray?.at(t,climate.lake.visible&&air&&interaction);
  ship.userData.exhaust(t,!!pass);
  outside.update(t);climate?.update(t);
  return Math.abs(bank)/.397;
}
function draw(t){
  if(air){
    if(illuminate&&climate.lake.visible){
      const here=path(t);
      illuminate(here,scene.children.find(o=>o.isDirectionalLight),
        scene.children.find(o=>o.isHemisphereLight&&o.visible));
      climate.update(t);
      // Capture the moving environment without recursive water reflections or aircraft self-images.
      if(spray)spray.at(t,false);
      const items=[ship,climate.lake,plain],flags=items.map(o=>o.visible);
      try{
        ship.visible=climate.lake.visible=false;plain.visible=true;
        sensor.position.copy(here);sensor.update(renderer,scene);
      }finally{items.forEach((o,i)=>o.visible=flags[i])}
    }
    motionPass().render(t,place,air);
    if(lowCloud)lowCloud(t,[outside.sky,outside.lake,climate.sky,climate.lake,...translucent],plain,interaction);
    return;
  }
  place(t);
  renderer.render(scene,camera);
}
import {replay,controls} from "../../skills/folkex-blender-studio/scripts/replay.mjs";
window.compareFlight=(device,restore,progress,signal)=>replay({
  cases:controls(["pbr","clouds","waves"]), device, route:"North Passage · 1280x720 · seed 352 · Studio",
  select:c=>mode(c.original?"before":"studio",c.effects), draw,
  snapshot:()=>({plane:ship.matrixWorld.toArray(),camera:camera.matrixWorld.toArray(),
    projection:camera.projectionMatrix.toArray(),size:renderer.getDrawingBufferSize(new T.Vector2()).toArray()}),
  restore,progress,signal
});
window.shot=(q,t=2.8,e={})=>{mode(q,e);draw(t);};
window.weather=({wind,turbulence,humidity,exhaust},t)=>{
  if(!air?.airflow)return;
  Object.assign(air.airflow,{crosswind:wind,turbulence,humidity,exhaust});
  climate.lake.material.uniforms.uBreeze.value.set(wind,air.airflow.headwind,turbulence);
  draw(t);
};
window.draw=draw;
window.flightState=()=>({effects:air,camera:camera.matrixWorld.toArray(),ship:ship.matrixWorld.toArray(),
  materials:finish?.count??0,clouds:!!climate?.sky.visible,waves:!!climate?.lake.visible,
  trees:trees.count,triangles:renderer.info.render.triangles});
// A linear camera-space distance plate for testing the separate video compositor.
const depth=new T.ShaderMaterial({
  side:T.DoubleSide,
  vertexShader:`
    varying float distanceZ;
    void main(){
      vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      vec4 eye=modelViewMatrix*p;
      distanceZ=-eye.z;
      gl_Position=projectionMatrix*eye;
    }`,
  fragmentShader:`
    varying float distanceZ;
    void main(){gl_FragColor=vec4(vec3(clamp((distanceZ-35.)/3400.,0.,1.)),1.);}`
});
window.distancePlate=()=>{
  if(pass) throw new Error("Depth plate belongs to the original geometry");
  const background=scene.background;
  scene.background=new T.Color(0xffffff);
  scene.overrideMaterial=depth;
  try { renderer.render(scene,camera); }
  finally { scene.overrideMaterial=null; scene.background=background; }
};
import {skyBake} from "./sky-bake.mjs";
mode("airflow",{samples:3});draw(2.8);
if(traced){
  let emit;
  // Reuse the camera, opaque depth proxy, measured surface slopes and mist for a Cycles plate.
  if(skim&&lighting&&weather){
    let finishCloud;
    window.fjordPlate=async({t,image,slope,pose})=>{
      if(!finishCloud){
        mode('airflow',{heat:false,vapor:false});
        finishCloud=cloudPass(T,renderer,scene,camera,weather.mist,true,true,weather.water);
      }
      weather.update(slope);
      place(t);
      for(const [obj,i] of [[ship,0],[camera,2]]){
        obj.matrix.fromArray(pose[i]).decompose(obj.position,obj.quaternion,obj.scale);
        obj.updateMatrixWorld(true);
      }
      const im=new Image();
      im.src='data:image/png;base64,'+image;
      await im.decode();
      if(im.naturalWidth!==1280||im.naturalHeight!==720)throw Error("Expected a clean 720p plate");
      const tex=new T.Texture(im);tex.needsUpdate=true;
      try{
        finishCloud(t,[outside.sky,outside.lake,climate.sky,climate.lake,...translucent],plain,true,tex);
        return [renderer.domElement.toDataURL('image/png').split(',')[1],window.flightState()];
      }finally{tex.dispose()}
    };
  }
  window.environmentAt=t=>(emit??=skyBake(renderer,climate))(t,path(t));
}
