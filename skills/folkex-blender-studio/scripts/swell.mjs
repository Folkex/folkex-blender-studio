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
  vec3 sea(vec2 p){
    // Break up interference between trains with long meanders and short crosswind.
    vec2 warp=vec2(sin(dot(p,vec2(.188,.095))+t*.36),cos(dot(p,vec2(.117,-.237))-t*.27));
    p+=1.5*warp+.27*warp.yx*vec2(cos(p.y*.81),sin(p.x*.93));
    vec3 a=train(p,vec2(.37,1.),19.5,.265)+train(p,vec2(-.79,1.),12.3,.105);
    a+=train(p,vec2(.75,.74),7.2,.046);
    return a;
  }
`;
export const crest=`
  float foam(vec3 w,vec3 wave){
    float band=1.-smoothstep(.2,4.5,abs(abs(w.x)-54.));
    band*=smoothstep(292.,297.,-w.z)*(1.-smoothstep(1295.,1300.,-w.z));
    float shear=sin(w.x*2.6-w.z*3.1+t*.86)+.69*cos(w.z*6.9+t*.73);
    float breaker=smoothstep(.266,.48,wave.x+.062*shear);
    return clamp(band*(.37+.22*shear+.19*sin(w.z*.57+t))+breaker*.46,0.,.92);
  }
`;
