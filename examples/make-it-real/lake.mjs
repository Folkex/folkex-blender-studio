// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import { Water } from "three/addons/objects/Water.js";
import {makeReal, frameStats} from "../../skills/folkex-blender-studio/scripts/make-real.mjs";

const scene=new T.Scene(), renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(1080,648);
document.body.prepend(renderer.domElement);
const eye=new T.PerspectiveCamera(35,5/3,.1,240);
scene.background=new T.Color(0xabcde0);
let seed=725;
function rand() {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return seed/4294967296;
}
const mat=(color,name,opts={})=>new T.MeshStandardMaterial({color,name,...opts});
const timber=mat(0x97512a,"Cedar wood"), slate=mat(0x293940,"Metal roof"),
  edge=mat(0x151f24,"Metal trim"), light=mat(0xffc273,"Glass",{emissive:0xff871d,emissiveIntensity:.84}),
  base=mat(0x655951,"Stone"), amber=mat(0xffe0a0,"Glass",{emissive:0xffbe54,emissiveIntensity:2});
function obj(g,m,x,y,z,parent=scene) {
  const o=new T.Mesh(g,m);
  o.position.set(x,y,z);
  parent.add(o);
  return o;
}
const cube=new T.BoxGeometry();
function beam(m,x,y,z,w,h,d,a=0) {
  const o=obj(cube,m,x,y,z);
  o.scale.set(w,h,d);
  o.rotation.z=a;
  return o;
}
// Timber A-frame, glazed gable, slatted facade, deck and landing.
beam(base,0,.42,-1,7,.45,6);
for(let i=0;i<39;i++) beam(timber,-3.8+i*.2,.73,-.76,.192,.16,6.6);
for(let side of [-1,1]){
  const theta=side*Math.atan(.5);
  beam(slate,side*1.47,3.53,-1.24,.24,6.63,6.01,theta);
  beam(timber,side*1.47,3.53,1.79,.21,6.74,.18,theta);
  beam(edge,side*1.35,3.51,1.75,.065,6.13,.22,theta);
  for(let i=0;i<23;i++) beam(slate,side*1.60,3.60,1.69-i*.263,.06,6.7,.042,theta);
  for(let i=0;i<15;i++) {
    const x=.097+i*.184,h=5.46-x*2;
    beam(timber,side*x,.8+h*.5,1.419,.178,h, .21);
    if(i<11) beam(i%3?light:amber,side*x,.85+h*.5,1.534,.184,h-.13,.025);
    if(i%3===1) beam(edge,side*x,.85+h*.5,1.59,.054,h,.084);
  }
  for(let i=0;i<27;i++) {
    let y=1.06+i*.178;
    beam(timber,side*(6.19-y)*.26,y,1.56,(6.19-y)*.465,.022,.046);
  }
  for(let x of [1.35,2.1,3.52]) beam(edge,side*x,.16,2.21,.16,1,.16);
  for(let i=0;i<9;i++) beam(timber,side*(3+.09*i),1.3,1.84,.058,1,.093);
}
for(let y of [.87,2.9,3.21,4.65]) beam(edge,0,y,1.605,6.24-y,.087,.11);
beam(edge,0,3.51,1.62,.115,5.65,.13);
beam(edge,1,5.05,-2,.4,2.2,.51);
beam(slate,1,6.16,-2,.54,.13,.67);
for(let i=0;i<23;i++) beam(timber,-1.45,.52,2.55+i*.181,1.93,.135,.172);
for(let z of [3.2,4.78,6.37]) for(let x of [-2.32,-.58]) {
  const post=obj(new T.CylinderGeometry(.092,.106,1,10),timber,x,.26,z);
  if(z>6) obj(new T.CylinderGeometry(.065,.07,.116),amber,x,.8,z);
}
const land=mat(0x4c5f35,"Stone bank");
beam(land,0,.012,-16,130,.65,31);
const rock=new T.DodecahedronGeometry(1,0);
for(let i=0;i<190;i++){
  let x=rand()*60-30;
  let o=obj(rock,rand()>.52?base:land,x,rand()*.32,.3+rand()*.7-Math.abs(x)*.08);
  o.rotation.set(rand(),rand(),rand());
  const s=.26+.61*rand();
  o.scale.set(s*1.55,s*.65,s);
}
// The same ranges, tree transforms and stones are present in both shots.
for(let r=0;r<3;r++){
  const g=new T.PlaneGeometry(220,36,380,74);
  const p=g.attributes.position, colors=[];
  for(let i=0;i<p.count;i++) {
    let x=p.getX(i), v=(p.getY(i)+18)/36;
    let h=6+r*3.8+3*Math.sin(x*.174+r*5)+1.36*Math.sin(x*.52+r)+.58*Math.sin(x*1.12);
    let y=(h+rand()*.72)*v-1;
    p.setXYZ(i,x,y,Math.sin(x*.49)+Math.sin(x*.21)*3+rand()*.48+13*(1-v));
    const snow=new T.Color(0xffe4cd), stone=new T.Color(0x435267);
    colors.push(...stone.lerp(snow,T.MathUtils.smoothstep(y+rand()*1.6,11,13)).toArray());
  }
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  obj(g,mat(0xffffff,"Rock",{vertexColors:true,flatShading:true}),0,0,-30-r*13);
}
const matrix=new T.Object3D();
const trees=new T.InstancedMesh(new T.ConeGeometry(1,1,9),mat(0xffffff,"Pine",{flatShading:true}),5500);
const trunks=new T.InstancedMesh(cube,timber,550);
const green=new T.Color(), grove=[];
for(let i=0;i<550;i++) {
  let x=(rand()-.5)*66,z=-1.3-rand()*19;
  if(Math.abs(x)<4.1 && z>-8) z-=9;
  const h=1.84+rand()**2*6.6;
  matrix.position.set(x,h*.36,z);
  matrix.scale.set(.12,h*.7,.12);
  matrix.updateMatrix();
  trunks.setMatrixAt(i,matrix.matrix);
  green.setHSL(.38+rand()*.065,.21+rand()*.22,.095+rand()*.13);
  grove.push({x,z,h,tint:green.clone()});
  for(let j=0;j<10;j++){
    matrix.position.set(x,h*(.315+j*.068),z);
    let w=h*(.163-j*.013)*(1+rand()*.1);
    matrix.scale.set(w,h*(.323-j*.015),w);
    matrix.rotation.y=rand()*6.28;
    matrix.updateMatrix();
    trees.setMatrixAt(i*10+j,matrix.matrix);
    trees.setColorAt(i*10+j,green);
  }
}
scene.add(trees,trunks);
// The optional canopy keeps the seeded positions and heights of all trees.
const points=[],shades=[];
for(let i=0;i<154;i++){
  const a=i*2.3999, y=.22+i*.0049, size=(1-y)*(.19+.13*rand());
  function tip(t,s,b){
    return [size*(Math.cos(a)*t+Math.sin(a)*s),y+size*b,size*(Math.sin(a)*t-Math.cos(a)*s)];
  }
  for(const side of [-1,1]) for(let j=0;j<4;j++) {
    const d=j/4;
    points.push(...tip(d*.83,0,.04), ...tip(d*.83+.39,side*.018,-.28*rand()),
                ...tip(d*.83+.31,side*(.165+rand()*.19)*(1.2-d),-.43*rand()));
    const c=.37+rand()*.62;
    shades.push(c*.22,c*.24,c*.24,c,c,c,c,c,c);
  }
}
const needles=new T.BufferGeometry();
needles.setAttribute("position",new T.Float32BufferAttribute(points,3));
needles.setAttribute("color",new T.Float32BufferAttribute(shades,3));
needles.computeVertexNormals();
const pines=new T.InstancedMesh(needles,mat(0xffffff,"Conifer",{vertexColors:true,side:T.DoubleSide}),grove.length);
grove.forEach(({x,z,h,tint},i)=>{
  matrix.position.set(x,0,z);
  matrix.scale.setScalar(h);
  matrix.rotation.y=rand()*6.28;
  matrix.updateMatrix();
  pines.setMatrixAt(i,matrix.matrix);
  pines.setColorAt(i,tint);
});
pines.visible=false;
scene.add(pines);
const sunDir=new T.Vector3(-.84,.32,.26).normalize();
const sky=obj(new T.SphereGeometry(140,48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:"varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader:"varying vec3 v; void main(){vec3 d=normalize(v); float h=smoothstep(.03,.32,d.y); vec3 col=mix(vec3(1.65,.82,.4),vec3(.054,.19,.37),h); col+=vec3(1.,.46,.13)*pow(max(0.,dot(d,normalize(vec3(-.94,.26,-.76)))),68.)*4.; gl_FragColor=vec4(col,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
}),0,0,0);
sky.visible=false;
const pixels=new Uint8Array(256*256*4);
for(let i=0;i<65536;i++){
  let x=i%256/128*Math.PI,y=(i>>8)/128*Math.PI;
  pixels.set([128+18*Math.sin(x*12+Math.sin(y*7))+6*Math.cos(33*y+22*x),
    128+18*Math.cos(y*17+Math.sin(x*21))+7*Math.sin(32*x+24*y),251,255],i*4);
}
const map=new T.DataTexture(pixels,256,256);
map.wrapS=map.wrapT=T.RepeatWrapping;
map.minFilter=map.magFilter=T.LinearFilter;
map.needsUpdate=true;
const surface=new T.PlaneGeometry(150,150);
const still=obj(surface,mat(0x487a87,"Water"),0,0,0);
const lake=new Water(surface,{textureWidth:1024,textureHeight:1024,waterNormals:map,
  sunDirection:sunDir,sunColor:0xffce8b,waterColor:0x104761,distortionScale:1.1,fog:true});
lake.material.uniforms.size.value=10;
lake.rotation.x=still.rotation.x=-Math.PI/2;
lake.visible=false;
scene.add(lake);
const fill=new T.HemisphereLight(0xffffff,0xc9dcff,2.14);
scene.add(fill);

let pass;
function draw(t) {
  eye.position.set(7.5+2*Math.sin(t*Math.PI/10),3.44,18.8);
  eye.lookAt(-.5,2.89,.1);
  lake.material.uniforms.time.value=t;
  renderer.render(scene,eye);
}
function compare(quality="high",effects={}) {
  pass?.restore();
  pass=null;
  if(quality!=="before") pass=makeReal(T,{scene,renderer,quality,lighting:"add",
    center:[0,2,-1],radius:13,direction:sunDir.toArray(),haze:{color:0x9bb0bc,density:.018},
    layers:{sky:{after:sky,before:fill,min:"low"},canopy:{before:trees,after:pines},
      reflections:{before:still,after:lake}},effects});
  draw(0);
  return pass?.changes||[];
}
window.shot=compare;
compare();
const select=document.querySelector("select"), output=document.querySelector("output");
let running=false;
select.onchange=()=>compare(select.value);
document.querySelector("button").onclick=()=>{
  if(running) return;
  running=true;
  select.disabled=true;
  output.textContent="Measuring 20 seconds…";
  let times=[],last,start;
  function next(now) {
    start??=now;
    if(last!==undefined) times.push(now-last);
    last=now;
    draw((now-start)/1000);
    if(now-start<20000) requestAnimationFrame(next);
    else {
      running=false;
      select.disabled=false;
      output.textContent=JSON.stringify(frameStats(times));
      draw(0);
    }
  }
  requestAnimationFrame(next);
};
