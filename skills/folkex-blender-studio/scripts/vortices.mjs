// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Read a short history of actual flight states. A seek never integrates particles forward.
export function flightHistory(driver){
  const live=[];
  function reset(){driver.reset();live.length=0;live.push({...driver.player()})}
  function step(dt,keys){
    driver.step(dt,keys);
    live.push({...driver.player()});
    while(live.length>2&&live[1].t<driver.player().t-.72)live.shift();
  }
  function previous(p,delay){
    const at=Math.max(0,p.t-delay);
    if(p!==driver.player())return driver.pose(at);
    if(!live.length)return p;
    let k=live.length-1;
    while(k>0&&live[k].t>at)k--;
    const a=live[k],b=live[k+1]||a,f=(at-a.t)/Math.max(1e-6,b.t-a.t);
    const mix=key=>a[key]+(b[key]-a[key])*f;
    return {...a,t:at,d:mix("d"),x:mix("x"),steer:mix("steer")};
  }
  return {reset,step,previous};
}

export function vortices(T,sample,count=3200){
  const samples=new Float32Array(32*2*4),route=new T.DataTexture(samples,32,2,T.RGBAFormat,T.FloatType);
  const particles=new Float32Array(count*3);
  let seed=721;
  for(let i=0;i<particles.length;i++)particles[i]=((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(particles,3));
  const u={wingPath:{value:route},flightTime:{value:0}};
  const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`
      uniform sampler2D wingPath;
      uniform float flightTime;
      varying float opacity;
      void main(){
        int side=int(step(.5,position.x));
        float age=fract(position.z+flightTime/.64);
        float row=age*31.;
        int j=min(30,int(row));
        vec4 p=mix(texelFetch(wingPath,ivec2(j,side),0),texelFetch(wingPath,ivec2(j+1,side),0),fract(row));
        float a=position.y*6.283+age*9.*(2.*float(side)-1.);
        p.xy+=vec2(cos(a),sin(a))*(.035+age*(.18+.74*position.x));
        p.x+=age*age*1.9;
        p.y-=age*age*1.4;
        vec4 eye=modelViewMatrix*vec4(p.xyz,1.);
        opacity=.126*p.w*smoothstep(.0,.05,age)*pow(1.-age,1.45)*smoothstep(21.,42.,-eye.z);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((135.+850.*age)/max(1.,-eye.z),1.,43.);
      }
    `,fragmentShader:`
      varying float opacity;
      void main(){
        float a=1.-smoothstep(.02,.49,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.83,.902,1.,a*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});
  const points=new T.Points(g,m);points.frustumCulled=false;
  const model=new T.Object3D(),tip=new T.Vector3();
  return {points,update(p,enabled,budget=1){
    points.visible=enabled;
    if(!enabled)return;
    u.flightTime.value=p.t;
    for(let i=0;i<32;i++){
      const age=.64*i/31;
      sample(model,p,age);model.updateMatrix();
      for(let side=0;side<2;side++){
        const offset=(32*side+i)*4;
        tip.set(side?6.78:-6.78,.23,3.19).applyMatrix4(model.matrix).toArray(samples,offset);
        samples[offset+3]=p.t<age?0:.46+Math.abs(model.rotation.z);
      }
    }
    g.setDrawRange(0,Math.round(count*Math.min(1,Math.max(0,budget))));
    route.needsUpdate=true;
  },dispose(){points.removeFromParent();route.dispose();g.dispose();m.dispose()}};
}
