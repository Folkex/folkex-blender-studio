// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Local field textures share a metric coordinate frame with the North Passage demo.
import {scattering} from "./radiance.mjs";
export function valley(T,packet,low=false){
  function unpack(str,n){
    const raw=atob(str);
    if(raw.length!==n)throw new Error("Unexpected weather packet size");
    return Uint8Array.from(raw,c=>c.charCodeAt(0));
  }
  const h=unpack(packet.relief,1024**2);
  const smooth=(a,b,x)=>{let f=Math.min(1,Math.max(0,(x-a)/(b-a)));return f*f*(3-2*f)};
  function terrain(x,z,original){
    const i=(x+2560)/5,j=(z+3800)/5;
    if(i<0||j<0||i>=1023||j>=1023||original<1)return original;
    const a=i|0,b=j|0,u=i-a,v=j-b,p=a+1024*b;
    const height=((1-v)*((1-u)*h[p]+u*h[p+1])+v*((1-u)*h[p+1024]+u*h[p+1025]))*1536/255-24;
    const wt=smooth(2,46,original)*smooth(0,64,Math.min(i,j,1023-i,1023-j));
    return original+wt*(Math.max(1,height)-original);
  }
  function map(array,w=96,n=108){
    const t=new T.DataTexture(array,w,n,T.RGBAFormat);
    t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t;
  }
  const read=name=>map(unpack(packet[name],96*108*4));
  const surface=read("surface"),mist=read("mist"),high=read("high");
  const water=map(new Uint8Array(192*576*4).fill(128),192,576);
  const uv=`vec2 weatherUV(vec2 p){return (vec2(p.x,-p.y)+vec2(1920.,960.))/vec2(3840.,4320.);}`;
  function couple(layer){
    const m=layer.lake.material,s=layer.sky.material;
    m.uniforms.uSurfaceWind={value:surface};m.uniforms.uImpulse={value:water};
    m.fragmentShader=`uniform sampler2D uSurfaceWind,uImpulse;\n`+uv+m.fragmentShader.replace(
      "vec2 air=uBreeze.xy;",`
      vec3 advected=(texture2D(uSurfaceWind,weatherUV(p)).xyz-.5)*48.;
      vec2 air=vec2(advected.x,-advected.y);
      ripples*=clamp(.28+.079*length(air),.38,1.55);
      `).replace("slope+=.067*flow2",`
      vec2 waveUV=(p+vec2(772.,3332.))/vec2(1536.,4608.);
      vec2 forced=(texture2D(uImpulse,waveUV).rg*255.-128.)/1.e7;
      slope+=forced*smoothstep(.0,4.,depth);
      slope+=.067*flow2`);
    if(low)m.fragmentShader=m.fragmentShader.replace("(p+vec2(772.,3332.))/vec2(1536.,4608.)",
      "(p+vec2(193.,577.-2.*floor((-80.-102.*uTime)*.5+.5)))/vec2(384.,1152.)")
      .replace("/1.e7;","/5.e4; if(any(lessThan(waveUV,vec2(0.)))||any(greaterThan(waveUV,vec2(1.))))forced=vec2(0.);");
    s.uniforms.uHighWind={value:high};
    s.fragmentShader=`uniform sampler2D uHighWind;\n`+uv+s.fragmentShader.replace(
      "origin.xz+=uTime*vec2(-.0028,.00063);",`
      vec3 stream=(texture2D(uHighWind,weatherUV(cameraPosition.xz+d.xz*min(2200.,base/max(.1,d.y)))).rgb-.5)*48.;
      origin.xz-=uTime*vec2(stream.x,-stream.y)*metric.xz;`);
    if(!s.fragmentShader.includes("vec3 stream=")||!m.fragmentShader.includes("vec2 forced="))
      throw new Error("Incompatible sky or water shader");
    m.needsUpdate=s.needsUpdate=true;
  }
  function update(str){water.image.data.set(unpack(str,192*576*4));water.needsUpdate=true}
  return {terrain,couple,update,mist,water};
}

// Ray-integrate a separate low cloud layer up to opaque scene depth.
// The wake changes only condensate inside its moving volume.
export function cloudPass(T,renderer,scene,camera,field,low=false,lighting=false,external=null){
  const size=renderer.getDrawingBufferSize(new T.Vector2());
  const depth=new T.DepthTexture(size.x,size.y),rt=new T.WebGLRenderTarget(size.x,size.y,{depthTexture:depth});
  const plate=new T.FramebufferTexture(size.x,size.y);
  plate.magFilter=plate.minFilter=T.LinearFilter;
  const solid=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
  const bytes=new Uint8Array(64**3);let seed=352;
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;bytes[i]=seed>>>24;
  }
  const vol=new T.Data3DTexture(bytes,64,64,64);
  vol.format=T.RedFormat;vol.wrapS=vol.wrapT=vol.wrapR=T.RepeatWrapping;
  vol.magFilter=vol.minFilter=T.LinearFilter;vol.needsUpdate=true;
  const un={uSlope:{value:external},uDepth:{value:depth},uPlate:{value:plate},uNoise:{value:vol},uWind:{value:field},
    uClock:{value:0},uWake:{value:1},uCam:{value:camera.matrixWorld},uProj:{value:camera.projectionMatrixInverse}};
  const material=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:un,
    vertexShader:`varying vec2 screen;
      void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    precision highp sampler3D;
    ${lighting?scattering:''}
    uniform sampler3D uNoise;
    uniform sampler2D uWind,uDepth,uPlate,uSlope;
    uniform mat4 uCam,uProj;
    uniform float uClock,uWake;
    varying vec2 screen;
    float n(vec3 p){return texture(uNoise,p/64.).r;}
    float sq(float x){return x*x;}
    vec3 wind(vec3 p){
      vec2 uv=(vec2(p.x,-p.z)+vec2(1920.,960.))/vec2(3840.,4320.);
      vec3 f=(texture2D(uWind,uv).rgb-.5)*48.;
      return vec3(f.x,f.z,-f.y);
    }
    void main(){
      vec4 q=uProj*vec4(screen*2.-1.,texture2D(uDepth,screen).r*2.-1.,1.);
      vec3 ray=mat3(uCam)*(q.xyz/q.w);
      float end=min(length(ray),1040.);
      vec3 dir=normalize(ray),eye=uCam[3].xyz;
      vec3 src=texture2D(uPlate,screen).rgb;
      ${external?`
      // The tracked low-flight slope packet shifts water reflections inside the depth mask.
      vec3 hit=eye+ray;
      vec2 uv=(hit.xz+vec2(193.,577.-2.*floor((-80.-102.*uClock)*.5+.5)))/vec2(384.,1152.);
      if(abs(hit.y)<.16&&dir.y<-.012&&all(greaterThanEqual(uv,vec2(0.)))&&all(lessThanEqual(uv,vec2(1.)))){
        vec2 slope=(texture2D(uSlope,uv).rg*255.-128.)/5.e4;
        vec2 offset=2.*vec2(dot(slope,uCam[0].xz),dot(slope,dir.xz));
        offset*=smoothstep(.012,.04,-dir.y);
        src=texture2D(uPlate,clamp(screen+offset,vec2(.0007),vec2(.9993))).rgb;
      }`:""}
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      ${external?'jitter=mix(.5,jitter,.27);':''}
      float trans=1.;vec3 glow=vec3(0.);
      float phase=pow(max(dot(dir,normalize(vec3(-.27,.155,-1.))),0.),12.);
      const int count=${external?144:36};
      for(int i=0;i<count;i++){
        float a=float(i)/float(count),b=(float(i)+1.)/float(count);
        float start=1040.*a*a,stop=min(end,1040.*b*b);
        if(start>=end||trans<.06)break;
        vec3 p=eye+dir*mix(start,stop,jitter);
        if(p.y>220.||p.y<${low?'.3':'34.'})continue;
        vec3 w=wind(p);
        vec3 body=p-w*uClock;
        float flight=(-p.z-80.)/102.,age=uClock-flight;
        float clear=0.;
        if(age>0.&&age<4.){
          float bank=.397*sin(.68*flight+.23);
          vec2 axis=vec2(cos(bank),sin(bank)),up=vec2(-axis.y,axis.x);
          vec2 d=p.xy-vec2(72.*sin(.425*flight),${low?"5.4+.72":"104.+18."}*sin(.49*flight))-w.xy*age;
          float core=1.12+1.14*sqrt(age);
          float spread=5.8+age*2.;
          float weight=uWake*smoothstep(0.,.035,age)*exp(-.85*age);
          clear=weight*exp(-dot(d,d)/sq(spread));
          body.xy-=weight*(d*.67+vec2(0.,-age*2.));
          for(int j=0;j<2;j++){
            float side=j==0?-1.:1.;
            vec2 r=d-side*6.3*axis+up*age*1.9;
            body.xy+=weight*side*vec2(-r.y,r.x)*(12.*age/(dot(r,r)+core*core));
          }
        }
        float band=exp(-sq((body.z+516.)/105.))+.88*exp(-sq((body.z+1100.)/90.))
                  +exp(-sq((body.z+1690.)/148.))+.45*exp(-sq((body.z+2250.)/185.));
        float flank=smoothstep(75.,295.,abs(body.x));
        float center=105.+11.*sin(body.z*.015)+23.*flank;
        float shape=exp(-sq((body.y-center)/(18.+19.*flank)));
        float patches=smoothstep(.25,.78,n(body*.0053)+.12*n(body*.011));
        float envelope=shape*(.012+band*(.48+.54*patches)+.66*flank*patches);
        ${low?`
        float spray=exp(-sq((body.y-7.-2.*sin(body.x*.037+body.z*.073))/6.4));
        envelope+=spray*band*(.23+.52*patches)*smoothstep(.25,2.,p.y);
        `:""}
        if(envelope<.014)continue;
        vec3 st=body*vec3(.019,.041,.018);
        float fb=.55*n(st)+.265*n(2.31*st)+.135*n(5.01*st)+.05*n(12.*st);
        float den=smoothstep(.41,.755,fb+.126*envelope)*envelope;
        float opacity=1.-exp(-den*(stop-start)*.0064*(1.-.94*clear));
        vec3 light=mix(vec3(.42,.54,.68),vec3(1.,.91,.8),clamp(.46+.3*phase+.24*(body.y-center)/27.+.26*(.6-fb),0.,1.));
        ${lighting?`
        vec3 sun=normalize(vec3(-.27,.155,-1.));
        float depthSun=0.;
        for(int j=0;j<4;j++){
          float ds=exp2(float(j))*8.;
          vec3 target=body+sun*(1.5*ds-8.);
          float layer=exp(-sq((target.y-center)/(18.+19.*flank)));
          layer+=.61*band*exp(-sq((target.y-7.)/6.4));
          vec3 u=target*vec3(.019,.041,.018);
          depthSun+=ds*.0064*layer*smoothstep(.32,.70,.7*n(u)+.3*n(u*2.31));
        }
        light=vec3(.145,.204,.311)+orders(dot(dir,sun),depthSun)*.44;
        light=light/(1.+light*.73);
        `:""}
        glow+=trans*opacity*light;trans*=1.-opacity;
      }
      gl_FragColor=vec4(sqrt(src*src*trans+glow),1.);
    }`});
  const overlay=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  overlay.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
  return function(time,skip,sea,interaction=true,source=null){
    un.uClock.value=time;un.uWake.value=interaction?1:0;
    if(external&&!source)throw new Error("Supply the matched external plate");
    un.uPlate.value=source??plate;
    if(!source)renderer.copyFramebufferToTexture(plate);
    const flags=skip.map(x=>x.visible),was=sea.visible;
    try{
      skip.forEach(x=>x.visible=false);sea.visible=true;
      scene.overrideMaterial=solid;renderer.setRenderTarget(rt);renderer.render(scene,camera);
    }finally{
      scene.overrideMaterial=null;renderer.setRenderTarget(null);sea.visible=was;
      skip.forEach((x,i)=>x.visible=flags[i]);
    }
    renderer.render(overlay,ortho);
  };
}
