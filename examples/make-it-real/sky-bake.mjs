// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Evaluate the paired weather shader in linear space for a Cycles environment sequence.
import * as T from "three";
export function skyBake(renderer,climate){
  const sky=climate.sky.material;
  const target=new T.WebGLRenderTarget(2048,1024,{type:T.FloatType,depthBuffer:false});
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const env=new T.ShaderMaterial({uniforms:sky.uniforms,defines:sky.defines,toneMapped:false,
    vertexShader:"varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:sky.fragmentShader.replace("varying vec3 vWorld;","varying vec2 screen;").replace(
      "vec3 d=normalize(vWorld-cameraPosition);",`
      float phi=(.5-screen.x)*6.2831853,elev=(screen.y-.5)*3.14159265;
      vec3 d=vec3(cos(phi)*cos(elev),sin(elev),-sin(phi)*cos(elev));`)});
  const scene=new T.Scene();
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),env);
  quad.frustumCulled=false;scene.add(quad);
  return (t,position)=>{
    camera.position.copy(position);camera.updateMatrixWorld();
    climate.update(t);renderer.setRenderTarget(target);renderer.render(scene,camera);
    const pixels=new Float32Array(2048*1024*4);
    renderer.readRenderTargetPixels(target,0,0,2048,1024,pixels);
    renderer.setRenderTarget(null);
    const data=new Uint8Array(2048*1024*4);
    for(let i=0;i<data.length;i+=4){
      const r=pixels[i],g=pixels[i+1],b=pixels[i+2],v=Math.max(r,g,b);
      if(!Number.isFinite(v))throw new Error("Non-finite sky");
      const e=Math.floor(Math.log2(Math.max(1.e-8,v)))+1,m=256/Math.pow(2,e);
      data[i]=r*m;data[i+1]=g*m;data[i+2]=b*m;data[i+3]=128+e;
    }
    if(!data.some((v,i)=>i%4===3&&v>127))throw new Error('Black sky buffer');
    let result="";
    for(let i=0;i<data.length;i+=32768)result+=String.fromCharCode(...data.subarray(i,i+32768));
    return btoa(result);
  };
}
