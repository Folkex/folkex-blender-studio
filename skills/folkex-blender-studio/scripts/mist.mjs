// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
export function weatherSteps(level){
  const table={low:4,medium:8,high:12,ultra:18};
  if(!Object.hasOwn(table,level))throw RangeError("Unknown weather budget");
  return table[level];
}
// Share the sky's noise field. The caller keeps ownership of the 3D texture.
export function mist(field){
  if(!field?.isData3DTexture)throw TypeError("Provide the volume from the sky layer");
  const terrain={value:false},view={value:new Float32Array(16)};
  const clock={value:0},count={value:0},density={value:0};
  return {call:"valleyMist",uniforms:{fogWorldToClip:view,fogTerrain:terrain,cloudGrid:{value:field},fogTime:clock,fogCount:count,fogDensity:density},
    update(t,enabled,level="high",strength=1,worldToClip=null){
      if(worldToClip&&(worldToClip.elements?.length!==16||!worldToClip.elements.every(Number.isFinite)))
        throw RangeError("Expected a finite world-to-clip matrix");
      terrain.value=!!(enabled&&worldToClip);
      if(terrain.value)view.value.set(worldToClip.elements);
      if(!Number.isFinite(t)||!Number.isFinite(strength))throw RangeError("Weather controls");
      clock.value=t;count.value=enabled?weatherSteps(level):0;
      density.value=Math.min(1,Math.max(0,strength));
    },shader:`
      uniform highp sampler3D cloudGrid;
      uniform bool fogTerrain;
      uniform mat4 fogWorldToClip;
      uniform int fogCount;
      uniform float fogTime,fogDensity;
      float bank(vec3 p){
        vec3 uvw=p*vec3(.0018,.0048,.0013)+vec3(-.008,.0007,.002)*fogTime;
        float billow=texture(cloudGrid,uvw).r;
        float detail=texture(cloudGrid,uvw*3.24+vec3(.7,.3,.1)).r;
        float ceiling=58.+32.*(billow-.42)+18.*sin(p.z*.009);
        float w=smoothstep(-4.,9.,p.y)*(1.-smoothstep(ceiling*.57,ceiling,p.y));
        return smoothstep(.37,.67,billow+.29*(detail-.47))*w;
      }
      vec3 valleyMist(vec3 c,vec3 at,vec3 origin,float z){
        if(fogCount==0)return c;
        vec3 dir=normalize(at-origin);
        float span=clamp(length(at-origin)-35.,0.,325.);
        if(span<=0.)return c;
        vec3 lightDir=normalize(vec3(-.52,.58,-.7));
        float stepSize=span/float(fogCount);
        float scatter=pow(max(0.,dot(dir,lightDir)),7.);
        float through=1.;
        vec3 outLight=vec3(0.);
        for(int i=0;i<18;i++){
          if(i>=fogCount||through<.16)break;
          vec3 p=origin+dir*(35.+(float(i)+.5)*stepSize);
          if(p.y>96.||p.y< -4.)break;
          float vapor=bank(p);
          if(vapor<.002)continue;
          float lit=exp(-1.65*bank(p+lightDir*29.));
          if(fogTerrain){
            vec4 point=fogWorldToClip*vec4(p+lightDir*26.,1.);
            vec3 uvz=.5+.5*point.xyz/max(.001,point.w);
            float edge=min(min(uvz.x,1.-uvz.x),min(uvz.y,1.-uvz.y));
            if(point.w>0.&&edge>0.){
              float shade=smoothstep(.0003,.0023,uvz.z-texture2D(zMap,uvz.xy).x);
              lit*=1.-.79*shade*smoothstep(.0,.06,edge);
            }
          }
          vec3 tone=mix(vec3(.24,.324,.4),vec3(.93,.79,.624),lit);
          tone+=lit*vec3(1.,.71,.47)*scatter*.97;
          float alpha=1.-exp(-.012*vapor*stepSize*fogDensity);
          outLight+=through*alpha*tone;
          through*=1.-alpha;
        }
        return c*through+outLight;
      }
    `};
}
