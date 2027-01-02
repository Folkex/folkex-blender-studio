// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Local exhaust and tracer particles. Time is absolute so a seek needs no warm-up.
export function wake(T,{count=1800,seed=18,spacing=.96}={}){
  if(!Number.isInteger(count)||count<1||count>65536||!Number.isSafeInteger(seed)||
      !Number.isFinite(spacing)||spacing<0)throw new RangeError("Invalid particle settings");
  const data=new Float32Array(count*3);
  for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/4294967296;
  }
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(data,3));
  const clock={value:0},speed={value:0};
  const m=new T.ShaderMaterial({
    uniforms:{clock,speed,span:{value:spacing}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float clock,speed,span;
      varying vec4 light;
      void main(){
        float age=fract(position.x+clock*(1.8+position.z*1.2));
        float angle=position.y*6.283185;
        float side=step(.5,position.x)*2.-1.;
        float plume=step(.28,position.z);
        float radius=(.07+position.z*.34+age*age*1.4)*(1.8-plume);
        float distanceZ=(1.-exp(-age*1.5))*speed*(.19-.12*plume);
        vec3 point=vec3(side*span+cos(angle)*radius,sin(angle)*radius-age*age*.33,distanceZ);
        vec4 view=modelViewMatrix*vec4(point,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp((22.+plume*145.)*(1.+age)/max(1.,-view.z),1.,48.);
        float fade=(1.-age)*(1.-age)*smoothstep(0.,.06,age)*min(1.,speed*.02);
        light=vec4(mix(vec3(1.,.11,.015),vec3(1.,.52,.18),1.-age),fade*mix(.95,.095,plume));
      }`,
    fragmentShader:`
      varying vec4 light;
      void main(){
        float a=1.-smoothstep(0.,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(light.rgb,light.a*a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const points=new T.Points(g,m);points.frustumCulled=false;
  return {points,update(t,v){
    if(!Number.isFinite(t)||!Number.isFinite(v)||v<0)throw new RangeError("Expected seconds and speed");
    speed.value=Math.min(240,v);clock.value=t;points.visible=v>0;
  },dispose(){points.removeFromParent();g.dispose();m.dispose()}};
}

// Reproject the depth of a rigid world into the earlier view.
// Render the HUD separately. Near chase vehicles stay sharp inside protectedMetres.
export function velocityPass(T,width,height,{protectedMetres=0,maxPixels=22,filters=[],subject=null,grade=null}={}){
  if(![width,height].every(n=>Number.isInteger(n)&&n>0&&n<=8192)||
      !(Number.isFinite(protectedMetres)&&protectedMetres>=0&&maxPixels>0&&maxPixels<=64))
    throw new RangeError("Invalid pass dimensions or limits");
  const target=new T.WebGLRenderTarget(width,height,{depthTexture:new T.DepthTexture(width,height)});
  let linear=null;
  const u={source:{value:target.texture},zMap:{value:target.depthTexture},
    size:{value:new T.Vector2(width,height)},protect:{value:protectedMetres},cap:{value:maxPixels},
    history:{value:new T.Matrix4()},nearFar:{value:new T.Vector2()},enabled:{value:false}};
  u.clipToWorld={value:new T.Matrix4()};u.eye={value:new T.Vector3()};
  if(subject)Object.assign(u,subject.uniforms);
  for(const filter of filters)Object.assign(u,filter.uniforms);
  const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      varying vec2 tex;
      uniform sampler2D source,zMap;
      uniform vec2 size,nearFar;
      uniform mat4 history,clipToWorld;
      uniform vec3 eye;
      ${subject?.shader||""}
      ${filters.map(f=>f.shader).join("\n")}
      uniform float cap,protect;
      uniform bool enabled;
      float depth(float z){return nearFar.x*nearFar.y/mix(nearFar.y,nearFar.x,z);}
      vec3 sampleMotion(){
        vec3 base=texture2D(source,tex).rgb;
        if(!enabled)return base;
        float z=texture2D(zMap,tex).x,dist=depth(z);
        if(dist<=protect||z>=1.)return base;
        vec4 clip=vec4(vec3(tex,z)*2.-1.,1.);
        vec4 prior=history*clip;
        ${subject?"prior=rigidPrevious(clip,prior);":""}
        if(prior.w<=0.)return base;
        vec2 delta=(prior.xy/prior.w*.5+.5-tex)*size;
        delta*=smoothstep(protect,protect+6.,dist)*min(1.,cap/max(.001,length(delta)))/size;
        bool limitStreak=${subject?"moving":"false"};
        if(limitStreak){
          float extent=length(delta*size);
          delta*=min(.83,15./max(.01,extent));
        }
        float n=1.;
        for(int i=1;i<=8;i++){
          vec2 sampleUV=clamp(tex+delta*(float(i)/8.-.5625),vec2(0.),vec2(1.));
          float other=depth(texture2D(zMap,sampleUV).x);
          if(other>protect&&abs(other-dist)<dist*.11){
            float w=limitStreak?(1.-abs(float(i)-4.5)*.185)*(1.-smoothstep(.035,.11,abs(other-dist)/dist)):1.;
            base+=texture2D(source,sampleUV).rgb*w;n+=w;
          }
        }
        return base/n;
      }
      void main(){
        float z=texture2D(zMap,tex).x;
        vec4 point=clipToWorld*vec4(vec3(tex,z)*2.-1.,1.);
        vec3 worldAt=point.xyz/max(.000001,point.w);
        vec3 color=sampleMotion();
        ${filters.map(f=>"color="+f.call+"(color,worldAt,eye,z);").join("\n")}
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),m);scene.add(quad);
  function draw(renderer,world,camera,previous,scale=1){
    if(!camera.isPerspectiveCamera||previous&&!previous.isPerspectiveCamera)
      throw new Error("Provide a perspective view");
    camera.updateWorldMatrix(true,false);previous?.updateWorldMatrix(true,false);
    u.clipToWorld.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    u.eye.value.setFromMatrixPosition(camera.matrixWorld);
    u.enabled.value=!!previous;
    u.nearFar.value.set(camera.near,camera.far);
    if(previous)u.history.value.copy(previous.projectionMatrix).multiply(previous.matrixWorldInverse)
      .multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    const dest=renderer.getRenderTarget();
    if(grade?.value&&!linear&&renderer.extensions.has("EXT_color_buffer_float"))
      linear=new T.WebGLRenderTarget(width,height,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(width,height)});
    const active=grade?.value&&linear?linear:target;
    if(!(scale>0&&scale<=1))throw RangeError("Invalid scene resolution");
    const w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale));
    if(active.width!==w||active.height!==h)active.setSize(w,h);
    u.source.value=active.texture;u.zMap.value=active.depthTexture;
    try{renderer.setRenderTarget(active);renderer.render(world,camera)}
    finally{renderer.setRenderTarget(dest)}
    renderer.render(scene,ortho);
  }
  return {draw,exposure(pixels=maxPixels){
    if(!Number.isFinite(pixels)||pixels<=0||pixels>64)throw RangeError("Invalid streak cap");
    u.cap.value=pixels;
  },dispose(){linear?.dispose();target.dispose();quad.geometry.dispose();m.dispose()}};
}
