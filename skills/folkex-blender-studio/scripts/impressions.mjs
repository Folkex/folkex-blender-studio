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

export function wheelSnow(T,driver,wheels,center,slope){
  const track=impressions(wheels,center,slope),live=[];
  const map=new T.DataTexture(track.data,256,1,T.RGBAFormat,T.FloatType);
  const uniforms={wheelStrip:{value:map},stripStart:{value:0},compression:{value:0}};
  const step=driver.step,reset=driver.reset;
  function restart(){live.length=0;live.push({...driver.player()})}
  restart();
  return {uniforms,reset(){reset();restart()},step(dt,keys){
    step(dt,keys);
    live.push({...driver.player()});
    if(live.length>512)live.shift();
  },update(p,on){
    uniforms.compression.value=on ? .79+.21*p.slip:0;
    if(!on)return;
    let history=live;
    if(p!==driver.player()){
      history=[];
      for(let i=Math.max(0,Math.round(p.t*60)-145);i<=Math.round(p.t*60);i++)history.push(driver.pose(i/60));
    }
    uniforms.stripStart.value=track.stamp(history,p);
    map.needsUpdate=true;
  },dispose(){map.dispose()}};
}

export const trackGLSL=`
  uniform sampler2D wheelStrip;
  uniform float stripStart,compression;
  vec2 pressure(vec2 q){
    float k=(q.y-stripStart)*8.;
    if(compression<=0.||k<0.||k>=255.)return vec2(0.);
    vec4 a=texelFetch(wheelStrip,ivec2(int(k),0),0);
    vec4 b=texelFetch(wheelStrip,ivec2(int(k)+1,0),0);
    vec4 w=abs(q.x-mix(a,b,fract(k)));
    float d=min(min(w.x,w.y),min(w.z,w.w));
    float groove=(1.-smoothstep(.112,.177,d))*compression;
    float lip=(1.-smoothstep(.017,.082,abs(d-.194)))*compression;
    return vec2(groove,lip);
  }
`;
