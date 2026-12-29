// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
export function curve(x){
  x=Math.max(0,x);
  return Math.min(1,x*(2.51*x+.03)/(x*(2.43*x+.59)+.14));
}
// The world buffer stays linear until this stage. UI and display transfer follow it.
export function cinema(){
  const grade={value:false},exposure={value:.96},glare={value:.19};
  return {uniforms:{grade,exposure,glare},call:"cinema",grade,
    update(on,ev=0,bloom=.19){
      if(!Number.isFinite(ev)||!Number.isFinite(bloom))throw RangeError("Exposure and bloom must be finite");
      grade.value=!!on;exposure.value=.96*2**Math.min(3,Math.max(-3,ev));
      glare.value=Math.min(.45,Math.max(0,bloom));
    },shader:`
      uniform bool grade;
      uniform float exposure,glare;
      float grey(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
      vec3 filmCurve(vec3 c){
        c=max(vec3(0.),c);
        return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
      }
      vec3 cinema(vec3 color,vec3 at,vec3 origin,float z){
        if(!grade)return color;
        vec2 px=1./size;
        vec3 avg=vec3(0.),bright=vec3(0.);
        vec3 center=texture2D(source,tex).rgb;
        float lo=grey(center),hi=lo;
        for(int j=0;j<4;j++){
          float a=float(j)*1.57079633;
          vec2 delta=px*vec2(cos(a),sin(a));
          vec3 c=texture2D(source,tex+delta).rgb;
          avg+=.25*c;
          lo=min(lo,grey(c));hi=max(hi,grey(c));
        }
        float edge=smoothstep(.08,.54,hi-lo);
        color+=clamp(avg-center,-.16,.16)*.31*edge;
        if(glare>0.){
          int taps=glare<.16?8:16;
          for(int i=0;i<16;i++){
            if(i>=taps)break;
            float j=(float(i)+.5)*16./float(taps),angle=(float(i)+.5)*2.4;
            vec2 delta=px*vec2(cos(angle),sin(angle))*(2.+j*j*.064);
            vec3 c=texture2D(source,tex+delta).rgb;
            bright+=min(vec3(5.),c)*smoothstep(.79,2.2,grey(c))/float(taps);
          }
        }
        vec2 r=tex-.5;
        color=(color+bright*glare)*exposure*(1.05-.45*dot(r,r));
        float light=smoothstep(.07,.76,grey(color));
        color*=mix(vec3(.934,.996,1.065),vec3(1.065,1.028,.956),light);
        color=mix(vec3(grey(color)),color,1.12);
        return filmCurve(color);
      }
    `};
}
