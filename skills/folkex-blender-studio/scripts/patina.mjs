// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A periodic RGBA plate. RG carries signed relief gradients, B carries roughness, A carries wear.
export function wearPlate(size=256,seed=27){
  if(!Number.isInteger(size)||size<32||size>1024)throw RangeError("Plate size");
  let n=seed;
  const rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
  const out=new Uint8Array(size*size*4),h=new Float32Array(size*size);
  const idx=(x,y)=>(x+size)%size+size*((y+size)%size);
  for(let j=0;j<h.length;j++)h[j]=.07*(rand()-.5);
  for(let k=0;k<size*3;k++){
    const x=rand()*size,y=rand()*size,l=2+rand()*size*.19,a=rand()*.55-.27;
    for(let j=0;j<l;j++)h[idx(Math.floor(x+j*a),Math.floor(y+j))]-=.36*Math.sin(j/l*Math.PI)*rand();
  }
  const sat=x=>Math.min(255,Math.max(0,Math.round(x)));
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=idx(x,y),edge=Math.min(x%64,64-x%64,y%128,128-y%128);
    const pit=(x%64===5&&y%16<2);
    if(!edge||pit)h[i]-=.34;
    const rust=rand()*.21+Math.max(0,-h[i])*.81;
    out[i*4+2]=sat(49+rust*337);out[i*4+3]=sat(563*rust);
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=4*idx(x,y);
    out[i]=sat(128+(h[idx(x-1,y)]-h[idx(x+1,y)])*200);
    out[i+1]=sat(128+(h[idx(x,y-1)]-h[idx(x,y+1)])*200);
  }
  return out;
}

export function coating(name){
  if(["Glass","Rally glazing"].includes(name))return 3;
  if(["Aluminum rim","Metal charcoal","Trim steel","Rally chrome"].includes(name))return 2;
  if(["Enamel signal","Enamel white","Rally enamel"].includes(name))return 1;
  return 0;
}
export function patina(T,root,names){
  const tile=new T.DataTexture(wearPlate(),256,256);
  tile.magFilter=T.LinearFilter;tile.minFilter=T.LinearMipmapLinearFilter;
  tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.generateMipmaps=true;
  tile.anisotropy=4;tile.needsUpdate=true;
  const changes=new Map(),finish={value:false},amount={value:0},salt={value:0};
  root.traverse(o=>{
    const m=o.material;
    if(!o.isMesh||!m?.isMeshStandardMaterial||!names.includes(m.name)||changes.has(m))return;
    const layer=coating(m.name);
    const hook=m.onBeforeCompile,key=m.customProgramCacheKey;
    const cache=key.call(m);
    changes.set(m,[hook,key,Object.hasOwn(m,"onBeforeCompile"),Object.hasOwn(m,"customProgramCacheKey")]);
    m.customProgramCacheKey=()=>cache+"|weathered-plate-v1";
    m.onBeforeCompile=function(s,r){
      hook.call(this,s,r);
      Object.assign(s.uniforms,{wearTile:{value:tile},wearAmount:layer===3?{value:0}:amount,roadSalt:salt,outerSkin:finish,coatFamily:{value:layer}});
      s.vertexShader="varying vec3 surfaceP;\n"+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        surfaceP=position;
      `);
      s.fragmentShader=`varying vec3 surfaceP;
        uniform sampler2D wearTile;
        uniform float wearAmount,roadSalt,coatFamily;
        uniform bool outerSkin;
      `+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 surfaceUV=vec2(surfaceP.x+surfaceP.y*.41,surfaceP.z+surfaceP.y*.8);
        vec4 plate=texture2D(wearTile,surfaceUV*.58);
        float grime=texture2D(wearTile,surfaceUV*.079).a;
        float exposed=wearAmount*clamp(.12+.68*plate.a+.57*grime,0.,1.);
        float dust=roadSalt*(1.-smoothstep(.3,.91,surfaceP.y+.42*grime))*(.48+plate.a);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.08,.065,.056),exposed*.73);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.71,.75),wearAmount*dust*.55);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,clamp(.18+.53*plate.b+.33*dust,.13,.97),wearAmount);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.42,exposed*(1.-min(dust,1.)));
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec2 ax=dFdx(surfaceUV),ay=dFdy(surfaceUV);
        vec3 tangent=px*ay.y-py*ax.y,bitangent=py*ax.x-px*ay.x;
        float invLen=inversesqrt(max(1e-12,max(dot(tangent,tangent),dot(bitangent,bitangent))));
        vec3 scratch=invLen*(tangent*(plate.r-.5)+bitangent*(plate.g-.5));
        normal=normalize(normal+wearAmount*.32*(scratch-normal*dot(scratch,normal)));
      `).replace("#include <lights_physical_fragment>",`
        if(outerSkin&&coatFamily>.5){
          vec3 eye=normalize(vViewPosition);
          float edge=pow(1.-clamp(abs(dot(normal,eye)),0.,1.),4.);
          vec3 rv=reflect(-eye,normal)*mat3(viewMatrix);
          float sky=smoothstep(-.08,.21,rv.y);
          vec3 sunset=mix(vec3(.055,.071,.069),vec3(.34,.57,.87),sky);
          vec2 panel=vec2(abs(surfaceP.x)+surfaceP.y*.28,surfaceP.z+surfaceP.y*.46);
          vec2 bay=panel*vec2(1.51,.82);
          vec2 delta=abs(fract(bay)-.5);
          float line=1.-smoothstep(.445,.497,max(delta.x,delta.y));
          float code=fract(sin(dot(floor(bay),vec2(43.,17.)))*1573.);
          float rivet=1.-smoothstep(.027,.074,length(delta-.41));
          float wash=texture2D(wearTile,panel*.18).b;
          if(coatFamily>2.5){
            diffuseColor.rgb*=vec3(.24,.45,.65);
            roughnessFactor=.09;metalnessFactor=.18;
            float rim=.075+.69*edge+.18*exp(-28.*abs(rv.y-.08));
            totalEmissiveRadiance+=rim*sunset;
          }else if(coatFamily>1.5){
            float stain=smoothstep(.1,.8,plate.b);
            diffuseColor.rgb*=mix(vec3(.64,.78,1.),vec3(1.,.77,.51),stain);
            metalnessFactor=.93;roughnessFactor=.186+.32*stain;
            totalEmissiveRadiance+=sunset*(.032+.087*edge);
          }else{
            float chips=smoothstep(.59,.91,plate.a+.12*(1.-line))*wearAmount;
            float enamel=(.75+.26*code)*(.66+.34*line-.27*rivet);
            diffuseColor.rgb=mix(diffuseColor.rgb*enamel,vec3(.43,.47,.51),chips);
            roughnessFactor=mix(.185+.28*wash,.48,chips);
            metalnessFactor=mix(.065,.87,chips);
            float crust=roadSalt*(1.-smoothstep(.42,.93,surfaceP.y+.5*(grime-.38)))*
              smoothstep(.24,.65,plate.a*.63+grime*.42+.28*wash+.2*abs(surfaceP.x));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.74,.81),crust);
            roughnessFactor=mix(roughnessFactor,.91,crust);
            totalEmissiveRadiance+=sunset*(.02+.15*edge)*(1.-crust);
          }
        }
        #include <lights_physical_fragment>
      `);
    };
    m.needsUpdate=true;
  });
  return {update(enabled,residue=0,lacquer=false){finish.value=!!lacquer;amount.value=enabled?1:0;salt.value=Math.min(1,Math.max(0,residue))},
    dispose(){for(const [m,[hook,key,ownHook,ownKey]] of changes){
      // An inherited hook must stay inherited so a later material pass can identify it.
      if(ownHook)m.onBeforeCompile=hook;else delete m.onBeforeCompile;
      if(ownKey)m.customProgramCacheKey=key;else delete m.customProgramCacheKey;
      m.needsUpdate=true;
    }changes.clear();tile.dispose()}};
}
