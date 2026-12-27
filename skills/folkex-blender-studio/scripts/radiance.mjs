// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Local radiance transfer for the registered North Passage valley.
const lut=`
uniform sampler2D uGather;
vec4 gatherLight(vec2 p){
  vec2 uv=(p+vec2(2560.,3800.))/5120.;
  vec2 edge=min(uv,1.-uv);
  vec4 field=texture2D(uGather,uv);
  return mix(vec4(.38,.59,.91,1.),vec4(2.*field.rgb,field.a),smoothstep(0.,.035,min(edge.x,edge.y)));
}`;
export const scattering=`
// Henyey-Greenstein relative to an isotropic scatterer. Successive orders broaden.
float hg(float mu,float g){
  return (1.-g*g)/pow(max(.001,1.+g*g-2.*g*mu),1.5);
}
vec3 orders(float mu,float tau){
  float single=.83*hg(mu,.64)+.17*hg(mu,-.23);
  float twice=hg(mu,.33);
  float higher=hg(mu,.12);
  return vec3(1.14,.787,.432)*single*exp(-tau)*.41
        +vec3(.92,.667,.452)*twice*exp(-tau*.42)*.355
        +vec3(.629,.61,.629)*higher*exp(-tau*.16)*.265;
}`;

const cloud=`
      // Six expanding intervals along the incoming sunlight, in layer units.
      float tau=0.,travel=0.,stride=.043;
      for(int k=0;k<6;k++){
        vec3 toward=p+stepSun*(travel+.5*stride);
        if(toward.y>1.)break;
        tau+=vapor(toward)*stride*5.5;
        travel+=stride;stride*=1.72;
      }
      float skyDepth=1.4*vapor(p+vec3(0.,.13,0.))+.85*vapor(p+vec3(0.,.4,0.));
      vec3 skyFill=mix(vec3(.027,.053,.120),vec3(.319,.464,.742),exp(-skyDepth));
      vec3 scatter=skyFill+.88*orders(clamp(dot(d,uSun),-1.,1.),tau);
`;
const dielectric=`
// Unpolarized dielectric interface, air into fresh water.
float waterF(float c){
  float ior=1.333;
  float ct=sqrt(1.-(1.-c*c)/(ior*ior));
  float rs=(c-ior*ct)/(c+ior*ct),rp=(ior*c-ct)/(ior*c+ct);
  return .5*(rs*rs+rp*rp);
}
float smith(float c,float a2){
  return 2.*c/(c+sqrt(a2+(1.-a2)*c*c));
}`;
const mirror=`
  vec4 value=gatherLight(p);
  float speed=length(texture2D(uSurfaceWind,weatherUV(p)).xy-.5)*48.;
  float width=clamp(.021+.0025*speed+.033*smoothstep(.08,3.,pixel),.022,.092);
  float a2=width*width;
  // Far waves span sub-pixel footprints. Blend toward the macro normal for masking.
  float resolved=1.-smoothstep(.04,1.4,pixel);
  float facing=mix(clamp(v.y,.025,1.),ndv,.82*resolved);
  float f=waterF(facing);
  vec2 uv=projected.xy/projected.w;
  vec3 R=reflect(-v,n),levelRay=reflect(-v,vec3(0.,1.,0.));
  vec3 local=mat3(viewMatrix)*(R-levelRay);
  vec2 offset=local.xy*vec2(.097,.182)*(.035+.965*resolved);
  vec2 centre=clamp(uv+offset,.009,.991);
  // Filter the actual mirrored view over an anisotropic roughness footprint.
  vec2 axis=width*vec2(.041,.094)*(.38+.62*(1.-ndv));
  vec3 refl=texture2D(tDiffuse,centre).rgb*.28;
  for(int i=0;i<8;i++){
    float phi=.785398163*float(i);
    refl+=.09*texture2D(tDiffuse,centre+axis*vec2(cos(phi),sin(phi))).rgb;
  }
  float path=depth/max(.65,sqrt(1.-(1.-ndv*ndv)/1.77689));
  vec3 through=exp(-path*vec3(.36,.139,.096));
  vec3 floorLight=vec3(.095,.237,.197)*(.26+.74*value.a);
  vec3 waterLight=vec3(.006,.085,.107)*value.rgb*(.76+.22*crest);
  vec3 sub=mix(waterLight,floorLight,through);
  vec3 radiance=(1.-f)*sub+f*mix(1.,smith(facing,a2),resolved)*refl;
  vec3 h=normalize(v+uSun);
  float nh=max(0.,dot(n,h)),nl=max(0.,dot(n,uSun));
  float D=a2/(3.14159265*pow(1.+(a2-1.)*nh*nh,2.));
  float spec=D*waterF(clamp(dot(h,v),0.,1.))*smith(ndv,a2)*smith(nl,a2)/(4.*ndv);
  radiance+=value.a*vec3(1.,.659,.342)*spec*.085*(.18+.82*resolved);
`;

function section(source,a,b,change){
  const start=source.indexOf(a),end=source.indexOf(b,start);
  if(start<0||end<=start)throw new Error("Incompatible registered shader near "+a);
  return source.slice(0,start)+change+source.slice(end);
}

export function radiance(T,layer,terrain,packet){
  const data=Uint8Array.from(atob(packet),c=>c.charCodeAt(0));
  if(data.length!==512*512*4)throw new Error("Check the 512 by 512 irradiance bake");
  const texture=new T.DataTexture(data,512,512,T.RGBAFormat);
  texture.minFilter=texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  const sky=layer.sky.material,sea=layer.lake.material,rock=terrain.material;
  if(!sea.uniforms.uSurfaceWind)throw new Error("Apply the registered wind first");
  for(const m of [sea,rock])m.uniforms.uGather={value:texture};
  rock.fragmentShader=lut+section(rock.fragmentShader,"vec3 ambient=light*ao","float frost=",`
        vec4 bounce=gatherLight(wp.xz);
        direct*=bounce.a;
        vec3 ambient=bounce.rgb*mix(.78,1.,ao);
        `);
  sea.fragmentShader=lut+dielectric+section(sea.fragmentShader,"float fresnel=.02037","float foam=",mirror);
  sky.fragmentShader=scattering+section(sky.fragmentShader,"float shade=.43","float alpha=",cloud);
  sky.needsUpdate=sea.needsUpdate=rock.needsUpdate=true;
  // Smooth the 10 m horizon grid in world coordinates before lighting a moving object.
  return function illuminate(point,key,fill){
    let sun=0,r=0,g=0,b=0;
    const x=(point.x+2560)/10-.5,z=(point.z+3800)/10-.5;
    let total=0;
    for(let i=Math.floor(x)-3;i<=Math.ceil(x)+3;i++)for(let j=Math.floor(z)-3;j<=Math.ceil(z)+3;j++){
      if(i<0||j<0||i>=512||j>=512)continue;
      const w=Math.exp(-.33*((x-i)**2+(z-j)**2)),p=4*(i+j*512);
      total+=w*255;sun+=w*data[p+3];
      r+=w*data[p];g+=w*data[p+1];b+=w*data[p+2];
    }
    if(!total)return;
    if(key)key.intensity=3.35*sun/total;
    if(fill){
      fill.color.setRGB(3.4*r/total,2.86*g/total,2.42*b/total);
      fill.groundColor.setRGB(.043,.172,.235);
      fill.intensity=1.37;
    }
  };
}
