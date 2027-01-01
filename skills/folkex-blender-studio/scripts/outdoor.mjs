// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Optional outdoor layers for Three.js WebGL. Clock, controls and scene belong to the caller.

import {cloudField,volumeFragment,bands,waterMesh,oceanVertex,oceanFragment} from "./physical.mjs";

const varying = /* glsl */ `
varying vec3 vWorld;
uniform vec3 uSun;
uniform sampler2D uField;
uniform float uTime;
float noise2(vec2 p) { return texture2D(uField,(p+.5)/256.).r; }
float layers(vec2 p) {
  mat2 m=mat2(1.62,1.23,-1.23,1.62);
  float total=0.,a=.52;
  for(int i=0;i<6;i++){ total+=noise2(p)*a; p=m*p; a*=.5; }
  return total;
}
`;
const output = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Camera-relative dome. Use a horizontal cloud deck with a world-space wind vector.
const skyFragment=varying+`
uniform float uCloudCover;
uniform float uAltitude;
void main(){
  vec3 d=normalize(vWorld-cameraPosition);
  float h=max(0.,d.y), s=max(0.,dot(d,uSun)), r=length(d-uSun);
  vec3 sun=vec3(1.,.587,.262);
  vec3 sky=mix(vec3(.82,.86,.91),vec3(.056,.205,.433),1.-exp(-h*5.2));
  sky+=vec3(.70,.28,.08)*pow(s,5.)+sun*(.018/(.008+r*r));
  if(d.y>0.){
    vec2 wind=vec2(.021,-.007)*uTime;
    vec2 p=(cameraPosition.xz + d.xz*(uAltitude-cameraPosition.y)/max(.018,d.y))*(3.0/uAltitude)+wind;
    float n=layers(p), off=.92-uCloudCover*.66;
    float body=smoothstep(off-.13,off+.16,n);
    float light=clamp(.58+2.6*(n-layers(p+uSun.xz*.55)),0.,1.);
    vec3 tint=mix(vec3(.16,.226,.334),vec3(1.38,1.11,.89),light);
    tint+=sun*pow(s,12.)*(1.7+light*1.5);
    sky=mix(sky,tint,body*smoothstep(.002,.085,h)*.94);
    sky+=sun*(1.-body*.96)*(22.*(1.-smoothstep(.006,.009,r))+.044/(.002+r*r));
  }
  gl_FragColor=vec4(sky,1.);
`+output;

const waterFragment=varying+`
uniform sampler2D tDiffuse;
uniform vec3 color;
uniform float uChop;
varying vec4 projected;
void main(){
  vec3 view=normalize(cameraPosition-vWorld);
  float dist=length(cameraPosition-vWorld);
  vec2 p=vWorld.xz*vec2(.23,.65);
  vec2 a=vec2(.39,-.17)*uTime;
  vec2 grad=texture2D(uField,(p+a)*.00390625).gb-.5;
  grad+=.63*(texture2D(uField,(p*2.6-a*1.6)*.00390625).gb-.5);
  grad+=.48*(texture2D(uField,(p*7.4+a*3.)*.00390625).gb-.5);
  grad*=uChop*mix(1.,.2,smoothstep(100.,2400.,dist));
  vec3 normal=normalize(vec3(.062*grad.x,1.,.117*grad.y));
  float angle=max(.001,dot(normal,view));
  float fresnel=.023+.977*pow(1.-angle,5.);
  vec2 uv=projected.xy/projected.w+vec2(.012,.045)*grad;
  vec3 reflection=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb;
  vec3 radiance=mix(color*(.75+.42*grad.y),reflection,fresnel);
  vec3 halfway=normalize(view+uSun);
  float peak=pow(max(0.,dot(normal,halfway)),1350.);
  float glitter=pow(max(0.,dot(normal,halfway)),185.);
  radiance+=vec3(1.,.56,.215)*(peak*7.5+glitter*.42);
  gl_FragColor=vec4(radiance,1.);
`+output;

export function noiseField(T,seed=7321) {
  let state=seed>>>0;
  const bytes=new Uint8Array(256*256*4);
  for(let i=0;i<bytes.length;i++){
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    bytes[i]=state>>>24;
  }
  const map=new T.DataTexture(bytes,256,256);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.needsUpdate=true;
  return map;
}

// Map a sun-bearing linear HDR panorama onto the dome. The caller owns the texture.
const photoFragment=varying+`
uniform sampler2D uSky;
uniform float uRotation, uBrightness;
void main(){
  vec3 d=normalize(vWorld-cameraPosition);
  vec2 uv=vec2(fract(.5+(atan(d.z,d.x)+uRotation)/6.283185307),
               .5+asin(clamp(d.y,-1.,1.))/3.141592654);
  gl_FragColor=vec4(texture2D(uSky,uv).rgb*uBrightness,1.);
`+output;

export function outdoorLayers(T,{direction=[-.28,.13,-1],cover=.53,altitude=2400,water=null,panorama=null,
                                  seed=7321,Reflector=null,cloudSteps=0}={}) {
  if (!Array.isArray(direction)||direction.length!==3||!direction.every(Number.isFinite)||
      !Math.hypot(...direction)||direction[1]<=0||!Number.isFinite(cover)||cover<0||cover>1||
      !Number.isFinite(altitude)||altitude<=0||!Number.isInteger(seed))
    throw new Error("Expected a daylight direction, cloud coverage, height and integer seed");
  if(water && (typeof Reflector!=="function"||!Number.isFinite(water.span)||water.span<=0||
     ![256,512,1024,2048].includes(water.resolution??512)||
     !Number.isFinite(water.height??0)||!Number.isFinite(water.chop??1)||
     (water.chop??1)<0||(water.chop??1)>3))
    throw new Error("Water requires the matching Three.js Reflector and valid plane bounds");
  if(panorama && (!panorama.texture?.isTexture || !Number.isFinite(panorama.rotation) ||
      !Number.isFinite(panorama.brightness)||panorama.brightness<=0))
    throw new Error("Expected a loaded panorama, radian rotation and positive brightness");
  if(![0,18,32,48,64,80].includes(cloudSteps))throw new Error("Cloud integration needs 0, 18, 32, 48, 64 or 80 steps");
  const detail=water?.segments??0, focus=water?.focus??[0,0], bed=water?.bed;
  if(![0,128,256,384,512].includes(detail)||!Array.isArray(focus)||focus.length!==2||
     !focus.every(v=>Number.isFinite(v)&&Math.abs(v)<=(water?.span??1)*.1))
    throw new Error("Review wave grid subdivision and focus");
  if(bed&&(!detail||!bed.texture?.isTexture||!Array.isArray(bed.bounds)||bed.bounds.length!==4||
      !bed.bounds.every(Number.isFinite)||bed.bounds[2]<=0||bed.bounds[3]<=0||
      !Number.isFinite(bed.range)||bed.range<=0))throw new Error("Review depth texture and lake bounds");
  const volume=cloudSteps?cloudField(T,seed):null;
  const field=noiseField(T,seed), uSun={value:new T.Vector3().fromArray(direction).normalize()};
  const uTime={value:0}, uField={value:field};
  const sky=new T.Mesh(new T.SphereGeometry(1,32,16),new T.ShaderMaterial({
    depthWrite:false, side:T.BackSide, uniforms:{uSun,uTime,uField,uAltitude:{value:altitude},uCloudCover:{value:cover}},
    vertexShader:`
      varying vec3 vWorld;
      void main(){
        vWorld=cameraPosition+position*1000.;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:volume?volumeFragment:panorama?photoFragment:skyFragment
  }));
  if(volume){
    sky.material.defines={CLOUD_STEPS:cloudSteps,...(panorama?{FOLKEX_HDR:1}:{})};
    sky.material.uniforms.uVolume={value:volume};
  }
  if(panorama) Object.assign(sky.material.uniforms,{
    uSky:{value:panorama.texture},uRotation:{value:panorama.rotation},uBrightness:{value:panorama.brightness}
  });
  sky.frustumCulled=false;
  sky.renderOrder=-999;
  sky.visible=false;
  let lake=null;
  if(water){
    const size=water.resolution??512;
    lake=new Reflector(detail?waterMesh(T,water.span,detail,focus):new T.PlaneGeometry(water.span,water.span),{
      color:water.color??0x103443,clipBias:.0002,textureWidth:size,textureHeight:size,multisample:0,
      shader:{name:"Folkex water",uniforms:{color:{value:null},textureMatrix:{value:null},tDiffuse:{value:null}},
        vertexShader:detail?oceanVertex:`
          varying vec4 projected;
          varying vec3 vWorld;
          uniform mat4 textureMatrix;
          void main(){
            projected=textureMatrix*vec4(position,1.);
            vWorld=(modelMatrix*vec4(position,1.)).xyz;
            gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
          }`,fragmentShader:detail?oceanFragment:waterFragment}
    });
    Object.assign(lake.material.uniforms,{uSun,uTime,uField,uChop:{value:water.chop??1}});
    if(detail){
      lake.material.uniforms.uBreeze={value:new T.Vector3()};
      lake.material.uniforms.uRiverChop={value:false};
      lake.material.uniforms.uCrossSwell={value:false};
      lake.material.uniforms.uBankCurrent={value:false};
      lake.material.uniforms.uFootSilt={value:false};
      lake.material.uniforms.uToeWidths={value:new Float32Array(130)};
      lake.material.uniforms.uRiverStart={value:0};
      lake.material.uniforms.uRiverCenters={value:new Float32Array(9)};
      lake.material.uniforms.uLevel={value:water.height??0};
      lake.material.uniforms.uWaves={value:bands.map(b=>new T.Vector4(...b))};
      if(bed){
        lake.material.defines.FOLKEX_BED=1;
        Object.assign(lake.material.uniforms,{uBed:{value:bed.texture},
          uRange:{value:bed.range},uBounds:{value:new T.Vector4(...bed.bounds)}});
      }
    }
    lake.rotation.x=-Math.PI/2;
    lake.position.y=water.height??0;
    lake.visible=false;
  }
  let closed=false;
  function update(seconds) {
    if(closed || !Number.isFinite(seconds)) throw new Error("Expected a live layer and finite shot time");
    uTime.value=seconds;
  }
  function dispose(){
    if(closed) return;
    closed=true;
    sky.removeFromParent(); sky.material.dispose(); sky.geometry.dispose();
    if(lake){ lake.removeFromParent(); lake.geometry.dispose(); lake.dispose(); }
    field.dispose(); volume?.dispose();
  }
  return {sky,lake,update,dispose};
}
