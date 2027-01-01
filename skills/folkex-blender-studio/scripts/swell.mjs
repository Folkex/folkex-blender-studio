// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Focus mesh resolution near the route while retaining the far ocean.
export function focus(u,local,span){
  return Math.sign(u)*(Math.abs(u)*local+(span-local)*Math.abs(u)**4);
}
export function surfGrid(T,index=2){
  const [width,height]=[[54,136],[96,256],[192,448],[240,560]][index];
  const geo=new T.PlaneGeometry(2,2,width,height),v=geo.attributes.position;
  for(let i=0;i<v.count;i++){
    v.setXY(i,focus(v.getX(i),64,2700),focus(v.getY(i),470,3500));
  }
  geo.computeBoundingSphere();geo.boundingSphere.radius+=3;
  return geo;
}
export const swell=`
  uniform bool surf;
  uniform float t;
  vec3 train(vec2 p,vec2 wind,float lengthM,float amplitude){
    vec2 k=normalize(wind)*(6.283185/lengthM);
    float phase=dot(p,k)-sqrt(9.81*length(k))*t;
    return amplitude*vec3(sin(phase),k*cos(phase));
  }
  vec3 crossSea(vec2 p, float edge){
    vec2 bend=vec2(sin(.027*p.y+.053*p.x+.31*t),cos(.061*p.x-.043*p.y-.47*t));
    vec2 adv=p+2.16*bend+vec2(.5,-.16)*t;
    vec3 wind=train(adv,vec2(.94,-.36),6.13,.041)+train(adv+.46*bend.yx,vec2(-.76,.66),3.24,.023);
    float gust=.5+.5*sin(.17*p.x+.084*p.y-1.54*t+1.66*bend.x);
    vec3 chop=train(adv*.87+bend.yx,vec2(-.33,.97),1.53,.017);
    return wind*(.46+.49*gust)+chop*(.48+.52*gust+edge);
  }
  vec3 sea(vec2 p){
    // Break up interference between trains with long meanders and short crosswind.
    vec2 warp=vec2(sin(dot(p,vec2(.188,.095))+t*.36),cos(dot(p,vec2(.117,-.237))-t*.27));
    p+=1.5*warp+.27*warp.yx*vec2(cos(p.y*.81),sin(p.x*.93));
    vec3 a=train(p,vec2(.37,1.),19.5,.265)+train(p,vec2(-.79,1.),12.3,.105);
    a+=train(p,vec2(.75,.74),7.2,.046);
    return a;
  }
`;
// River centreline in metres at nine regular stations. Neither the
// camera rotation nor the curved jet trajectory is a river coordinate.
// Intersect the bank triangles with the still-water plane once per surface.
// Store the inside edge on each side of the channel every four host metres.
export function bankContour(meshes,centre,water=0,start=-160,rows=1151){
  if(!Number.isFinite(water+start)||!Number.isInteger(rows)||rows<65)throw RangeError("Invalid river section");
  const table=new Float32Array(rows*2).fill(1e4);
  for(const mesh of meshes){
    const g=mesh.geometry,p=g.attributes.position,ix=g.index.array;
    for(let k=0;k<ix.length;k+=3){
      const a=ix[k],b=ix[k+1],c=ix[k+2];
      const A=p.getY(a)>water,B=p.getY(b)>water,C=p.getY(c)>water;
      if(A===B&&B===C)continue;
      // Select the isolated corner so both incident edges cross the plane.
      const i=A===B?c:B===C?a:b,j=i===a?b:i===b?c:a,l=i===a?c:i===b?a:b;
      const y=p.getY(i),u=(water-y)/(p.getY(j)-y),v=(water-y)/(p.getY(l)-y);
      const x=p.getX(i),d=-p.getZ(i);
      const x0=x+u*(p.getX(j)-x),x1=x+v*(p.getX(l)-x);
      const d0=d-u*(p.getZ(j)+d),d1=d-v*(p.getZ(l)+d);
      if(Math.abs(d1-d0)<1e-7)continue;
      const lo=Math.max(0,Math.ceil((Math.min(d0,d1)-start)/4));
      const hi=Math.min(rows-1,Math.floor((Math.max(d0,d1)-start)/4));
      for(let m=lo;m<=hi;m++){
        const r=start+m*4,off=x0+(r-d0)*(x1-x0)/(d1-d0)-centre(r);
        const cell=2*m+Number(off>0);
        if(Number.isFinite(off))table[cell]=Math.min(table[cell],Math.abs(off));
      }
    }
  }
  return {table,window(origin,out){
    if(out.length!==130||!Number.isFinite(origin))throw RangeError("Expected 65 bank pairs");
    const first=2*Math.round((origin-start)/4);
    for(let i=0;i<130;i++)out[i]=table[first+i]??1e4;
  }};
}
export function riverStations(center,d,target=new Float32Array(9)){
  if(target.length!==9||!Number.isFinite(d))throw RangeError("Nine water stations required");
  const start=Math.floor(d/32)*32-64;
  for(let j=0;j<9;j++)target[j]=center(start+j*32);
  return start;
}
export const crest=`
  float foam(vec3 w,vec3 wave){
    float band=1.-smoothstep(.2,4.5,abs(abs(w.x)-54.));
    band*=smoothstep(292.,297.,-w.z)*(1.-smoothstep(1295.,1300.,-w.z));
    float shear=sin(w.x*2.6-w.z*3.1+t*.86)+.69*cos(w.z*6.9+t*.73);
    float breaker=smoothstep(.266,.48,wave.x+.062*shear);
    return clamp(band*(.37+.22*shear+.19*sin(w.z*.57+t))+breaker*.46,0.,.92);
  }
`;

// Analytic deep-water trains with two prevailing directions. Fade most of
// the swell at sheltered quay walls. Positions are world metres along -Z.
export function fetchScale(x,z){
  if(![x,z].every(Number.isFinite))throw RangeError("Invalid wave sample");
  const smooth=t=>{const k=Math.min(1,Math.max(0,t));return k*k*(3-2*k)};
  const channel=smooth((-z-187)/129)*(1-smooth((-z-1210)/174));
  return 1-channel*(.52+.29*smooth((Math.abs(x)-23)/31));
}
export const coastalSea=`
  uniform bool fetchWaves;
  float shelterFactor(vec2 q){
    float inner=smoothstep(187.,316.,-q.y)*(1.-smoothstep(1210.,1384.,-q.y));
    return 1.-inner*(.52+.29*smoothstep(23.,54.,abs(q.x)));
  }
  // Local wave packets bend the short trains. Interpolate both components
  // continuously in world space to avoid a regular grid in the sun path.
  vec2 waveSeed(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.1177,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.xx+a.yz)*a.zy)-.5;
  }
  vec2 wavePacket(vec2 p){
    vec2 b=floor(p),f=fract(p),w=f*f*(3.-2.*f);
    return mix(mix(waveSeed(b),waveSeed(b+vec2(1.,0.)),w.x),
               mix(waveSeed(b+vec2(0.,1.)),waveSeed(b+vec2(1.)),w.x),w.y);
  }
  vec3 shorelineSea(vec2 p){
    if(!fetchWaves)return sea(p);
    float zone=shelterFactor(p);
    vec2 q=p+.79*vec2(sin(dot(p,vec2(.026,.083))-t*.38),cos(dot(p,vec2(.081,-.04))-t*.31));
    float set=.82+.18*sin(dot(q,vec2(-.039,.028))-t*.37);
    vec3 longWave=train(q,vec2(.56,.93),23.7,.227)+train(q,vec2(.11,.87),16.1,.116);
    vec3 crossWave=train(q,vec2(-.91,.53),12.47,.103)+train(q,vec2(-.73,.82),6.8,.042);
    return zone*(set*longWave+(1.58-set)*crossWave);
  }
`;
