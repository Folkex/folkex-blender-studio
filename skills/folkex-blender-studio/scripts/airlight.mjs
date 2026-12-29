// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Approximate single scattering along the visible segment. The host supplies linear scene color.
export function column(height,length,falloff){
  if(![height,length,falloff].every(Number.isFinite)||length<0||falloff<=0)throw RangeError("Air column");
  return Math.exp(-Math.max(0,height)/falloff)*length;
}
export function airlight(T,sun){
  const depth={value:false},density={value:0},light={value:sun.clone().normalize()};
  return {uniforms:{airDensity:density,solar:light,longView:depth},update(enabled,scale=1,longView=false){depth.value=!!longView;density.value=enabled ? .00184*scale:0},
    shader:`
      uniform bool longView;
      uniform float airDensity;
      uniform vec3 solar;
      vec3 airlight(vec3 c,vec3 at,vec3 origin,float z){
        if(airDensity==0.||z>=.999999)return c;
        vec3 leg=at-origin;
        float d=length(leg);
        float a=clamp(dot(leg/max(d,.001),solar),-1.,1.);
        float low=max(0.,min(at.y,origin.y)),high=max(0.,max(at.y,origin.y));
        float k=max(.00001,(high-low)/165.);
        float integral=exp(-low/165.)*((1.-exp(-k))/k);
        float tau=max(0.,d-32.)*airDensity*(.29+.71*integral);
        if(longView){
          float distanceMix=smoothstep(42.,640.,d);
          tau*=mix(.44,1.15,distanceMix);
        }
        vec3 trans=exp(-tau*vec3(.69,.99,1.39));
        float phase=.52*(1.+a*a);
        float mie=.088/pow(max(.02,1.46-1.36*a),1.44);
        vec3 inLight=vec3(.41,.614,.83)*phase+vec3(.92,.67,.4)*mie;
        if(longView){
          inLight=vec3(.274,.468,.731)*phase+vec3(.95,.69,.38)*mie*.71;
        }
        return mix(min(inLight,vec3(.92,.88,.85)),c,trans);
      }
    `,call:"airlight"};
}
