// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Optional Three.js WebGL2 layers. All distances and wavelengths use scene units.
function generator(seed){
  let x=seed>>>0;
  return ()=>{ x=(Math.imul(x,1664525)+1013904223)>>>0; return x/4294967296; };
}

// Tile continuous panel relief. Use linear data for height and roughness.
export function panelMaps(T,seed=19){
  const n=512, random=generator(seed);
  const relief=new Uint8Array(n*n*4), finish=new Uint8Array(n*n*4);
  const tones=Array.from({length:32},()=>random());
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=4*(x+y*n), row=y>>7, col=x>>7;
    const u=x%128, v=y%128, grain=random()-.5;
    const border=Math.min(u,v,128-u,128-v);
    const seam=border<1.5, bevel=border>=1.5&&border<3;
    const stud=(Math.abs(u-6)<2&&Math.abs(v%16-8)<2)||
               (Math.abs(v-6)<2&&Math.abs(u%16-8)<2);
    const panel=tones[row*4+col];
    const g=seam?43:stud?75:bevel?137:128+grain*3;
    const shade=seam?66:stud?79:bevel?248:145+panel*74+grain*7;
    relief.set([g,140+85*panel+grain*22,0,255],i);
    finish.set([shade,shade,shade,255],i);
  }
  function map(bytes){
    const t=new T.DataTexture(bytes,n,n);
    t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
    t.generateMipmaps=true;t.anisotropy=4;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;
    return t;
  }
  const height=map(relief), albedo=map(finish);
  return {height,albedo,dispose(){height.dispose();albedo.dispose();}};
}

// Bind only to explicitly named, simple finishes. Keep the source materials alive.
export function surfacePass(T,root,bindings) {
  const recipes={
    enamel:{metalness:.08,roughness:.43,clearcoat:.65,clearcoatRoughness:.16},
    signal:{metalness:.02,roughness:.28,clearcoat:.58,clearcoatRoughness:.2},
    alloy:{metalness:.96,roughness:.31,clearcoat:.13,clearcoatRoughness:.16},
    graphite:{metalness:.63,roughness:.43,clearcoat:.26,clearcoatRoughness:.31},
    canopy:{metalness:.08,roughness:.073,clearcoat:1,clearcoatRoughness:.05,ior:1.53,
            specularIntensity:1,iridescence:.22,iridescenceIOR:1.42}
  };
  if(!root?.isObject3D||!bindings||Object.values(bindings).some(b=>!Object.hasOwn(recipes,b)))
    throw new Error("Choose explicit surface names and valid finishes");
  const changes=[],cache=new Map(),maps=panelMaps(T);
  let closed=false;
  root.traverse(o=>{
    const m=o.material;
    if(!o.isMesh||o.userData.folkexSkip||!m?.isMeshStandardMaterial||m.isMeshPhysicalMaterial||
       !Object.hasOwn(bindings,m.name)||m.transparent||m.alphaTest||m.userData.folkexSkip||
       Object.hasOwn(m,"onBeforeCompile")||Object.keys(m).some(k=>m[k]?.isTexture))return;
    const recipe=bindings[m.name], tiles=!!o.geometry.getAttribute("uv")&&recipe==="enamel";
    let variants=cache.get(m);
    if(!variants)cache.set(m,variants=new Map());
    if(!variants.has(tiles)){
      const mat=new T.MeshPhysicalMaterial();
      T.MeshStandardMaterial.prototype.copy.call(mat,m);
      mat.defines={STANDARD:"",PHYSICAL:""};
      mat.setValues(recipes[recipe]);
      if(tiles){
        mat.map=maps.albedo;mat.envMapIntensity=.78;mat.bumpMap=mat.roughnessMap=maps.height;
        mat.bumpScale=.039;
      }
      if(recipe==="canopy")mat.envMapIntensity=2.35;
      if(recipe==="alloy")mat.envMapIntensity=1.32;
      variants.set(tiles,mat);
    }
    const next=variants.get(tiles);
    changes.push([o,m,next]);
    o.material=next;
  });
  return {count:changes.length,restore(){
    if(closed)return;
    closed=true;
    for(const [o,m,applied] of changes) if(o.material===applied)o.material=m;
    for(const variants of cache.values())for(const m of variants.values())m.dispose();
    maps.dispose();
  }};
}

// A periodic, band-limited volume. Interpolate seeded lattices once, then sample in world space.
export function cloudField(T,seed=7321){
  const n=96, values=new Float32Array(n**3),random=generator(seed);
  const ramp=x=>x*x*(3-2*x);
  for(const [cells,gain] of [[4,.53],[8,.25],[16,.136],[32,.07],[64,.036]]){
    const r=Float32Array.from({length:cells**3},random);
    const address=(k,mul)=>[Math.floor(k*cells/n)*mul,((Math.floor(k*cells/n)+1)%cells)*mul,
                          ramp(k*cells/n%1)];
    const a=Array.from({length:n},(_,i)=>address(i,1));
    const b=Array.from({length:n},(_,i)=>address(i,cells));
    const c=Array.from({length:n},(_,i)=>address(i,cells*cells));
    let p=0;
    for(const [z,Z,t] of c)for(const [y,Y,s] of b)for(const [x,X,f] of a){
      const m=(1-f)*r[x+y+z]+f*r[X+y+z],k=(1-f)*r[x+Y+z]+f*r[X+Y+z];
      const h=(1-f)*r[x+y+Z]+f*r[X+y+Z],j=(1-f)*r[x+Y+Z]+f*r[X+Y+Z];
      values[p++]+=gain*((m*(1-s)+k*s)*(1-t)+(h*(1-s)+j*s)*t);
    }
  }
  const field=new T.Data3DTexture(Uint8Array.from(values,v=>Math.min(255,Math.round(v*250))),n,n,n);
  field.format=T.RedFormat;
  field.wrapR=field.wrapS=field.wrapT=T.RepeatWrapping;
  field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true;
  return field;
}

export const volumeFragment=/* glsl */ `
varying vec3 vWorld;
uniform vec3 uSun;
uniform highp sampler3D uVolume;
uniform float uCloudCover,uTime,uAltitude;
#ifdef FOLKEX_HDR
uniform sampler2D uSky;
uniform float uBrightness,uRotation;
#endif
float vapor(vec3 p) {
  if(p.y<=0.||p.y>=1.)return 0.;
  float h=p.y;
  float band=smoothstep(0.,.15,h)*(1.-smoothstep(.42,1.,h));
  vec3 q=vec3(p.x,h*.345,p.z)+vec3(.217,.39,.79);
  float mass=texture(uVolume,q).r;
  mass+=.35*(texture(uVolume,q*3.73+vec3(.17,.74,.41)).r-.5);
  mass+=.12*(texture(uVolume,q*12.42).r-.5);
  // Turbulent cumulus heads inside the layer. The world-locked cells rise from a common base.
  vec3 cell=vec3(p.x*1.12,p.y*.255,p.z*1.12);
  vec3 warp=cell+.057*(texture(uVolume,q.zxy*3.1).rrr-.5);
  float billow=max(max(1.-length((warp-vec3(.15,.131,-.99))*vec3(4.6,9.,5.6)),
                       1.-length((warp-vec3(.315,.117,-1.13))*vec3(4.,9.5,6.))),
                    max(1.-length((warp-vec3(-.48,.102,-1.15))*vec3(3.25,10.,5.8)),
                        1.-length((warp-vec3(.52,.132,-1.28))*vec3(4.7,7.,4.4))));
  float body=max(mass-.795+.47*uCloudCover+.167*(band-1.),
                 billow*.38+(mass-.53)*.74+(uCloudCover-.48)*.5);
  return smoothstep(.003,.142,body)*band;
}
void main(){
  vec3 d=normalize(vWorld-cameraPosition);
  float mu=max(0.,dot(d,uSun)), h=max(d.y,0.);
  vec3 sunglow=vec3(1.,.584,.258);
  float r=length(d-uSun);
  vec3 sky=mix(vec3(.71,.73,.81),vec3(.008,.112,.351),1.-exp(-h*12.));
  sky+=vec3(.149,.061,.024)*pow(mu,9.)+sunglow*(.012/(.006+r*r));
  sky+=sunglow*32.*(1.-smoothstep(.006,.009,r));
  #ifdef FOLKEX_HDR
    vec2 uv=vec2(fract(.5+(atan(d.z,d.x)+uRotation)/6.283185307),
                 .5+asin(clamp(d.y,-1.,1.))/3.141592654);
    sky=texture2D(uSky,uv).rgb*uBrightness;
  #endif
  vec3 light=vec3(0.);float tr=1.;
  if(h>.008 && uCloudCover>0.){
    float base=uAltitude, thickness=base*.72;
    float start=max(0.,(base-cameraPosition.y)/h);
    float stop=min((base+thickness-cameraPosition.y)/h,base*14.);
    float stepSize=max(0.,stop-start)/float(CLOUD_STEPS);
    vec3 metric=vec3(.207/base,1./thickness,.207/base);
    vec3 origin=(cameraPosition-vec3(0.,base,0.))*metric;
    origin.xz+=uTime*vec2(-.0028,.00063);
    vec3 stepSun=uSun*metric*base;
    vec3 random=fract(gl_FragCoord.xyx*vec3(.1031,.1030,.0973));
    random+=dot(random,random.yzx+33.33);
    float sub=fract((random.x+random.y)*random.z);
    for(int i=0;i<CLOUD_STEPS;i++){
      if(tr<.012||stepSize<.001)break;
      vec3 p=origin+d*metric*(start+(float(i)+mix(.04,.96,sub))*stepSize);
      float den=vapor(p);
      if(den<.001)continue;
      float shade=.43*vapor(p+stepSun*.062)+.66*vapor(p+stepSun*.17)
                 +.9*vapor(p+stepSun*.355)+1.05*vapor(p+stepSun*.74);
      float sunlit=exp(-2.84*shade);
      float phase=.71+.29*pow(mu,4.)+2.35*pow(mu,29.);
      vec3 ambient=mix(vec3(.058,.099,.185),vec3(.44,.54,.67),smoothstep(.04,.82,p.y));
      vec3 scatter=ambient+mix(vec3(.022,.012,.01),vec3(1.52,.94,.518),sunlit)*phase;
      scatter+=sunglow*pow(mu,82.)*exp(-1.04*shade)*.77;
      float alpha=1.-exp(-den*(stepSize/base)*5.5);
      light+=tr*scatter*alpha;
      tr*=1.-alpha;
    }
    float fade=smoothstep(.038,.105,h);
    sky=mix(sky,sky*tr+light,fade);
  }
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Disperse swells by wavelength. Use the same band definitions for displacement and slopes.
export const bands=Object.freeze([
  [ .52,-.85,46.,.46],[-.73,-.68,28.,.275],[.92,-.38,17.3,.168],
  [-.19,-.98,10.7,.109],[.61,.79,7.6,.071],[.03,-1,4.7,.042],
  [-.93,-.37,2.34,.021],[.79,-.61,1.38,.013],[-.32,-.95,.72,.006]
].map(b=>Object.freeze(b)));

const waves=/* glsl */ `
uniform float uChop, uTime, uLevel;
uniform vec4 uWaves[9];
vec3 swell(vec2 p, float limit, out vec2 slope, out float crest){
  vec3 drift=vec3(0.); slope=vec2(0.); crest=0.;
  for(int i=0;i<9;i++){
    vec4 band=uWaves[i];
    vec2 dir=normalize(band.xy);
    float k=6.2831853/band.z;
    float phase=k*dot(dir,p)-sqrt(9.81*k)*uTime+float(i)*2.456;
    float amplitude=band.w*uChop*(1.-smoothstep(band.z*.25,band.z*.78,limit));
    float w=amplitude*sin(phase);
    slope+=dir*k*amplitude*cos(phase);
    crest+=w*k;
    if(i<5)drift+=vec3(.41*dir.x*amplitude*cos(phase),w,.41*dir.y*amplitude*cos(phase));
  }
  return drift;
}
`;

export function waterMesh(T,span,detail,focus){
  const geo=new T.PlaneGeometry(span,span,detail,detail),p=geo.attributes.position;
  // Concentrate the stationary grid near a nominated reach of water. Keep the outer bounds.
  function warp(t,center){
    return (.22*t+.78*t**7)*span*.5+center*(1-t*t);
  }
  for(let i=0;i<p.count;i++)p.setXY(i,warp(p.getX(i)*2/span,focus[0]),warp(p.getY(i)*2/span,-focus[1]));
  geo.computeBoundingSphere();
  return geo;
}
export const oceanVertex=waves+`
uniform mat4 textureMatrix;
varying vec4 projected;
varying vec3 vWorld;
void main(){
  vec3 world=(modelMatrix*vec4(position,1.)).xyz;
  vec2 slope;float crest;
  vec3 shift=swell(world.xz,5.,slope,crest);
  vec3 local=position+vec3(shift.x,-shift.z,shift.y);
  vWorld=(modelMatrix*vec4(local,1.)).xyz;
  projected=textureMatrix*vec4(local,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`;

export const oceanFragment=waves+`
varying vec4 projected;
varying vec3 vWorld;
uniform vec3 uSun,color,uBreeze;
  uniform bool uRiverChop,uCrossSwell,uBankCurrent,uFootSilt;
  uniform vec2 uToeWidths[65];
  uniform float uRiverStart,uRiverCenters[9];
uniform sampler2D tDiffuse,uField;
#ifdef FOLKEX_BED
  uniform sampler2D uBed;
  uniform vec4 uBounds;
  uniform float uRange;
#endif
void main(){
  vec3 v=cameraPosition-vWorld;float dist=length(v);v/=dist;
  vec2 p=vWorld.xz;
  float pixel=max(length(dFdx(p)),length(dFdy(p)));
  vec2 slope;float crest;
  vec2 flow=texture2D(uField,(p*.028+uTime*vec2(.023,-.018))/256.).gb-.5;
  vec2 flow2=texture2D(uField,(p*.096-uTime*vec2(.062,.022))/256.).gb-.5;
  swell(p+flow*7.+flow2*1.45,.67*pixel,slope,crest);
  slope*=mix(.53,.13,smoothstep(1.,12.,pixel));
  float bed=50.;
  #ifdef FOLKEX_BED
    vec2 buv=(p-uBounds.xy)/uBounds.zw;
    if(all(greaterThan(buv,vec2(0.))) && all(lessThan(buv,vec2(1.))))
      bed=uRange*texture2D(uBed,buv).r;
  #endif
  float depth=max(0.,bed+vWorld.y-uLevel);
  float coast=exp(-.175*depth);
  vec2 wind=vec2(.26,-.42)*uTime;
  vec2 a=texture2D(uField,(p*.56+wind)/256.).gb-.5;
  vec2 b=texture2D(uField,(p*1.84-wind*1.7)/256.).gb-.5;
  vec2 ripples=a+1.06*b+.52*(texture2D(uField,(p*4.63+wind*2.36)/256.).gb-.5);
  // Only the local capillary ripples respond to this optional surface breeze.
  float breeze=length(uBreeze.xy);
  if(breeze>.01||uBreeze.z>0.){
    vec2 air=uBreeze.xy;
    vec2 adv=p-air*uTime;
    air+=uBreeze.z*vec2(3.2*sin(.048*adv.y+.74*uTime)+1.28*cos(.51*adv.y-2.85*uTime)+
      .58*sin(.89*adv.x+3.7*uTime),1.45*cos(.08*adv.x+1.57*uTime)-.68*cos(2.25*uTime));
    float speed=length(air);
    vec2 dir=air/max(speed,.01);
    float gust=smoothstep(3.,16.,speed)*(1.-smoothstep(450.,1700.,dist));
    float ripple=texture2D(uField,adv*.0027).b-.5;
    ripples+=gust*(dir*dot(ripples,dir)*.91+dir*ripple*.44);
  }
  slope+=.067*flow2+.037*flow;
  float fade=1.-smoothstep(290.,2400.,dist);
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)+uChop*vec3(.092*ripples.x,0.,.134*ripples.y));
  float bankBreak=0.,eddyShade=0.,washLine=0.;
  if(uRiverChop){
    float station=clamp((-p.y-uRiverStart)/32.,0.,7.999);
    int index=int(floor(station));
    float centreX=mix(uRiverCenters[index],uRiverCenters[index+1],fract(station));
    float bank=smoothstep(17.,46.,abs(p.x-centreX))*(1.-smoothstep(5.5,7.91,station));
    float chop=sin(.32*p.x+.58*p.y+1.3*uTime+sin(.18*p.x-.34*p.y))*cos(.19*p.y-.94*uTime);
    bankBreak=bank*(.62+.32*chop);
    if(uCrossSwell){
      // Follow the river in local tangent coordinates rather than the camera.
      vec2 tangent=normalize(vec2(uRiverCenters[index+1]-uRiverCenters[index],-32.));
      vec2 crossAxis=vec2(tangent.y,-tangent.x);
      float along=-p.y-1.61*uTime,across=p.x-centreX;
      vec2 wave=tangent*cos(.57*along+.25*across+1.6*chop)*.027
              +crossAxis*sin(1.35*across+.39*along+.77*uTime)*.048;
      float gain=bank*(1.-smoothstep(1.1,6.8,pixel));
      n=normalize(n+vec3(wave.x,0.,wave.y)*gain);
      bankBreak=clamp(bankBreak+gain*(.19+.14*chop),0.,1.);
      if(uBankCurrent){
        // Advect ripples downstream but pin sheltered water to the bank.
        float margin=abs(across)+2.1*sin(.079*p.y+.062*across)+1.4*sin(.33*p.y-.14*across);
        float lee=smoothstep(13.,36.,margin)*(1.-smoothstep(5.9,7.9,station));
        float shoal=1.-smoothstep(.45,3.1,depth);
        float shadow=lee*(.71+.19*sin(.09*p.y+.26*across)+.1*shoal);
        float turn=sin(.71*along-.42*abs(across)+.78*chop);
        vec2 swirl=crossAxis*turn+tangent*cos(.68*along+.33*across+.87*turn);
        n=normalize(n+vec3(swirl.x,0.,swirl.y)*(.041*lee+.018*shoal)*(1.-smoothstep(.35,2.3,pixel)));
        eddyShade=clamp(shadow+.18*lee*turn,0.,1.);
      }
    }
    if(uFootSilt){
      float slice=clamp((-p.y-uRiverStart)*.25,0.,63.999);
      int base=int(floor(slice));
      vec2 widths=mix(uToeWidths[base],uToeWidths[base+1],fract(slice));
      float lateral=p.x-centreX;
      float margin=(lateral>0.?widths.y:widths.x)-abs(lateral);
      float reach=smoothstep(.1,1.5,station)*(1.-smoothstep(6.,7.98,station));
      // A submerged ledge darkens a wider area than the broken foam.
      float pocket=sin(.89*p.y+.73*p.x+1.2*chop-.55*uTime);
      float shoal=reach*(1.-smoothstep(.06,3.4,abs(margin+.32*chop+.21*pocket)));
      float swash=sin(3.1*p.y+1.7*p.x+1.26*uTime+3.3*chop)*cos(2.19*p.x-.53*p.y-.93*uTime);
      float lip=1.-smoothstep(.035,1.37,abs(margin+.5*chop+.29*swash));
      float streak=smoothstep(.18,.85,.63*pocket+.51*chop+.72*swash+.21*crest);
      washLine=lip*reach*streak*.39*(1.-smoothstep(.19,1.45,pixel));
      eddyShade=max(eddyShade,(.76+.15*pocket)*shoal);
      bankBreak=clamp(bankBreak+.42*shoal,0.,1.);
    }
    n=normalize(n+bankBreak*vec3(.11*chop,0.,.08*cos(.71*p.x-.29*p.y-uTime)));
  }
  float ndv=clamp(dot(v,n),.001,1.);
  float fresnel=.02037+.97963*pow(1.-ndv,5.);
  vec2 uv=projected.xy/projected.w;
  vec2 duv=vec2(.037,.125)*n.xz*(.11+.89*fade);
  vec2 uvR=clamp(uv+duv,.004,.996);
  vec3 refl=texture2D(tDiffuse,uvR).rgb;
  vec2 blur=vec2(.001,.003)*(.26+.74*fade);
  refl=(refl*2.+texture2D(tDiffuse,uvR+blur).rgb+texture2D(tDiffuse,uvR-blur).rgb)*.25;
  if(uRiverChop){
    vec2 edge=min(uv+duv,1.-uv-duv);
    float cover=smoothstep(.004,.082,min(edge.x,edge.y));
    refl=mix(vec3(.19,.29,.35),refl,cover*(1.-.61*bankBreak));
    if(uBankCurrent)refl=mix(refl,vec3(.031,.079,.094),.62*eddyShade);
  }
  vec3 shallow=vec3(.014,.185,.175);
  vec3 sub=mix(color*vec3(.72,1.07,1.42),shallow,coast)*(.72+.4*n.y+.34*crest);
  vec3 radiance=mix(sub,refl,clamp(.064+fresnel,0.,1.));
  vec3 h=normalize(v+uSun);
  float nh=clamp(dot(n,h),0.,1.);
  float r2=mix(.0014,.0065,smoothstep(1.,12.,pixel));
  float D=r2/pow(1.+(r2-1.)*nh*nh,2.);
  vec3 sun=vec3(1.,.614,.291);
  radiance+=sun*(.024*D+.14*pow(nh,105.));
  float foam=(1.-smoothstep(.15,2.5,depth+.72*sin(dot(p,vec2(.54,.31))-1.7*uTime)))
             *smoothstep(-.38,.34,ripples.x+.5*ripples.y+crest*.76);
  foam=clamp(foam+max(0.,washLine),0.,1.);
  radiance*=1.-.26*eddyShade;
  radiance=mix(radiance,vec3(.76,.88,.94),foam*.43);
  radiance=mix(radiance,vec3(.265,.365,.51),1.-exp(-dist*.000098));
  gl_FragColor=vec4(radiance,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
