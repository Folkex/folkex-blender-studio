// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// An analytic HDR sky and ground bounce lobe for the specular environment.
export function irradiance(y,cosine){
  const sky=Math.max(0,y),sun=Math.pow(Math.max(0,cosine),360)*17;
  const high=[.18,.44,.98],low=[.89,.84,.7];
  return low.map((v,i)=>Math.max(0,y>=0?v+(high[i]-v)*Math.sqrt(sky)+sun*[1,.79,.52][i]:
    [.095,.12,.117][i]+.31*(1+y)**6));
}
function horizon(T,direction){
  const width=256,height=128,rgba=new Uint16Array(width*height*4);
  const ray=new T.Vector3();
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const v=Math.PI*((j+.5)/height-.5),u=2*Math.PI*((i+.5)/width-.5);
    ray.set(Math.cos(v)*Math.cos(u),Math.sin(v),Math.cos(v)*Math.sin(u));
    const c=irradiance(ray.y,ray.dot(direction));
    rgba.set([...c,1].map(T.DataUtils.toHalfFloat),4*(i+j*width));
  }
  const map=new T.DataTexture(rgba,width,height,T.RGBAFormat,T.HalfFloatType);
  map.mapping=T.EquirectangularReflectionMapping;
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return map;
}
// Quantize the two coordinates that actually move the shadow in the light plane.
export function anchorSun(T,axis,radius,size){
  if(!axis.lengthSq()||radius<=0||size<1)throw RangeError("Shadow volume");
  const dir=axis.clone().normalize(),step=2*radius/size;
  const right=new T.Vector3(0,1,0);
  if(Math.abs(dir.y)>.995)right.set(1,0,0);
  right.cross(dir).normalize();
  const up=dir.clone().cross(right).normalize();
  const snap=x=>Math.round(x/step)*step;
  return (out,p)=>out.copy(dir).multiplyScalar(p.dot(dir))
    .addScaledVector(right,snap(p.dot(right))).addScaledVector(up,snap(p.dot(up)));
}
// Fit a dedicated moving key light to a local volume around the vehicle.
export function alpineLight(T,renderer,world,sun,fill,roots,{radius=119,size=1536,singlePass=false}={}){
  const start=sun.position.clone(),dir=start.clone().normalize(),sky=horizon(T,dir);
  const anchor=anchorSun(T,dir,radius,size);
  const old={sun:sun.color.clone(),hemisphere:fill.color.clone(),ground:fill.groundColor.clone(),env:world.environment,gain:world.environmentIntensity,fill:fill.intensity,power:sun.intensity,
    enabled:renderer.shadowMap.enabled,target:sun.target,cast:sun.castShadow,shadow:sun.shadow};
  const target=new T.Object3D(),shadow=sun.shadow.clone(),actors=[];
  for(const root of roots)root.traverse(o=>{
    if(!o.isMesh||o.material.transparent)return;
    actors.push([o,o.castShadow,o.receiveShadow]);
  });
  shadow.mapSize.set(size,size);
  // One host update may feed both a reflection target and the opaque pass.
  if(singlePass)shadow.autoUpdate=false;
  Object.assign(shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:.5,far:radius*5});
  shadow.camera.updateProjectionMatrix();shadow.bias=-.00016;shadow.normalBias=.105;shadow.radius=1.7;
  world.add(target);
  function update(p,on=true,stable=false){
    if(on&&stable){
      sun.color.set(0xffe4c4);fill.color.set(0xbad8ff);fill.groundColor.set(0x777f83);
    }else{
      sun.color.copy(old.sun);fill.color.copy(old.hemisphere);fill.groundColor.copy(old.ground);
    }
    for(const [o,c,r] of actors){o.castShadow=on||c;o.receiveShadow=on||r}
    fill.intensity=on ? .68:old.fill;sun.intensity=on?3.65:old.power;
    world.environment=on?sky:old.env;world.environmentIntensity=on ? .68:old.gain;
    renderer.shadowMap.enabled=on||old.enabled;
    sun.castShadow=on||old.cast;sun.shadow=on?shadow:old.shadow;sun.target=on?target:old.target;
    if(on){
      if(singlePass)shadow.needsUpdate=true;
      const step=2*radius/size;
      if(stable)anchor(target.position,p);
      else target.position.copy(p).multiplyScalar(1/step).round().multiplyScalar(step);
      sun.position.copy(target.position).addScaledVector(dir,radius*2.45);
    }else sun.position.copy(start);
  }
  return {update,dispose(){update(start,false);target.removeFromParent();sky.dispose();shadow.dispose()}};
}

// One local irradiance sample along the same moving cloud layer as the outdoor sky.
// Continuous trilinear lookup avoids a new full-screen or shadow-map pass.
export function skyTransmission(sky,p){
  const {uSun,uVolume,uTime,uAltitude,uCloudCover}=sky.material.uniforms;
  if(!uVolume||uCloudCover.value<=0||!sky.visible)return 1;
  const {data,width:n}=uVolume.value.image,dir=uSun.value,h=uAltitude.value;
  if(dir.y<=.01||!Number.isFinite(h)||h<=0)return 1;
  const lookup=(x,y,z)=>{
    const a=x*n-.5,b=y*n-.5,c=z*n-.5;
    const i=Math.floor(a),j=Math.floor(b),k=Math.floor(c);
    const wrap=x=>(x%n+n)%n;
    let v=0;
    for(let dx=0;dx<2;dx++)for(let dy=0;dy<2;dy++)for(let dz=0;dz<2;dz++){
      const index=wrap(i+dx)+n*(wrap(j+dy)+n*wrap(k+dz));
      v+=data[index]*(1-Math.abs(a-i-dx))*(1-Math.abs(b-j-dy))*(1-Math.abs(c-k-dz));
    }
    return v/255;
  };
  let occlusion=0;
  for(const v of [.13,.29,.48,.64]){
    const reach=(h*(1+.72*v)-p.y)/dir.y;
    const x=.217+(p.x+reach*dir.x)*.207/h-.0028*uTime.value;
    const y=.39+v*.345,z=.79+(p.z+reach*dir.z)*.207/h+.00063*uTime.value;
    const mass=lookup(x,y,z)+.35*(lookup(x*3.73+.17,y*3.73+.74,z*3.73+.41)-.5);
    const a=Math.min(1,Math.max(0,(mass-.795+.47*uCloudCover.value)/.142));
    occlusion+=a*a*(3-2*a);
  }
  return 1-.088*occlusion;
}
// Direct and sky light remain separate. Evaluate after restoring the
// scene lights each frame, before the atmospheric transmission pass.
export function lightBalance(elevation,transmission=1){
  if(![elevation,transmission].every(Number.isFinite))throw RangeError("Invalid illumination");
  const sat=t=>Math.max(0,Math.min(1,t));
  const grazing=(1-sat(elevation))**1.4;
  const clear=sat(transmission);
  return {rim:1+(.12+.26*grazing)*clear,shade:1-.13*clear,blue:1+.13*grazing};
}
export function daylight(sun,fill,world,sky,point,linked=false){
  const k=skyTransmission(sky,point);
  if(linked){
    const solar=sun.position.clone().sub(sun.target.position).normalize();
    const {rim,shade,blue}=lightBalance(solar.y,k);
    sun.color.r*=rim;sun.color.g*=1.025;sun.color.b*=.9;
    fill.color.r*=.85;fill.color.b*=blue;fill.intensity*=shade;
  }
  sun.intensity*=k;
  fill.intensity*=1.06+.52*(1-k);
  world.environmentIntensity*=.87+.13*k;
  world.fog.density*=.84+.41*(1-k);
  return k;
}

// Receiver-space illumination. Project to sea level along the fixed sun direction.
// The host sky scrolls, so one sampled sheet serves both the live and reflected views.
export function lightShift(p,sun,h,t){
  if(!(sun.y>.01&&h>0&&Number.isFinite(h+t)))throw RangeError("Sun or cloud layer");
  return [p.x-p.y*sun.x/sun.y-.0028*t*h/.207,p.z-p.y*sun.z/sun.y+.00063*t*h/.207];
}
export function cloudBanks(T,world,sky,{direction=null,water=null,winter=false}={}){
  const fields=sky?.material?.uniforms;
  const dir=direction||fields.uSun.value,h=winter?800:fields.uAltitude.value;
  const layer=winter?null:{visible:true,material:{uniforms:{...fields,uTime:{value:0}}}};
  const w=96,n=192,span=winter?1700:5600,width=winter?780:3200;
  const sample=(x,z)=>winter?.86+.083*Math.cos(x*.037-z*.019)+.047*Math.sin(z*.048+x*.021):
    skyTransmission(layer,{x,y:0,z});
  const bytes=new Uint8Array(w*n);
  for(let j=0;j<n;j++)for(let i=0;i<w;i++){
    bytes[i+w*j]=Math.round(255*sample(((i+.5)/w-.5)*width,((j+.5)/n-.85)*span));
  }
  const sheet=new T.DataTexture(bytes,w,n,T.RedFormat);
  sheet.minFilter=sheet.magFilter=T.LinearFilter;sheet.needsUpdate=true;
  const flow={value:new T.Vector4()},active={value:false},baseline={value:1};
  const cloudDebug={value:0};
  const contrast={value:false};
  const uniforms={cloudRim:contrast,cloudDebug,cloudTile:{value:sheet},cloudFlow:flow,cloudGain:baseline,cloudShade:active};
  const code=`uniform int cloudDebug;
    uniform sampler2D cloudTile;
    uniform vec4 cloudFlow;
    uniform float cloudGain;
    uniform bool cloudShade,cloudRim;
    float cascadeLight(float sampleValue){
      float edge=smoothstep(.68,.97,sampleValue);
      return clamp(sampleValue*(.76+.26*edge),.48,1.);
    }
    float cloudAt(vec3 point){
      vec2 uv=(point.xz-point.y*cloudFlow.xy+cloudFlow.zw)/vec2(${width}.0,${span}.0)+vec2(.5,.85);
      float base=texture2D(cloudTile,clamp(uv,0.,1.)).r;
      return cloudRim?cascadeLight(base):base;
    }
  `;
  const records=new Map();
  let installed=false;
  function release(m){
    const binding=records.get(m);if(!binding)return;
    const {hook,key,attach,ownHook,ownKey}=binding;
    if(m.onBeforeCompile===attach){
      if(ownHook)m.onBeforeCompile=hook;else delete m.onBeforeCompile;
      if(ownKey)m.customProgramCacheKey=key;else delete m.customProgramCacheKey;
      m.needsUpdate=true;
    }
    records.delete(m);
  }
  function install(root){
    root.traverse(o=>{
      const m=o.material;
      if(!m?.isMeshStandardMaterial||m.transparent||records.has(m))return;
      const hook=m.onBeforeCompile,key=m.customProgramCacheKey,base=key.call(m);
      function attach(shader,r){
        hook.call(this,shader,r);
        Object.assign(shader.uniforms,uniforms);
        shader.vertexShader="varying vec3 cloudWorld;\n"+shader.vertexShader.replace("#include <project_vertex>",`
          vec4 cloudPoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            cloudPoint=instanceMatrix*cloudPoint;
          #endif
          cloudWorld=(modelMatrix*cloudPoint).xyz;
          #include <project_vertex>
        `);
        shader.fragmentShader=code+"varying vec3 cloudWorld;\n"+shader.fragmentShader.replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          if(cloudShade){
            float k=cloudAt(cloudWorld);
            reflectedLight.directDiffuse*=k/cloudGain;
            reflectedLight.directSpecular*=k/cloudGain;
            reflectedLight.indirectDiffuse*=1.+.22*(cloudGain-k);
            if(cloudRim){
              float lee=clamp(1.-k,0.,1.);
              reflectedLight.indirectDiffuse*=vec3(1.-.36*lee,1.-.1*lee,1.+.21*lee);
              reflectedLight.directDiffuse*=vec3(1.02,.994,.955);
              vec3 shine=reflectedLight.directSpecular;
              float energy=max(shine.r,max(shine.g,shine.b));
              reflectedLight.directSpecular=shine/(1.+.21*max(energy-1.12,0.));
            }
          }
        `).replace("#include <opaque_fragment>",`
          if(cloudDebug==1)outgoingLight=reflectedLight.directDiffuse+reflectedLight.directSpecular;
          if(cloudDebug==2)outgoingLight=vec3(clamp((cloudAt(cloudWorld)-.64)/.36,0.,1.));
          #include <opaque_fragment>
        `);
      }
      const ownHook=Object.hasOwn(m,"onBeforeCompile"),ownKey=Object.hasOwn(m,"customProgramCacheKey");
      m.onBeforeCompile=attach;m.customProgramCacheKey=()=>base+"|bank-sun";
      m.needsUpdate=true;records.set(m,{hook,key,attach,ownHook,ownKey});
    });
  }
  // Reflection captures already contain shaded geometry. Apply transmission only to the local glint.
  const old=water?.fragmentShader;
  if(water){
    Object.assign(water.uniforms,uniforms);
    const waves=old.replace("vec2 p=vWorld.xz*vec2(.23,.65);",`
      vec2 p=vWorld.xz*vec2(.23,.65);
      if(cloudRim){
        vec2 drift=sin(vWorld.zx*vec2(.049,.087)+.49*cos(vWorld.xz*.126));
        p+=drift*vec2(2.3,1.6);
      }`).replace("grad*=uChop",`
      if(cloudRim){
        float reach=smoothstep(.14,.92,cloudAt(vWorld));
        grad*=mix(.41,1.,reach)*(.82+.22*sin(vWorld.z*.063+vWorld.x*.14));
      }
      grad*=uChop`).replace("vec2 chop=wp.xz+.23*vec2(a,b);",`
      vec2 chop=wp.xz+.23*vec2(a,b);
      if(cloudRim){
        vec2 crossSea=vec2(cos(.08*wp.z+.16*t),sin(.19*wp.x-.075*t));
        chop+=crossSea*vec2(.91,1.27);
        float shelter=smoothstep(23.,58.,abs(wp.x));
        swellBand.yz*=1.-.46*shelter;
        n.xz+=.023*crossSea*(1.-.68*shelter);
      }`);
    water.fragmentShader=code+waves.replace("peak*7.5+glitter*.42",
      "(peak*(cloudRim?4.2:7.5)+glitter*.42)*(cloudShade?cloudAt(vWorld):1.)").replace(
      "water+glint*vec3","water+glint*(cloudShade?cloudAt(wp):1.)*vec3");
    water.needsUpdate=true;
  }
  return {bind:install,unbind:root=>root.traverse(o=>release(o.material)),
    inspect(mode=0){cloudDebug.value=mode},probe(p,t){return sample(...lightShift(p,dir,h,t))},
    update(t,on,gain=1,soft=false){
      contrast.value=!!(on&&soft&&(winter||sky.visible));
      if(!installed){install(world);installed=true}
      active.value=!!on&&(winter||sky.visible);baseline.value=gain;
      const [x,z]=lightShift({x:0,y:0,z:0},dir,h,t);
      flow.value.set(dir.x/dir.y,dir.z/dir.y,x,z);
    },dispose(){
      for(const m of records.keys())release(m);
      if(water){
        water.fragmentShader=old;water.needsUpdate=true;
        for(const k in uniforms)delete water.uniforms[k];
      }
      records.clear();sheet.dispose();
    }};
}
