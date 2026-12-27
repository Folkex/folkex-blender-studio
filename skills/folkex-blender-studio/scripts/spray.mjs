// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {bands} from "./physical.mjs";

// Seekable spray. Analytic trajectories under gravity and drag, with repeatable births.
export function wakeSpray(T,driver,light){
  const bytes=Uint8Array.from(atob(driver),c=>c.charCodeAt(0));
  if(bytes.length!==480*8*4||!light?.isTexture)throw new Error("Check spray and path light data");
  const data=new Float32Array(bytes.buffer);
  if(!data.every(Number.isFinite))throw new Error("Invalid wake measurements");
  const signal=new T.DataTexture(data,2,480,T.RGBAFormat,T.FloatType);
  signal.needsUpdate=true;
  const uniforms={uFlow:{value:signal},uClock:{value:0},uLight:{value:light},
    uWaves:{value:bands.map(a=>new T.Vector4(...a))}};
  const count=36000,g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(new Float32Array(count*3),3));
  const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,depthTest:true,
    vertexShader:`
    uniform highp sampler2D uFlow,uLight;
    uniform vec4 uWaves[9];
    uniform float uClock;
    varying vec4 tint;
    varying float kind;
    uint mixbits(uint x){
      x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;
      return x^(x>>16);
    }
    float roll(inout uint seed){
      seed+=0x9e3779b9u;return float(mixbits(seed)>>8)/16777216.;
    }
    vec4 track(int column,float frame){
      int i=int(floor(frame));
      return mix(texelFetch(uFlow,ivec2(column,i),0),texelFetch(uFlow,ivec2(column,min(i+1,479)),0),fract(frame));
    }
    float surface(vec2 p,float time){
      float y=0.;
      for(int k=0;k<5;k++){
        vec4 b=uWaves[k];
        float f=6.2831853/b.z;
        float amp=.94*b.w*(1.-smoothstep(b.z*.25,b.z*.78,5.));
        y+=amp*sin(f*dot(normalize(b.xy),p)-sqrt(9.81*f)*time+float(k)*2.456);
      }
      return y;
    }
    void main(){
      uint seed=mixbits(uint(gl_VertexID)+128u);
      float loopTime=uClock/.68+roll(seed);
      float age=fract(loopTime)*.68,birth=uClock-age;
      seed^=mixbits(uint(floor(loopTime)+8.));
      float side=gl_VertexID%2==0?-1.:1.;
      float frame=clamp(birth*24.,0.,479.);
      vec4 gas=track(0,frame),load=track(1,frame);
      float k=side<0.?gas.x:gas.y;
      float bank=.397*sin(.68*birth+.23);
      float height=load.w+side*5.9*sin(bank);
      float energy=clamp((.67+.032*k)*sqrt(load.x/540.)*sqrt(5.4/max(2.,height)),.53,1.7);
      vec2 forward=normalize(vec2(30.6*cos(.425*birth),-102.));
      vec2 right=vec2(-forward.y,forward.x)*side;
      vec2 org=vec2(72.*sin(.425*birth),-80.-102.*birth);
      float noise=roll(seed)+roll(seed)+roll(seed)-1.5;
      float spread=roll(seed),size=roll(seed);
      kind=roll(seed);
      float mist=1.-step(.18,kind);
      float streak=sin(birth*43.+side*.7)+.56*sin(89.*birth+side*2.);
      float tip=4.7+1.58*noise+.39*streak;
      vec2 source=org+right*tip-forward*(4.25+roll(seed)*3.7+.31*height);
      float crest=surface(source,birth);
      source+=right*(.53*crest);
      float pulse=clamp(.95+.18*streak+.34*crest+.08*(load.z*1000.-1.),.35,1.4);
      float up=energy*(3.3+spread*spread*10.4)*pulse;
      vec2 lateral=right*energy*(2.4+roll(seed)*10.8)-forward*(3.+12.*roll(seed));
      float drag=mix(1.3+3.2*(1.-size),5.,mist);
      float tau=(1.-exp(-drag*age))/drag;
      vec2 wind=gas.zw+vec2(.7*sin(16.*birth),.5*cos(birth*51.));
      vec2 p=source+lateral*tau+wind*(age-tau);
      float h=crest+.04+load.y*.001+up*tau-9.81*(age-tau)/drag;
      float lift=h-surface(p,uClock);
      float life=smoothstep(.0,.022,age)*(1.-smoothstep(.24,.65,age))*smoothstep(-.06,.23,lift);
      vec4 eye=modelViewMatrix*vec4(p.x,h,p.y,1.);
      gl_Position=projectionMatrix*eye;
      float diameter=mix(.009+.036*size*size,.31+.72*size+.88*age,mist);
      gl_PointSize=clamp(887.*diameter/max(eye.w,-eye.z),1.,80.);
      vec4 illum=texture2D(uLight,(p+vec2(2560.,3800.))/5120.);
      float glitter=pow(roll(seed),7.)*(1.-mist);
      vec3 color=.64*illum.rgb*2.+(.79+.5*glitter)*vec3(1.,.867,.667)*illum.a;
      float alpha=mix(.26+.46*size,.162,mist)*life*min(1.,.53+.41*energy)*pulse;
      tint=vec4(color+vec3(.12,.16,.24)+glitter*1.8,alpha);
      if(alpha<.001||eye.z>-.65)gl_Position=vec4(2.,2.,2.,1.);
    }`,
    fragmentShader:`
    varying vec4 tint;
    varying float kind;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float r=dot(q,q);
      if(r>=1.)discard;
      float k=kind<.18?exp(-4.1*r)*(1.-r):1.-smoothstep(.08,1.,r);
      gl_FragColor=vec4(tint.rgb,tint.a*k);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const points=new T.Points(g,material);
  points.name="North Passage spray";points.userData.folkexSkip=true;
  points.frustumCulled=false;points.renderOrder=7;points.visible=false;
  return {points,count,at(t,visible){
    uniforms.uClock.value=t;
    points.visible=!!visible;
  }};
}
