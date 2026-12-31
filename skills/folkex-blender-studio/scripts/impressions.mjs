// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Wheel centres transformed into (cross-track offset, forward station) in metres.
export function wheelAt(p,w,center,slope){
  const a=-Math.atan(slope(p.d))-.17*p.steer,s=Math.sin(a),c=Math.cos(a);
  const d=p.d+w.x*s-w.z*c;
  return [center(p.d)+p.x+w.x*c+w.z*s-center(d),d];
}
// Only the strip behind the car is visible from a chase camera.
// Use the same samples in any seek order. No position is inferred from the throttle.
export function impressions(wheels,center,slope){
  if(wheels.length!==4)throw RangeError("Four wheel offsets required");
  const data=new Float32Array(256*4),at=(p,w)=>wheelAt(p,w,center,slope);
  const patch=(i,x)=>{data[i]=x};
  function stamp(history,now){
    data.fill(99);
    const start=now.d-28;
    for(let j=0;j<4;j++){
      let last=null;
      for(const p of history){
        if(p.t>now.t||p.d<start-3)continue;
        const w=at(p,wheels[j]);
        if(last){
          const ix=(last[1]-start)*8,end=(w[1]-start)*8;
          for(let i=Math.max(0,Math.ceil(Math.min(ix,end)));i<=Math.min(255,Math.max(ix,end));i++){
            const k=(i-ix)/(end-ix||1);
            patch(i*4+j,last[0]+(w[0]-last[0])*k);
          }
        }
        last=w;
      }
    }
    return start;
  }
  return {data,stamp};
}

// Integrate distance, not rendered frames. The fitted sample car stays in ground contact.
export function snowLoad(history,now,wheels,center,slope,sides=null){
  if(wheels.length!==4)throw RangeError("Four contact points required");
  let load=0,last=null,left=0,right=0;
  for(const p of history){
    const age=now.t-p.t;
    if(age<0||age>2.25)continue;
    if(last){
      const distance=Math.max(0,p.d-last.d);
      let pickup=0;
      for(const w of wheels){
        const [x,d]=wheelAt(p,w,center,slope);
        const ice=Math.max(0,Math.min(1,(d-260)/11,(370-d)/11,(5.15-Math.abs(x))/1.42));
        const amount=(1-.75*ice)*(.52+.31*Math.min(1,Math.abs(x)/4)+p.slip*1.73);
        pickup+=amount;
        const weight=distance*amount*.5*Math.exp(-age*.85);
        if(w.x<0)left+=weight;else right+=weight;
      }
      load+=distance*pickup*.25*Math.exp(-age*.85);
    }
    last=p;
  }
  if(sides){sides[0]=1-Math.exp(-left/21);sides[1]=1-Math.exp(-right/21)}
  return 1-Math.exp(-load/21);
}
export function wheelSnow(T,driver,wheels,center,slope){
  const track=impressions(wheels,center,slope),live=[];
  const map=new T.DataTexture(track.data,256,1,T.RGBAFormat,T.FloatType);
  const uniforms={wheelStrip:{value:map},stripStart:{value:0},compression:{value:0}};
  const step=driver.step,reset=driver.reset;
  function restart(){live.length=0;live.push({...driver.player()})}
  restart();
  const sides=new Float32Array(2);
  return {uniforms,sides,reset(){sides.fill(0);reset();restart()},step(dt,keys){
    step(dt,keys);
    live.push({...driver.player()});
    if(live.length>512)live.shift();
  },update(p,on,deposit=false){
    uniforms.compression.value=on ? .79+.21*p.slip:0;
    if(!deposit)sides.fill(0);
    if(!on&&!deposit)return 0;
    let history=live;
    if(p!==driver.player()){
      history=[];
      for(let i=Math.max(0,Math.round(p.t*60)-145);i<=Math.round(p.t*60);i++)history.push(driver.pose(i/60));
    }
    if(on){
      uniforms.stripStart.value=track.stamp(history,p);
      map.needsUpdate=true;
    }
    return deposit?snowLoad(history,p,wheels,center,slope,sides):0;
  },dispose(){map.dispose()}};
}

export const trackGLSL=`
  uniform sampler2D wheelStrip;
  uniform float stripStart,compression;
  uniform bool treadBreak;
  vec2 pressure(vec2 q){
    float k=(q.y-stripStart)*8.;
    if(compression<=0.||k<0.||k>=255.)return vec2(0.);
    vec4 a=texelFetch(wheelStrip,ivec2(int(k),0),0);
    vec4 b=texelFetch(wheelStrip,ivec2(int(k)+1,0),0);
    vec4 w=abs(q.x-mix(a,b,fract(k)));
    float d=min(min(w.x,w.y),min(w.z,w.w));
    // Perturb only the outer tread edges. Keep the measured wheel centres fixed.
    if(treadBreak){
      float churn=sin(9.7*q.y+2.8*q.x)+.57*sin(24.6*q.y-7.1*q.x)+.33*sin(41.*q.y);
      float slip=clamp((compression-.79)/.21,0.,1.);
      float reach=smoothstep(.044,.165,d);
      d=max(0.,d+reach*(.023*churn-.054*slip));
    }
    float groove=(1.-smoothstep(.112,.177,d))*compression;
    float lip=(1.-smoothstep(.017,.082,abs(d-.194)))*compression;
    return vec2(groove,lip);
  }
`;

// Ballistic arcs start at the wheel patch. Age is a deterministic phase,
// wind is lateral metres per second, and gravity uses seconds.
export function throwSnow(buffer,k,wheel,age,b,c,speed,slip,load,wind=0,separate=false){
  if(separate){
    // Clumps settle ballistically. Fine powder loses lateral momentum to drag.
    const sign=Math.sign(wheel.x),clump=b>.77;
    const gain=(.31+.79*load+.54*Math.abs(slip))*(wheel.z>0?1.13:.83);
    const up=(clump?1.03+1.78*c:1.57+2.67*c)*gain;
    const t=age*(up+Math.sqrt(up*up+2*9.81*.049))/9.81;
    const drag=clump?t:(1-Math.exp(-3.7*t))/3.7;
    buffer[k]=wheel.x+sign*(b-.5)*.142+sign*(.48+3.8*b)*drag+wind*(t-drag*.7);
    buffer[k+1]=Math.max(0,.049+up*t-4.905*t*t);
    buffer[k+2]=wheel.z+.091+speed*(clump?.3*t:.79*t-.31*drag);
    return;
  }
  const sign=Math.sign(wheel.x),up=(.78+2.89*c)*(.38+.51*load+.37*Math.abs(slip));
  const t=age*(up+Math.sqrt(up*up+2*9.81*.082))/9.81;
  buffer[k]=wheel.x+sign*(b-.5)*.18+(wind+sign*(.41+2.8*b))*t;
  buffer[k+1]=Math.max(0,.082+up*t-4.905*t*t);
  buffer[k+2]=wheel.z+.12+t*speed*(.24+.38*b);
}

// Retain the particle positions, but break up their silhouettes and feather
// the edges in the point shader. Keep a uniform bypass for the original view.
export function sprayProfile(T,points,offsets){
  const lightSlip={value:-1},twoSizes={value:false},enabled={value:false},m=points.material,g=points.geometry;
  if(g.attributes.position.count!==offsets.length)throw RangeError("Expected one seed per snow particle");
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey,base=key.call(m);
  g.setAttribute("flakeSeed",new T.BufferAttribute(Float32Array.from(offsets,v=>v[1]),1));
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    shader.uniforms.lightSlip=lightSlip;shader.uniforms.twoSizes=twoSizes;shader.uniforms.splitSpray=enabled;
    const glsl="uniform float lightSlip; uniform bool splitSpray,twoSizes; varying float particle;\n";
    shader.vertexShader=glsl+"attribute float flakeSeed;\n"+shader.vertexShader.replace("gl_PointSize = size;",`
      particle=flakeSeed;
      gl_PointSize=size*(splitSpray?.37+1.22*fract(32.4*flakeSeed):1.);
      if(twoSizes)gl_PointSize*=flakeSeed>.77?.84:1.82;`);
    shader.fragmentShader=glsl+shader.fragmentShader.replace("#include <map_particle_fragment>",`
      #include <map_particle_fragment>
      if(splitSpray){
        vec2 p=2.*gl_PointCoord-1.;
        float a=6.283*particle;
        p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
        p.x*=1.+.74*fract(14.6*particle);
        float r=length(p)+.085*sin(p.x*8.+a)*cos(p.y*11.);
        if(r>=1.)discard;
        if(lightSlip>=0.){
          float glimmer=smoothstep(-.73,.88,p.x*.83-p.y*.52);
          diffuseColor.rgb*=mix(vec3(.67,.81,1.06),vec3(1.65,1.24,.78),
            glimmer*(.49+.51*lightSlip));
          diffuseColor.a*=.73+.38*lightSlip;
        }
        if(twoSizes&&particle<=.77)diffuseColor.a*=.51*(1.-smoothstep(.24,.98,r));
        diffuseColor.a*=(1.-smoothstep(.14,1.,r))*(.58+.42*particle);
      }`);
    if(!shader.vertexShader.includes("particle=flakeSeed"))throw Error("Incompatible point shader");
  };
  m.customProgramCacheKey=()=>base+"|snow-grains";m.needsUpdate=true;
  return {update(state,dual=false,slip=null){lightSlip.value=slip===null?-1:Math.min(1,Math.abs(slip));enabled.value=!!state;twoSizes.value=!!(state&&dual)},dispose(){
    m.onBeforeCompile=prior;m.customProgramCacheKey=key;g.deleteAttribute("flakeSeed");m.needsUpdate=true;
  }};
}
