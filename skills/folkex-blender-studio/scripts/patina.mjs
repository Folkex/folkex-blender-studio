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
// Attach a local coordinate set to rigid child meshes. Repeated geometry may have different pivots.
export function panelCoordinates(T,root,names){
  const original=[];
  root.traverse(o=>{
    if(!o.isMesh||!o.geometry?.attributes?.position||o.isSkinnedMesh||o.isInstancedMesh||!names.includes(o.material?.name)||!o.material.isMeshStandardMaterial)return;
    const matrix=new T.Matrix4();
    for(let part=o;part&&part!==root;part=part.parent){
      if(part.matrixAutoUpdate)part.updateMatrix();
      matrix.premultiply(part.matrix);
    }
    const g=o.geometry.clone(),p=g.attributes.position.clone();
    p.applyMatrix4(matrix);g.setAttribute("bodyLocal",p);
    original.push([o,o.geometry,g]);o.geometry=g;
  });
  return ()=>{for(const [o,source,g] of original){if(o.geometry===g)o.geometry=source;g.dispose()}original.length=0};
}
// The sample uses a twin nacelle at +/-0.96, a 0.16 ring pitch and six collars.
export function engineBand(z){
  return z>=3.92&&z<4.88?Math.floor((z-3.92+1e-9)/.16):-1;
}
export function patina(T,root,names){
  const panels={value:false};
  let restore;
  const tile=new T.DataTexture(wearPlate(),256,256);
  tile.magFilter=T.LinearFilter;tile.minFilter=T.LinearMipmapLinearFilter;
  tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.generateMipmaps=true;
  tile.anisotropy=4;tile.needsUpdate=true;
  const pickup={value:[-1,-1]};
  const changes=new Map(),finishWear={value:false},runoffWear={value:false},weathered={value:false},lowSalt={value:false},tempered={value:false},optics={value:false},finish={value:false},amount={value:0},salt={value:0};
  // Material programs may retain their first uniform bindings when a
  // finish is restored. Keep both values and texture alive for this body.
  let closed=false;
  function bind(){
    if(closed)throw Error("Disposed patina");
    restore??=panelCoordinates(T,root,names);
    root.traverse(install);
  }
  function install(o){
    const m=o.material;
    if(!o.isMesh||!m?.isMeshStandardMaterial||!names.includes(m.name)||changes.has(m))return;
    const layer=coating(m.name);
    const hook=m.onBeforeCompile,key=m.customProgramCacheKey;
    const cache=key.call(m);
    changes.set(m,[hook,key,Object.hasOwn(m,"onBeforeCompile"),Object.hasOwn(m,"customProgramCacheKey")]);
    m.customProgramCacheKey=()=>cache+"|weathered-plate-v1";
    m.onBeforeCompile=function(s,r){
      hook.call(this,s,r);
      Object.assign(s.uniforms,{carShell:{value:m.name.startsWith("Rally")||m.name==="Trim steel"&&names.includes("Rally enamel")},finishWear,runoffWear,weathered,lowSalt,tempered:tempered,flightSkin:optics,fitted:panels,wearTile:{value:tile},wearAmount:layer===3?{value:0}:amount,wheelPickup:pickup,roadSalt:salt,outerSkin:finish,coatFamily:{value:layer}});
      s.vertexShader="attribute vec3 bodyLocal; uniform bool fitted; varying vec3 surfaceP;\n"+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        surfaceP=fitted?bodyLocal:position;
      `);
      s.fragmentShader=`varying vec3 surfaceP;
        uniform sampler2D wearTile;
        uniform float wearAmount,roadSalt,coatFamily;
        uniform vec2 wheelPickup;uniform bool outerSkin,fitted,flightSkin,carShell,tempered,lowSalt,weathered,runoffWear,finishWear;
      `+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 surfaceUV=vec2(surfaceP.x+surfaceP.y*.41,surfaceP.z+surfaceP.y*.8);
        vec4 plate=texture2D(wearTile,surfaceUV*.58);
        float grime=texture2D(wearTile,surfaceUV*.079).a;
        float exposed=wearAmount*clamp(.12+.68*plate.a+.57*grime,0.,1.);
        float dust=roadSalt*(1.-smoothstep(.3,.91,surfaceP.y+.42*grime))*(.48+plate.a);
        float span=clamp((abs(surfaceP.x)-.65)/6.22,0.,1.);
        float chord=(surfaceP.z+3.-4.93*span)/max(.6,5.92-4.81*span);
        float axle=min(abs(surfaceP.z+1.35),abs(surfaceP.z-1.32));
        float arch=exp(-2.6*axle)*smoothstep(.48,1.,abs(surfaceP.x));
        float rear=smoothstep(.93,2.04,surfaceP.z)*smoothstep(.28,.89,abs(surfaceP.x));
        float grit=texture2D(wearTile,vec2(abs(surfaceP.x)*.83+surfaceP.z*.07,surfaceP.y*.51)).a;
        if(fitted){
          dust*=clamp(.2+1.8*arch+rear*.73,0.,1.);
          exposed*=.31+.48*grime;
        }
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
          if(fitted){
            // Swept wing ribs and trailing control surface. Car cuts follow sill, roof and door stations.
            float rib=min(min(abs(span-.31),abs(span-.47)),min(abs(span-.62),abs(span-.76)));
            float control=min(abs(chord-.73),abs(chord-.824));
            float seam=min(rib*6.22,control*max(.6,5.92-4.81*span));
            float along=rib*6.22<control?surfaceP.z:surfaceP.x;
            if(carShell){
              seam=min(abs(surfaceP.y-.97),min(abs(surfaceP.z+.74),abs(surfaceP.z-1.36)));
              seam=min(seam,abs(abs(surfaceP.x)-.79));
              along=surfaceP.x+surfaceP.y;
            }else if(span<.06||chord<0.||chord>1.){
              seam=min(abs(surfaceP.z-2.45),abs(surfaceP.z-3.36));
            }
            float aa=clamp(fwidth(seam),.002,.058);
            line=smoothstep(.003,.012+aa,seam);
            rivet=1.-smoothstep(.009,.024+aa,length(vec2(seam-.047,(fract(along*6.)-.5)/6.)));
            code=.76+.15*sin(surfaceP.z*.71)+.09*wash;
          }
          // Pixel coverage of a panel line in body-space metres. Fade the
          // rivets before the seams as projected scale decreases.
          float pitch=max(length(dFdx(surfaceP)),length(dFdy(surfaceP)));
          if(tempered){
            rivet*=1.-smoothstep(.012,.048,pitch);
            line=mix(1.,line,1.-smoothstep(.041,.18,pitch));
          }
          if(coatFamily>2.5){
            diffuseColor.rgb*=vec3(.24,.45,.65);
            roughnessFactor=.09;metalnessFactor=.18;
            float rim=.075+.69*edge+.18*exp(-28.*abs(rv.y-.08));
            if(fitted){
              float fresnel=.045+.94*edge;
              roughnessFactor=.078+.068*wash;
              rim=.048+.6*fresnel+.12*exp(-49.*abs(rv.y-.08));
              diffuseColor.rgb*=vec3(.81,.96,1.08);
            }
              if(flightSkin){
              float arc=exp(-42.*abs(rv.y-.24));
              roughnessFactor=.052+.046*wash;
              metalnessFactor=.06;
              rim=min(.46,.034+.37*edge+.085*arc);
              diffuseColor.rgb*=vec3(.52,.83,.94);
              if(tempered){
                float horizon=exp(-abs(rv.y-.06)*14.);
                vec3 skylight=mix(vec3(.018,.03,.043),vec3(.114,.215,.33),smoothstep(-.08,.4,rv.y));
                totalEmissiveRadiance+=skylight*(.25+.72*edge)+sunset*.09*horizon;
                if(weathered){
                  // Retain the canopy hue when the reflected direction crosses the horizon.
                  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.052,.067),.46);
                  totalEmissiveRadiance*=vec3(.72,.79,.88);
                }
                rim*=.48;roughnessFactor=.076+.035*wash;
              }
            }
            totalEmissiveRadiance+=rim*sunset;
          }else if(coatFamily>1.5){
            float stain=smoothstep(.1,.8,plate.b);
            diffuseColor.rgb*=mix(vec3(.64,.78,1.),vec3(1.,.77,.51),stain);
            if(fitted&&!carShell){
              float heat=smoothstep(2.98,4.72,surfaceP.z)*(1.-smoothstep(.6,.92,abs(abs(surfaceP.x)-.96)));
              diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.67,.42,.24),vec3(.25,.34,.63),stain),heat);
              stain=mix(stain,.79,heat);
            }
            metalnessFactor=.93;roughnessFactor=.186+.32*stain;
            if(flightSkin){
              vec2 bore=vec2(abs(surfaceP.x)-.96,surfaceP.y);
              float ring=clamp(floor((surfaceP.z-3.92)/.16),0.,5.);
              float nozzle=step(3.92,surfaceP.z)*(1.-step(4.88,surfaceP.z))*(1.-smoothstep(.69,.74,length(bore)));
              float bands=fract((surfaceP.z-3.92)/.16);
              float lip=1.-smoothstep(.04,.12+min(fwidth(bands),.24),min(bands,1.-bands));
              vec3 burnt=mix(vec3(.65,.42,.26),vec3(.25,.41,.64),.2+.12*ring);
              diffuseColor.rgb*=mix(vec3(1.12),burnt*(1.26-.45*lip),nozzle);
              roughnessFactor=mix(.119+.108*wash,.27+.052*mod(ring,2.)+.095*lip,nozzle);
              if(tempered){
                float arc=atan(bore.y,abs(bore.x)+.0001);
                float seam=abs(fract(arc*3.82+.064*ring)-.5);
                float joint=(1.-smoothstep(.035,.13,seam))*(1.-smoothstep(.03,.11,pitch));
                vec3 oxide=mix(vec3(.32,.24,.18),vec3(.105,.135,.19),smoothstep(.1,4.9,ring));
                float end=smoothstep(4.68,4.85,surfaceP.z);
                vec3 steel=mix(oxide*(.74+.29*wash),vec3(.36,.32,.25),lip*(1.-end));
                diffuseColor.rgb=mix(diffuseColor.rgb,steel*(1.-.66*joint),nozzle);
                roughnessFactor=mix(max(.22,roughnessFactor),.27+.19*stain+.13*joint,nozzle);
                totalEmissiveRadiance+=nozzle*end*vec3(.36,.088,.018)*(1.-.81*joint);
              }
              totalEmissiveRadiance+=sunset*(.048+.16*edge)*(1.-.6*nozzle);
            }else totalEmissiveRadiance+=sunset*(.032+.087*edge);
          }else{
            float chips=smoothstep(.59,.91,plate.a+.12*(1.-line))*wearAmount;
            if(fitted)chips*=.13+.87*(1.-line)+.54*rivet;
            float enamel=(.75+.26*code)*(.66+.34*line-.27*rivet);
            diffuseColor.rgb=mix(diffuseColor.rgb*enamel,vec3(.43,.47,.51),chips);
            roughnessFactor=mix(.185+.28*wash,.48,chips);
            metalnessFactor=mix(.065,.87,chips);
            float crust=roadSalt*(1.-smoothstep(.42,.93,surfaceP.y+.5*(grime-.38)))*
              smoothstep(.24,.65,plate.a*.63+grime*.42+.28*wash+.2*abs(surfaceP.x));
            if(fitted){
              float spray=clamp(.12+1.15*arch+1.17*rear,0.,1.);
              float margin=.39+.37*spray+.095*sin(35.*surfaceP.x)+.26*(grit-.5);
              crust=roadSalt*spray*(1.-smoothstep(margin-.11,margin+.06,surfaceP.y))*
                smoothstep(.09,.57,.43*plate.a+.21*wash+.33*grit);
              if(carShell&&wheelPickup.x>=0.){
                float supply=mix(wheelPickup.x,wheelPickup.y,smoothstep(-.26,.26,surfaceP.x));
                float rearPanel=smoothstep(1.29,1.96,surfaceP.z);
                float sprayPath=clamp(.18+arch+rearPanel*(.59+.32*abs(surfaceP.x)),0.,1.);
                float shelf=.27+.83*sprayPath*sqrt(supply)+.27*(grit-.39)+.16*(wash-.44);
                float pockets=.78+.22*(1.-line)+.28*grime;
                float textureBreak=sin(surfaceP.x*31.+grit*4.)*cos(surfaceP.y*43.+wash*3.);
                float deposit=1.-smoothstep(shelf-.18,shelf+.07,surfaceP.y+.11*textureBreak);
                deposit*=.68+.32*smoothstep(.28,.67,plate.a+.23*textureBreak);
                crust=clamp(supply*1.62*deposit*sprayPath*pockets*(.59+.69*plate.a),0.,.97);
                metalnessFactor*=1.-crust;
              }
              roughnessFactor+=.13*(1.-line)+.1*rivet;
            }
            if(flightSkin){
              float bare=clamp(chips*(1.55-.5*line)+.44*rivet,0.,1.);
              float polish=smoothstep(.28,.89,code)*(.3+.7*line);
              roughnessFactor=mix(.37+.11*wash-.17*polish,.134+.048*wash,bare);
              metalnessFactor=mix(.035,.93,bare);
              diffuseColor.rgb*=.88+.105*line-.18*rivet;
              if(tempered){
                float fade=smoothstep(.04,.17,pitch);
                float film=mix(.22,.39,wash)+.11*(1.-line)+.05*rivet;
                roughnessFactor=mix(film,.37+.17*wash,bare);
                roughnessFactor=max(roughnessFactor,.15+.18*fade);
                metalnessFactor=mix(.018,.76,bare*(1.-.5*fade));
                if(weathered){
                  float panel=clamp(.88*(1.-line)+.47*rivet,0.,1.);
                  float oxidation=panel*(.31+.65*wash)*(1.-fade);
                  float change=smoothstep(.22,.8,grit);
                  diffuseColor.rgb*=mix(vec3(.79,.87,.94),vec3(1.13,1.07,.98),change)*(1.-.34*oxidation);
                  roughnessFactor=clamp(roughnessFactor+.18*oxidation+.1*(wash-.45),.16,.87);
                  metalnessFactor=mix(metalnessFactor,.64,bare*.51);
                }
                if(runoffWear){
                  float flow=smoothstep(.28,.83,grit+.22*wash);
                  float scuff=clamp((1.-line)*.56+rivet*.72+.24*flow,0.,1.)*(1.-fade);
                  float soot=smoothstep(1.96,4.33,surfaceP.z)*(1.-smoothstep(.29,1.,abs(abs(surfaceP.x)-.96)));
                  diffuseColor.rgb*=mix(vec3(.92,.98,1.04),vec3(.64,.62,.59),soot*flow)*(1.-.3*scuff);
                  metalnessFactor=mix(metalnessFactor,.87,scuff);
                  roughnessFactor=mix(roughnessFactor,.24+.41*flow,clamp(scuff+.77*soot,0.,1.));
                  if(finishWear){
                    float ribs=sin(31.*surfaceP.z+.52*grit);
                    float ring=.5+.5*ribs*(1.-smoothstep(.35,2.5,fwidth(surfaceP.z)*31.));
                    float heated=soot*smoothstep(2.13,3.85,surfaceP.z);
                    vec3 oxide=mix(vec3(.18,.23,.31),vec3(.36,.23,.11),ring);
                    diffuseColor.rgb=mix(diffuseColor.rgb,oxide,.81*heated);
                    float edgeWear=clamp(scuff*(.51+grit)+.8*heated,0.,1.);
                    roughnessFactor=mix(roughnessFactor,.22+.34*grit,edgeWear);
                    metalnessFactor=mix(metalnessFactor,.91,edgeWear);
                  }
                }
                diffuseColor.rgb*=.94+.08*wash;
                polish*=.46;
              }
              totalEmissiveRadiance+=sunset*(.026+.14*edge)*polish;
            }
            vec3 saltTint=vec3(.66,.74,.81);
            if(lowSalt&&carShell){
              float foot=1.-smoothstep(.17,.67,surfaceP.y+.19*(grit-.5));
              crust=clamp(crust*(.6+.83*foot)+.21*foot*grit*roadSalt,0.,.98);
              saltTint=mix(saltTint,vec3(.35,.302,.251),foot*.76);
            }
            if(weathered&&carShell){
              float skirt=1.-smoothstep(.3,.66,surfaceP.y+.06*(wash-.5));
              float band=smoothstep(.55,.92,abs(surfaceP.x));
              float arch=1.-smoothstep(.28,.81,abs(abs(surfaceP.z)-1.31));
              float contact=max(.74*skirt,arch*band*(1.-smoothstep(.61,1.,surfaceP.y)));
              float gritMask=smoothstep(.17,.79,grit+.33*wash-.15);
              crust=clamp(crust+.57*contact*roadSalt*gritMask,0.,.96);
              saltTint=mix(saltTint,vec3(.27,.24,.21),skirt*gritMask);
              roughnessFactor=mix(roughnessFactor,.72,contact*gritMask);
            }
            if(runoffWear&&carShell){
              float edgeX=abs(surfaceP.x);
              float pickup=wheelPickup.x<0.?roadSalt:mix(wheelPickup.x,wheelPickup.y,smoothstep(-.42,.42,surfaceP.x));
              float splash=max(smoothstep(.5,.92,edgeX),smoothstep(1.18,2.01,surfaceP.z));
              float drift=sin(11.6*surfaceP.x+wash*2.)*cos(12.*surfaceP.y+6.4*grit);
              float rim=.36+.28*splash+.15*drift+.25*grit+.12*(1.-line);
              float pack=(1.-smoothstep(rim-.13,rim+.055,surfaceP.y))*smoothstep(.13,.68,plate.a+.23*drift+.25*grit);
              float slush=clamp((.23+pickup*1.05)*pack*splash,0.,.96);
              float mud=1.-smoothstep(.23,.48,surfaceP.y+.14*grit);
              crust=max(crust*(.49+.48*grit),slush);
              if(finishWear){
                float trail=sin(38.*surfaceP.x+2.8*wash+2.*surfaceP.y);
                float drops=smoothstep(.12,.86,grit+.24*trail+.21*wash);
                float fling=(.37+.63*pickup)*splash*(1.-smoothstep(.26,.76,surfaceP.y));
                float film=fling*smoothstep(.17,.74,drops+.36*drift);
                crust=clamp(crust*(.46+.54*drops)+.86*film,0.,1.);
                mud=clamp(mud*.88+fling*(1.-drops)*.81,0.,1.);
                diffuseColor.rgb*=1.-.33*fling*(1.-film);
                roughnessFactor=mix(roughnessFactor,.24,fling*(1.-film));
              }
              saltTint=mix(vec3(.78,.85,.93)*(.78+.31*wash),vec3(.16,.14,.12),mud*.83);
              metalnessFactor*=1.-crust;
            }
            diffuseColor.rgb=mix(diffuseColor.rgb,saltTint,crust);
            roughnessFactor=mix(roughnessFactor,.91,crust);
            totalEmissiveRadiance+=sunset*(.02+.15*edge)*(1.-crust);
          }
        }
        #include <lights_physical_fragment>
      `).replace("#include <opaque_fragment>",`
        if(tempered&&outerSkin){
          // Broad wing panels can face the setting sun nearly head on.
          // Use a continuous shoulder in linear light to retain the panel
          // variation. Keep the cockpit and both engine cores untouched.
          float wingMask=smoothstep(1.42,2.28,abs(surfaceP.x));
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          float rise=max(0.,peak-.62);
          float fittedPeak=min(peak,.62)+.372*rise/(.372+rise);
          outgoingLight*=mix(1.,fittedPeak/max(.0001,peak),wingMask);
        }
        #include <opaque_fragment>
      `);
    };
    m.needsUpdate=true;
  }
  function unbind(){
    for(const [m,[hook,key,ownHook,ownKey]] of changes){
      if(ownHook)m.onBeforeCompile=hook;else delete m.onBeforeCompile;
      if(ownKey)m.customProgramCacheKey=key;else delete m.customProgramCacheKey;
      m.needsUpdate=true;
    }
    changes.clear();restore?.();restore=null;
  }
  bind();
  return {bind,unbind,update(enabled,residue=0,lacquer=false,fit=false,flight=false,sides=null,heatFinish=false,dirtySnow=false,age=false,runoff=false,localWear=false){
      weathered.value=!!(enabled&&age);
      runoffWear.value=!!(enabled&&fit&&runoff);
      finishWear.value=!!(localWear&&runoffWear.value);
      lowSalt.value=!!dirtySnow;tempered.value=!!(flight&&fit&&heatFinish);
      pickup.value[0]=sides?sides[0]:-1;pickup.value[1]=sides?sides[1]:-1;
      optics.value=!!(flight&&fit);panels.value=!!fit;finish.value=!!lacquer;amount.value=enabled?1:0;salt.value=Math.min(1,Math.max(0,residue))},
    dispose(){
      if(closed)return;
      closed=true;unbind();tile.dispose();
    }};
}
