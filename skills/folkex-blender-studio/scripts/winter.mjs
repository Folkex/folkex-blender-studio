// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// All distances are metres. Pass the application's Three instance and wheel poses.
export const winterLayers=[
  ["drifts","Snow relief"],["tracks","Tread normals"],["roughness","Powder & ice"],
  ["occlusion","Contact shading"],["sky","Winter HDR sky"],["shadows","Soft cascades"],
  ["reflection","Ice reflection"],["scatter","Snow transmission"],["spray","Wheel spray"],
  ["beams","Light shafts"],["blur","Speed blur"],["grade","Colour grade"]
];
export function sprayRate(speed,slip){
  if(![speed,slip].every(Number.isFinite))throw new TypeError("Check wheel speed and slip");
  return Math.min(1,Math.abs(speed)/16)*(.28+.72*Math.min(1,Math.abs(slip)));
}
export function winterSky(T,direction=null){
  const w=512,h=256,pixels=new Float32Array(w*h*4);
  const axis=direction?.clone().normalize();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const a=(x/w-.5)*2*Math.PI,e=(y/h-.5)*Math.PI,k=Math.max(0,Math.sin(e));
    const d=axis?Math.acos(Math.max(-1,Math.min(1,Math.sin(e)*axis.y+
      Math.cos(e)*(Math.cos(a)*axis.x+Math.sin(a)*axis.z)))):Math.acos(Math.min(1,Math.sin(e)*.21+Math.cos(e)*Math.sqrt(1-.21**2)*Math.cos(a+1.83)));
    const sun=24*Math.exp(-d*d*2300)+1.45*Math.exp(-d*d*9);
    const air=Math.exp(-k*3.8);
    pixels.set([.14+.98*air+sun,.36+.69*air+sun*.68,.69+.33*air+sun*.32,1],4*(y*w+x));
  }
  const map=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType);
  map.mapping=T.EquirectangularReflectionMapping;
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return map;
}

// Height derivatives drive a repeatable two-track tangent-space normal texture.
export function treadMap(T){
  const n=256,bytes=new Uint8Array(n*n*4);
  function height(i,j){
    const x=(i/n-.5)*4, f=Math.abs(Math.abs(x)-.86);
    const ridge=Math.sin((j/n*18+f*3.2)*Math.PI*2);
    return f<.155?-.45+.18*ridge:0;
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const a=height(i-1,j)-height(i+1,j),b=height(i,j-1)-height(i,j+1);
    const l=Math.hypot(a,b,1);
    bytes.set([128+Math.round(125*a/l),128+Math.round(125*b/l),Math.round(250/l),255],4*(j*n+i));
  }
  const map=new T.DataTexture(bytes,n,n);map.wrapT=T.RepeatWrapping;
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
  map.anisotropy=4;map.needsUpdate=true;
  return map;
}

// An inexpensive depth-neighbour SSAO and forward motion pass. Draw HTML instruments afterwards.
export function roadFinish(T,renderer,w,h){
  const target=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(w,h)});
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const u={image:{value:target.texture},zTex:{value:target.depthTexture},clip:{value:new T.Vector2()},
    limited:{value:false},strength:{value:0},ao:{value:false},grade:{value:false}};
  const mat=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`varying vec2 v;
    uniform sampler2D image,zTex;
    uniform vec2 clip;
    uniform float strength;
    uniform bool ao,grade,limited;
    float depth(vec2 p){float z=texture2D(zTex,p).r;return clip.x*clip.y/(clip.y-z*(clip.y-clip.x));}
    void main(){
      float d=depth(v);
      vec3 col=texture2D(image,v).rgb;
      if(ao&&d<65.){
        float occ=0.;
        for(int i=0;i<8;i++){
          float a=float(i)*.785398;
          vec2 off=vec2(.5625*cos(a),sin(a))*.25/max(d,2.);
          float a1=d-depth(v+off),a2=d-depth(v-off);
          occ+=smoothstep(.018,.22,a1)*smoothstep(.0,.25,a1+a2)*(1.-smoothstep(.5,1.5,a1));
        }
        col*=1.-.075*occ;
      }
      vec2 delta=v-vec2(.5,.54);
      float mask=smoothstep(.2,.47,length(delta*vec2(1.65,.76)))*smoothstep(.132,.225,abs(v.x-.5)+max(0.,v.y-.52));
      if(strength>0.&&mask>0.){
        vec3 sum=col;
        if(limited){
          vec2 pixels=vec2(textureSize(image,0));
          float span=min(9.,length(delta*pixels)*.021*mask*strength)*(1.-smoothstep(18.,85.,d));
          vec2 direction=normalize(delta*pixels)/pixels;
          float count=1.;
          for(int i=1;i<6;i++){
            vec2 q=v-direction*(span*float(i)*.2);
            float weight=1.-smoothstep(.018,.09,abs(depth(q)-d)/max(.1,d));
            sum+=texture2D(image,q).rgb*weight;
            count+=weight;
          }
          col=sum/count;
        }else{
          for(int i=1;i<8;i++)sum+=texture2D(image,v-delta*(float(i)*.006*mask*strength)).rgb;
          col=sum*.125;
        }
      }
      if(grade){
        float lum=dot(col,vec3(.21,.72,.07));
        col*=mix(vec3(.79,.94,1.1),vec3(1.08,1.015,.92),smoothstep(.28,1.7,lum));
        col=1.-exp(-col*1.05);
      }else col=col/(.65+col);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat); scene.add(quad);
  return {render(world,camera,e,speed,scale=1){
    if(!(scale>0&&scale<=1))throw RangeError("Invalid road resolution");
    const x=Math.max(1,Math.round(w*scale)),y=Math.max(1,Math.round(h*scale));
    if(target.width!==x||target.height!==y)target.setSize(x,y);
    const prior=renderer.getRenderTarget();
    u.clip.value.set(camera.near,camera.far);
    u.limited.value=!!e.spindrift;
    u.strength.value=e.blur?Math.min(1.3,Math.abs(speed)/32):0;
    u.ao.value=!!e.occlusion;u.grade.value=!!e.grade;
    try{renderer.setRenderTarget(target);renderer.render(world,camera)}
    finally{renderer.setRenderTarget(prior)}
    renderer.render(scene,cam);
  },dispose(){quad.geometry.dispose();mat.dispose();target.dispose()}};
}

// Filter snow crystals by footprint and keep ruts registered in route metres.
export function compaction(slip,compression){
  if(!Number.isFinite(slip+compression))throw RangeError("Wheel load");
  return Math.min(1,Math.max(0,compression))*(1-.31*Math.min(1,Math.max(0,slip)));
}
export const pressureSnow=`
  float snowNoise(vec2 coord){
    vec2 i=floor(coord),u=fract(coord);u=u*u*(3.-2.*u);
    vec4 a=fract(sin(dot(i,vec2(57.12,19.927))+vec4(0.,57.12,19.927,77.047))*1071.45);
    return mix(mix(a.x,a.y,u.x),mix(a.z,a.w,u.x),u.y);
  }
  vec3 snowSurface(vec2 loc,vec2 fresh){
    float wav=snowNoise(loc*vec2(2.7,.46));
    float kink=sin(loc.y*.61)*.049+sin(loc.y*1.3)*.027;
    float r=abs(abs(loc.x+kink)-.86);
    float width=.137+.157*wav;
    float groove=1.-smoothstep(width*.44,width+.09,r);
    float shoulder=1.-smoothstep(.015,.125,abs(r-width-.046));
    float flake=snowNoise(loc*vec2(23.,12.));
    float visible=1.-smoothstep(.023,.14,length(fwidth(loc)));
    float speck=mix(.5,snowNoise(loc*69.),visible);
    float tread=.5+.5*sin(46.*loc.y+abs(r-.06)*36.+3.*wav);
    float packed=max(fresh.x,groove*(.55+.28*tread+.17*wav));
    float bank=smoothstep(3.75,6.,abs(loc.x));
    float bumps=(flake-.5)*.029+(wav-.5)*(.044+bank*.098)+.012*(speck-.5);
    float height=bumps*(1.-packed*.69)-.039*packed+.024*shoulder*flake+.031*fresh.y;
    return vec3(height,packed,flake*.47+speck*.33+wav*.2);
  }
`;

// Keep reflector samples inside the ice reach and away from fresh tracks.
export function iceMargin(d,x){
  if(!Number.isFinite(d+x))throw RangeError("Invalid road coordinates");
  return Math.max(0,Math.min(1,(d-260)/11,(370-d)/11,(5.15-Math.abs(x))/1.42));
}

// Original drifting snow near the twin beams, in the moving car frame.
export function snowBeams(T){
  const g=new T.BufferGeometry(),count=580,points=new Float32Array(count*3),colour=new Float32Array(count*3);
  const xyz=new T.BufferAttribute(points,3),rgb=new T.BufferAttribute(colour,3);
  g.setAttribute("position",xyz);g.setAttribute("color",rgb);
  const m=new T.PointsMaterial({size:.041,vertexColors:true,opacity:.61,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
  const root=new T.Points(g,m);root.frustumCulled=false;
  const frac=x=>x-Math.floor(x);
  return {root,update(on,t,d){
    root.visible=!!on;if(!on)return;
    for(let i=0;i<count;i++){
      const ahead=2+17*frac(i*.618033989-d/17);
      const y=2.3*frac(i*.76134-.58*t);
      const side=(i%2?1:-1)*.74;
      const x=side+3.5*(frac(i*.13977+t*.017)-.5)+.22*Math.sin(i+t*1.77);
      const radius=.1+.2*ahead;
      const light=Math.exp(-((x-side)**2+(y-.67)**2)/radius)*Math.min(1,(ahead-2)*.61,(19-ahead)/6);
      xyz.setXYZ(i,x,y,-ahead);rgb.setXYZ(i,1.53*light,.93*light,.41*light);
    }
    xyz.needsUpdate=rgb.needsUpdate=true;
  },dispose(){root.removeFromParent();g.dispose();m.dispose()}};
}

// Return clear fraction for paired powder, ruts and a finite planar ice patch.
// Call with filtered grain in [0,1]. Project onto the same road coordinates as pressure().
export const iceCoverageGLSL=`
  float iceCoverage(float extent,float grainValue,float drift,vec2 pressure){
    float clear=extent*(.655+.70*(drift-.5))-.36*pressure.x-.48*pressure.y;
    float frost=.38+.41*grainValue;
    return smoothstep(frost-.19,frost+.12,clear);
  }
  // Coarse frost survives outside the compressed rut. Fresh displaced snow
  // interrupts the specular patch along its rim.
  float pressureGlass(float extent,float grainValue,float drift,vec2 pressure,float crust){
    float pack=smoothstep(.12,.91,pressure.x);
    float rim=clamp(pressure.y+.32*crust,0.,1.);
    float exposed=extent*(.6+.76*(drift-.5)+.31*pack-.28*rim);
    float threshold=.3+.37*grainValue+.27*crust;
    return smoothstep(threshold-.21,threshold+.14,exposed);
  }`;
export function glassFraction(extent,grain,drift,compression,ridge){
  if(![extent,grain,drift,compression,ridge].every(Number.isFinite))throw TypeError("Expected finite ice samples");
  const k=extent*(.655+.70*(drift-.5))-.36*compression-.48*ridge;
  const u=Math.max(0,Math.min(1,(k-(.38+.41*grain-.19))/.31));
  return u*u*(3-2*u);
}

// CPU counterpart of pressureGlass for reproducible threshold checks.
export function rutFraction(extent,grain,drift,pressure,lip,crust){
  const samples=[extent,grain,drift,pressure,lip,crust];
  if(!samples.every(x=>Number.isFinite(x)&&x>=0&&x<=1))throw RangeError("Invalid compressed ice sample");
  const smooth=u=>{const v=Math.max(0,Math.min(1,u));return v*v*(3-2*v)};
  const rim=Math.min(1,lip+.32*crust),pack=smooth((pressure-.12)/.79);
  const exposure=extent*(.6+.76*(drift-.5)+.31*pack-.28*rim);
  return smooth((exposure-(.3+.37*grain+.27*crust)+.21)/.35);
}

// Reuse this road-space field for the roughness, normal and planar reflection.
// The first two channels are local slopes. The third is a frosted island mask.
export const iceReliefGLSL=`
  uniform float snowPixels;
  uniform bool floeRelief,rutGlaze,iceVeil,calmIce,brokenGlaze,icePores;
  // The packed centre polishes unevenly. Preserve dry tread marks and
  // erode the ridges first. Evaluate in road metres for both passes.
  float bareIce(vec2 q,vec3 pressure,vec3 relief){
    float pool=.5+.31*sin(1.73*q.x+.84*q.y+1.4*relief.y)
                    +.19*cos(3.74*q.x-.53*q.y+relief.x);
    float openPatch=smoothstep(.21,.83,pool+.23*pressure.z-.28*relief.z);
    float hard=smoothstep(.08,.82,pressure.x);
    float rim=smoothstep(.035,.76,pressure.y);
    return clamp((.11+.78*openPatch+.19*hard)*(1.-.86*rim),0.,1.);
  }
  // Wind-packed powder interrupts the mirror along the travel direction.
  // Both passes read the same pressure history without screen-space noise.
  float packedCrust(vec2 q,vec3 stateIce,vec3 field){
    float drift=sin(3.1*q.x+.75*q.y+1.7*field.y)+.63*sin(8.6*q.x-.37*q.y+field.x);
    float rake=sin(.87*q.y+2.7*q.x+1.1*sin(.41*q.y));
    float deposit=clamp(.27+.22*drift+.21*rake+.49*field.z+.3*stateIce.y-.29*stateIce.z,0.,1.);
    return smoothstep(.29,.81,deposit);
  }
  // Fixed road coordinates, shared by the snow sheet and the reflection.
  float iceWindow(vec2 road,vec3 stateIce,vec3 field){
    float crosswind=.48*sin(.62*road.y+.7*field.x)+.22*cos(road.y*1.63-.72*road.x);
    float reach=1.-smoothstep(1.7,4.56,abs(road.x)+crosswind+.58*field.z);
    float rough=.5+.5*cos(3.7*road.x+.72*road.y+1.14*field.y);
    float opening=clamp(.71+.38*stateIce.x-.61*stateIce.y-.38*rough-.22*field.z,0.,1.);
    if(calmIce){
      // The mirror and snow mesh sample the same opening in road metres.
      float border=abs(road.x+.23*sin(.41*road.y)+.17*field.y);
      float shoulder=smoothstep(1.48,3.94,border+.24*field.z);
      float crust=clamp(stateIce.y+.28*field.z,0.,1.);
      float sheet=.86+.09*stateIce.x-.37*crust-.11*rough;
      if(brokenGlaze)sheet*=1.-.84*packedCrust(road,stateIce,field);
      float exposed=mix(sheet,.36*opening,shoulder)*smoothstep(.0,.3,reach);
      if(icePores)exposed*=bareIce(road,stateIce,field);
      return clamp(exposed,0.,1.);
    }
    return reach*opening;
  }
  // Read the same metre-based wheel history for surface and reflector.
  // Return compacted track, loose rim, and the local polish fraction.
  vec3 rutState(vec2 q,vec2 wheel,vec3 field){
    float pixel=max(length(dFdx(q)),length(dFdy(q)));
    float resolve=1.-smoothstep(.014,.144,pixel*snowPixels);
    float worn=.5+.5*resolve*sin(q.y*47.1+abs(q.x)*13.7+field.x*.62);
    float sill=clamp(.86*wheel.y+.18*field.z,0.,1.);
    float groove=clamp(wheel.x*(.84+.16*worn)*(1.-sill),0.,1.);
    float reach=1.-smoothstep(3.2,5.17,abs(q.x)+.39*field.z);
    float polished=reach*clamp(.41+.56*groove-.86*sill+.21*field.y,0.,1.);
    return vec3(groove,sill,polished);
  }
  vec3 floeSample(vec2 road){
    float s=road.y*.89+sin(1.31*road.x)+.19*sin(road.y*6.7);
    float t=road.x*3.07-.21*road.y+.48*cos(s*1.36);
    float u=sin(t*3.24-.86*s)+.39*cos(1.75*t+2.27*s);
    float v=sin(s*3.+.8*t)+.21*cos(5.81*t);
    float attenuation=1.-smoothstep(.035,.42,max(fwidth(t),fwidth(s)));
    float frost=smoothstep(.16,.84,.35+.19*u+.24*v+.16*cos(t-s));
    return vec3(vec2(u,v)*attenuation,mix(.49,frost,.37+.63*attenuation));
  }
  vec2 floeContact(vec2 track,float load,float frost){
    float lip=clamp(track.y+.26*frost*track.x,0.,1.);
    float core=smoothstep(.09,.92,clamp(track.x*load,0.,1.));
    return vec2(core*(1.-.83*lip),lip);
  }
`;
export function floeContact(pressure,lip,load,frost){
  if(![pressure,lip,load,frost].every(x=>Number.isFinite(x)&&x>=0&&x<=1))throw RangeError("Invalid ice contact");
  const rim=Math.min(1,lip+.26*frost*pressure);
  const u=Math.min(1,Math.max(0,(pressure*load-.09)/.83));
  return [u*u*(3-2*u)*(1-.83*rim),rim];
}

// Expand the 3 by 3 box on the snowy receiver only. Six taps per axis
// account for fractional motion of the five-texel footprint. Preserve
// the stock kernel at radius one and leave the renderer program stable.
export function snowPenumbra(chunk){
  const soft="#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",next="#elif defined( SHADOWMAP_TYPE_VSM )";
  const i=chunk.indexOf(soft),j=chunk.indexOf(next,i);
  if(i<0||j<0||!chunk.includes("float shadowRadius"))throw Error("Incompatible snow shadow filter");
  return chunk.slice(0,i+soft.length)+`
    if(shadowRadius>1.){
      vec2 stepUV=1./shadowMapSize;
      vec2 blend=fract(shadowCoord.xy*shadowMapSize+.5);
      vec2 startUV=shadowCoord.xy-(blend+2.)*stepUV;
      float total=0.;
      for(int sy=0;sy<6;sy++){
        float wy=sy==0?1.-blend.y:sy==5?blend.y:1.;
        for(int sx=0;sx<6;sx++){
          float wx=sx==0?1.-blend.x:sx==5?blend.x:1.;
          total+=wx*wy*texture2DCompare(shadowMap,startUV+vec2(float(sx),float(sy))*stepUV,shadowCoord.z);
        }
      }
      shadow=total*.04;
    }else{
  `+chunk.slice(i+soft.length,j)+"}\n"+chunk.slice(j);
}
