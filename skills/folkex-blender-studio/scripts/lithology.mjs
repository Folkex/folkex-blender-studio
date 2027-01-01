// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Colour in sRGB. OpenGL tangent normal and linear RGB coverage, roughness, height.
export function scaleOf(width,unitsPerMetre=1){
  const span=width*unitsPerMetre;
  if(![width,unitsPerMetre,span].every(x=>Number.isFinite(x)&&x>0))throw RangeError("Expected a positive scale");
  return 1/span;
}
export function stoneSet(T,urls){
  const loader=new T.TextureLoader(),maps={};
  const ready=Promise.all(["colour","relief","surface"].map(key=>new Promise((resolve,reject)=>{
    if(!urls[key])throw TypeError("Missing stone "+key);
    const t=maps[key]=loader.load(urls[key],()=>resolve(t),undefined,reject);
    t.colorSpace=key==="colour"?T.SRGBColorSpace:T.NoColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;t.generateMipmaps=true;
  })));
  return {maps,ready,dispose(){Object.values(maps).forEach(t=>t.dispose())}};
}
// Keep loading and disposal under the control of the caller.
export function strataSet(T,base,scans){
  if(scans?.length!==2)throw TypeError("Supply rocky ground and gravel in order");
  const rates=scans.map(s=>scaleOf(s.width));
  for(const s of scans)for(const key of ["colour","relief","surface"]){
    if(!s.maps?.[key])throw TypeError("Missing "+key+" for "+s.name);
  }
  const [face,rock,sand]=[base,...scans.map(s=>s.maps)].map(urls=>stoneSet(T,urls));
  const sets=[face,rock,sand];
  return {maps:{...face.maps,substrate:{rates,rock:rock.maps,sand:sand.maps}},
    ready:Promise.all(sets.map(s=>s.ready)),dispose(){for(const s of sets)s.dispose()}};
}
// Install last on a static MeshStandardMaterial. The scan dimensions describe one repeat.
export function outcrop(T,m,maps,{width=2.7,unitsPerMetre=1,bank=false,climate="valley",bendWaves=[0,0,0,0]}={}){
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey,base=key.call(m);
  if(!["valley","winter","coast"].includes(climate))throw RangeError("Stone climate");
  const controls={washEdge:{value:false},facies:{value:false},rockView:{value:0},province:{value:climate==="winter"?1:climate==="coast"?2:0},tide:{value:false},bankStone:{value:!!bank},geology:{value:false},struck:{value:false},stoneSpan:{value:scaleOf(width,unitsPerMetre)}};
  for(const name of ["colour","relief","surface"]){
    if(!maps[name]?.isTexture)throw TypeError("Missing "+name);
    controls["rf_"+name]={value:maps[name]};
  }
  const extra=maps.substrate;
  if(bendWaves.length!==4||!bendWaves.every(Number.isFinite))throw RangeError("Two river bend waves required");
  controls.bendWaves={value:bendWaves.slice()};
  // Match bendWaves and keep the material hook independent of a Three
  // constructor. Reuse one numeric vector across all views and draws.
  controls.surfaceScale={value:[1,1,1]};
  controls.driftBeds={value:false};
  controls.seepFoot={value:false};
  controls.groveSoil={value:false};
  controls.alpineFlow={value:false};
  controls.splitTide={value:false};
  controls.rind={value:false};
  controls.faultFaces={value:false};
  controls.splashBand={value:false};
  controls.mineralStrike={value:false};
  controls.jointGrain={value:false};
  controls.footSilt={value:false};
  controls.dipGrain={value:false};controls.sortedFoot={value:false};controls.ledgeGrowth={value:false};
  controls.groundCover={value:false};controls.riverFinish={value:false};controls.forestEdge={value:false};
  controls.filterRelief={value:false};controls.tideline={value:false};controls.seaSteps={value:false};controls.surgePools={value:false};controls.chutes={value:false};controls.fabric={value:false};controls.worldMetre={value:1/unitsPerMetre};
  for(const key of ["runoff","iron","polish","growth"])controls[key]={value:false};
  if(extra){
    controls.mapRate={value:extra.rates.map(rate=>rate/unitsPerMetre)};
    for(const family of ["rock","sand"])for(const key of ["colour","relief","surface"]){
      const tex=extra[family][key];
      if(!tex?.isTexture)throw TypeError("Missing "+family+" "+key);
      controls[family+"_"+key]={value:tex};
    }
  }
  m.onBeforeCompile=function(sh,r){
    prior.call(this,sh,r);
    Object.assign(sh.uniforms,controls);
    sh.vertexShader="varying vec3 rfPoint;\n"+sh.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>
      vec4 rfLocal=vec4(position,1.);
      #ifdef USE_INSTANCING
        rfLocal=instanceMatrix*rfLocal;
      #endif
      rfPoint=(modelMatrix*rfLocal).xyz;`);
    sh.fragmentShader=`varying vec3 rfPoint;
      uniform bool struck,geology,bankStone,tide,facies,washEdge,runoff,iron,polish,growth;
      uniform int rockView;
      uniform vec4 bendWaves;
      uniform vec3 surfaceScale;
      uniform bool driftBeds;
      uniform bool seepFoot;
      uniform bool groveSoil;
      uniform bool alpineFlow;
      uniform bool splitTide;
      uniform bool rind;
      uniform bool faultFaces;
      uniform bool splashBand;
      uniform bool mineralStrike;
      uniform bool jointGrain;
      uniform bool footSilt;
      uniform bool dipGrain,sortedFoot,ledgeGrowth;
      uniform float stoneSpan,province,worldMetre;
      uniform bool fabric,chutes,tideline,filterRelief,riverFinish,forestEdge,seaSteps,surgePools;
      uniform sampler2D rf_colour,rf_relief,rf_surface;
      ${extra?`uniform bool groundCover;
      uniform vec2 mapRate;
      uniform sampler2D rock_colour,rock_relief,rock_surface,sand_colour,sand_relief,sand_surface;`:""}
    `+sh.fragmentShader.replace("#include <lights_physical_fragment>",`
      if(struck){
        vec3 axis=normalize(normal*mat3(viewMatrix));
        vec3 weights=pow(abs(axis),vec3(6.)); weights/=dot(weights,vec3(1.));
        vec3 p=rfPoint*stoneSpan;
        // Warp in terrain space, before projection. Derivatives and all maps share that frame.
        vec3 big=rfPoint*.034;
        if(geology){
          vec3 flex=sin(big.yzx*2.1+sin(big.zxy*1.3));
          big+=.115*flex;
          p+=flex*1.19+sin(rfPoint.yzx*.84+flex)*.108;
        }
        // The same continuous coordinate field drives all three plates.
        vec3 site=rfPoint*worldMetre;
        mat2 rake=mat2(.96,.28,-.28,.96);
        if(fabric){
          vec3 strata=site;
          strata.xz=rake*site.xz;
          strata.y+=.105*strata.x-.14*strata.z;
          vec3 fold=sin(strata.yzx*vec3(.049,.092,.068)+.54*sin(strata.zxy*.023));
          p=(strata+fold*1.73)*(stoneSpan/worldMetre);
          big=(strata+fold*3.9)*vec3(.029,.044,.026);
          axis.xz=rake*axis.xz;
          weights=pow(abs(axis),vec3(6.));weights/=max(.001,dot(weights,vec3(1.)));
        }
        // Slip each seam in metres before sampling all three packed scans.
        // A smooth offset keeps mip derivatives finite across a joint.
        float bedSlip=0.,jointCut=0.,jointWall=0.;
        vec3 faultAxis=vec3(.68,.16,.72);
        if(jointGrain){
          vec3 surfaceAxis=normalize(normal*mat3(viewMatrix));
          jointWall=(1.-smoothstep(.4,.87,abs(surfaceAxis.y)))*(1.-smoothstep(125.,410.,length(vViewPosition)*worldMetre));
          float acrossFault=dot(site,faultAxis)+1.33*sin(.27*site.y+.08*site.z)+.58*sin(.43*site.x);
          float splitWave=sin(.156*acrossFault+.41*sin(.088*site.z));
          float pixelJoint=fwidth(splitWave);
          float boundary=1.-smoothstep(.028,.073+min(.17,pixelJoint),abs(splitWave));
          jointCut=jointWall*boundary*(1.-smoothstep(.08,.38,pixelJoint));
          bedSlip=jointWall*(smoothstep(-.09,.09,splitWave)-.5)*(1.-smoothstep(.14,.6,pixelJoint));
          p.y+=bedSlip*2.4*(stoneSpan/worldMetre);
          big.y+=bedSlip*.115;
          big.x+=bedSlip*.027;
        }
        if(mineralStrike&&province!=1.){
          // Bend the local strike slowly. The three scan channels use the same
          // coordinate field. A rotation preserves the grain pitch on the cliff.
          float roll=.31*sin(.026*site.z+.019*site.x)+.19*cos(.069*site.y);
          float co=cos(roll),si=sin(roll);
          vec3 local=site;
          local.xz=rake*local.xz;
          local.y+=2.4*sin(.086*local.z+.037*site.y)+.81*sin(.19*local.x+.15*local.y);
          local.x+=2.1*si;
          local.z+=1.7*co;
          local.y+=2.4*bedSlip;
          p=local*(stoneSpan/worldMetre);
          if(!fabric){
            axis.xz=rake*axis.xz;
            weights=pow(abs(axis),vec3(6.));weights/=max(.001,dot(weights,vec3(1.)));
          }
        }
        vec2 x=p.zy,y=p.xz,z=p.xy;
        vec3 pigment=texture2D(rf_colour,x).rgb*weights.x+texture2D(rf_colour,y).rgb*weights.y+texture2D(rf_colour,z).rgb*weights.z;
        vec3 props=texture2D(rf_surface,x).rgb*weights.x+texture2D(rf_surface,y).rgb*weights.y+texture2D(rf_surface,z).rgb*weights.z;
        // Preserve calibrated albedo. Only the subpixel fine relief shifts
        // towards a coarser mip, smoothly across the projected footprint.
        float bias=filterRelief?.55*smoothstep(.028,.22,max(length(dFdx(p)),length(dFdy(p)))):0.;
        if(jointGrain)bias+=.38*jointWall*smoothstep(.035,.16,max(length(dFdx(p)),length(dFdy(p))));
        vec2 a=texture2D(rf_relief,x,bias).rg*2.-1.,b=texture2D(rf_relief,y,bias).rg*2.-1.,c=texture2D(rf_relief,z,bias).rg*2.-1.;
        vec3 ridge=vec3(0.,a.yx)*weights.x+vec3(b.x,0.,b.y)*weights.y+vec3(c,0.)*weights.z;
        if(geology){
          // Secondary plates cross the grain. Relief height gates the lower-frequency plate.
          vec2 q=vec2(big.z+big.x*.64,big.y+big.x*.33-big.z*.23);
          vec2 r=mat2(.8,.6,-.6,.8)*q*.351+vec2(.35,.19);
          vec3 cover=texture2D(rf_surface,r).rgb;
          vec3 seam=texture2D(rf_surface,q).rgb;
          float w=smoothstep(.18,.77,cover.b+.23*(seam.b-.5));
          vec3 mid=texture2D(rf_colour,q).rgb;
          vec3 farRock=texture2D(rf_colour,r).rgb;
          vec3 domains=mix(mid,farRock,w*.81);
          float grain=mix(.31,.1,smoothstep(18.,125.,length(vViewPosition)));
          if(fabric)grain=.54-.41*smoothstep(9.,96.,length(vViewPosition)*worldMetre);
          pigment=mix(domains,pigment,grain);
          props=mix(mix(seam,cover,w*.81),props,grain);
          vec2 rough=texture2D(rf_relief,q).rg*2.-1.;
          vec2 low=texture2D(rf_relief,r).rg*2.-1.;
          vec2 f=mix(rough,mat2(.8,-.6,.6,.8)*low,w*.81);
          ridge=mix(vec3(.64*f.x+.33*f.y,f.y,f.x-.23*f.y),ridge,grain);
          float notch=smoothstep(.04,.42,seam.b*cover.r);
          pigment*=mix(.37,1.35,notch)*(.61+.64*cover.r);
        }
        if(fabric){
          // Transform normal slopes back through the shear and the rotation.
          ridge.xz+=vec2(.105,-.14)*ridge.y;
          ridge.xz=transpose(rake)*ridge.xz;
          axis=normalize(normal*mat3(viewMatrix));
        }
        if(mineralStrike&&!fabric&&province!=1.){
          ridge.xz=transpose(rake)*ridge.xz;
          axis=normalize(normal*mat3(viewMatrix));
        }
        float steep=1.-smoothstep(.49,.89,abs(axis.y));
        float exposed=steep*(1.-smoothstep(.33,.62,diffuseColor.g))*smoothstep(-2.,6.,rfPoint.y);
        // The wet bank finish has already set linear roughness and darkened the albedo.
        float dry=bankStone?smoothstep(.17,.84,roughnessFactor):1.;
        if(bankStone)exposed=.96;
        if(province==1.){
          float cap=smoothstep(.22,.59,diffuseColor.g+.12*max(0.,axis.y));
          exposed=(1.-cap)*(1.-smoothstep(70.,205.,length(vViewPosition)));
        }else if(province==2.){
          float ledge=smoothstep(.29,.8,abs(axis.y));
          exposed=(.92-.32*ledge)*(1.-smoothstep(185.,575.,length(vViewPosition)));
          pigment*=mix(vec3(.66,.87,.99),vec3(1.09,1.02,.89),smoothstep(.5,11.,rfPoint.y));
        }
        float luma=dot(pigment,vec3(.28,.6,.12));
        vec3 granite=mix(vec3(luma),pigment,.42)*vec3(.95,1.06,1.16);
        float cavity=mix(.22,1.,props.r)*(.68+.58*props.b);
        float plateRough=props.g;
        if(facies){
          // Bedding dips across both banks. Height and ambient occlusion modulate the eroded joints.
          vec3 metres=rfPoint*(stoneSpan*2.7);
          float bed=dot(metres,vec3(.078,.83,-.137))+.68*sin(dot(metres.xz,vec2(.04,.123)))+props.b*.86;
          float joint=smoothstep(.45,.93,cos(bed*1.34));
          float cleft=smoothstep(.09,.54,1.-props.r);
          float channels=sin(dot(metres.xz,vec2(.47,.36))+.72*sin(bed*.35)+props.b);
          float drain=smoothstep(.28,.96,channels)*steep;
          float shelf=smoothstep(.1,.74,axis.y);
          float silt=clamp((.63*cleft+.64*joint+.25)*(shelf+.31*drain),0.,1.);
          float fresh=(1.-joint)*(1.-silt)*smoothstep(.14,.65,props.b+.22*steep-.27*cleft);
          vec3 rind=granite*vec3(1.28,.88,.64)*(.98-.31*drain);
          vec3 chip=granite*vec3(1.19,1.32,1.4);
          granite=mix(mix(rind,chip,fresh),vec3(.215,.156,.093)*(.68+.48*props.r),silt);
          ridge*=1.12+.34*fresh-.79*silt;
          plateRough=mix(props.g*.83+.146,.94,silt)-.19*fresh-.075*drain;
          if(province==2.){
            float fold=sin(.17*metres.z+.12*metres.y)+cos(.084*metres.x+.17*metres.y);
            float seam=abs(sin(metres.y*.48+metres.z*.058+props.b*2.4+fold*.93));
            float chalk=(1.-smoothstep(.09,.49,seam))*smoothstep(.2,.74,props.r)*steep;
            granite=mix(granite*vec3(.89,.96,1.05),vec3(.39,.31,.22),chalk*.44*smoothstep(-.57,.75,fold));
          }
          if(!bankStone&&province==0.)exposed=max(exposed,(.82-.38*shelf)*smoothstep(.2,3.,metres.y));
        }
        ${extra?`if(groundCover){
          // A continuous xz projection on ledges. Drape the cliff onto zy on steep faces.
          vec2 crag=vec2(rfPoint.z,rfPoint.y+.34*rfPoint.x)*mapRate.x;
          vec2 bed=rfPoint.xz*mapRate.y;
          if(fabric){
            vec2 fold=sin(site.zx*.057+sin(site.xz*.117+site.y*.09));
            crag+=vec2(.11*site.x, -.18*site.z)*mapRate.x/worldMetre+fold*.049;
            bed=rake*bed+fold*.46;
          }
          vec3 macro=texture2D(rock_surface,crag).rgb;
          vec3 grit=texture2D(sand_surface,bed).rgb;
          vec3 coarse=texture2D(rock_colour,crag).rgb;
          vec3 fine=texture2D(sand_colour,bed).rgb;
          vec2 coarseN=texture2D(rock_relief,crag).rg*2.-1.;
          vec2 fineN=texture2D(sand_relief,bed).rg*2.-1.;
          if(fabric){
            fineN=transpose(rake)*fineN;
            // The exposure of a scan follows its relief, never the view.
            float ridgeTop=smoothstep(.18,.75,macro.b*.72+.31*macro.r);
            coarse*=mix(vec3(.48,.51,.56),vec3(1.23,1.14,1.02),ridgeTop);
            fine*=.66+.52*smoothstep(.18,.88,grit.b);
          }
          float slope=abs(axis.y);
          float fan=smoothstep(.47,.88,slope+.34*(grit.b-.45))*
            (1.-smoothstep(7.,36.,rfPoint.y*stoneSpan*2.7));
          float crags=smoothstep(.12,.62,macro.r*.47+macro.b*.72+.12*props.b);
          float belt=1.-smoothstep(74.,130.,rfPoint.y*stoneSpan*2.7);
          float cover=(bankStone?.27:.84)*belt*smoothstep(.12,2.2,rfPoint.y*stoneSpan*2.7);
          float layer=cover*mix(.41+.49*crags,.95,fan);
          if(fabric){
            float bank=smoothstep(-.38,1.7,site.y)*(1.-smoothstep(8.,29.,site.y));
            float gravel=bank*smoothstep(.13,.83,slope+grit.b*.51-.33*macro.b);
            fan=clamp(.55*fan+.7*gravel,0.,1.);
            float skin=mix(.24,.98,1.-smoothstep(102.,171.,site.y));
            layer=clamp((bankStone?.21:skin)*(.55+.43*crags+.12*fan),0.,1.);
          }
          if(runoff&&province==2.)layer*=mix(.38,.85,fan);
          vec3 ground=mix(coarse*vec3(1.33,1.25,1.17),fine*vec3(.91,.83,.74),fan);
          float faded=1.-smoothstep(45.,240.,length(vViewPosition)*stoneSpan*2.7);
          vec3 reliefN=mix(vec3(0.,coarseN.y,coarseN.x),vec3(fineN.x,0.,fineN.y),fan);
          if(fabric){
            vec3 faceN=vec3(.11*coarseN.x+.34*coarseN.y,coarseN.y,coarseN.x-.18*coarseN.y);
            reliefN=mix(faceN,vec3(fineN.x,0.,fineN.y),fan);
          }
          ridge=mix(ridge,reliefN*mix(.27,1.,faded),layer);
          plateRough=mix(plateRough,mix(macro.g,grit.g,fan),layer);
          cavity=mix(cavity,mix(macro.r,grit.r,fan),layer);
          exposed=max(exposed,layer);
          granite=mix(granite,ground,layer);
        }`:""}
        diffuseColor.rgb=mix(diffuseColor.rgb,granite*cavity*(.56+1.8*diffuseColor.g)*mix(.32,1.,dry),exposed*.86);
        normal=normalize(normal+mat3(viewMatrix)*(ridge-axis*dot(ridge,axis))*exposed*1.42);
        roughnessFactor=mix(roughnessFactor,clamp(plateRough,.17,.98),exposed*dry);
        if(province==2.){
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.081,.064),.52*smoothstep(.38,.89,axis.y)*props.b);
        }
        if(tide){
          float edge=.14*sin(rfPoint.x*4.+rfPoint.z*1.3)+.09*sin(rfPoint.z*8.1);
          if(washEdge)edge+=.32*sin(rfPoint.z*.19)+.23*cos(rfPoint.x*.93+rfPoint.z*.4);
          float wash=1.-smoothstep(.03,1.76,rfPoint.y+edge);
          diffuseColor.rgb*=1.-wash*(bankStone?.18:.33);
          roughnessFactor=mix(roughnessFactor,.135,wash);
        }
        if(tideline&&province==2.){
          float crest=.57*sin(site.z*.46+site.x*.31)+.28*sin(site.z*2.9+props.b);
          float waterMark=site.y-crest-props.b*.81;
          if(seaSteps){
            float shelter=smoothstep(-1.,1.,sin(.17*site.z+.38*site.x+.43*props.b));
            waterMark-=.58*props.b+1.32*(1.-shelter);
            float dip=site.y-.32*site.z+.14*site.x+.47*props.b;
            float crevice=smoothstep(.79,.98,cos(3.1*dip));
            if(splitTide){
              // The seaward wall is measured in its own strike and rise.
              // Keep the original scan and grain. Break the old regular courses.
              float reach=abs(site.x);
              float strike=(-site.z+.38*reach)*surfaceScale.x;
              float joint=sin(.115*strike-.048*site.y+.69*sin(.22*reach));
              float shift=smoothstep(-.13,.07,joint);
              float warp=1.24*sin(strike*.081+reach*.09)+.73*cos(.29*site.y+.054*strike);
              float bed=.54*site.y+.135*strike+.89*warp+2.84*shift+.74*(props.b-.5);
              float layer=sin((1.14*bed+.83*cos(.55*bed))*surfaceScale.y);
              float seam=1.-smoothstep(.052,.26+min(.17,fwidth(bed)*.46),abs(layer));
              float life=smoothstep(.23,.69,props.r+.26*cos(.33*strike+.18*site.y));
              float breaks=1.-smoothstep(.025,.14,abs(joint));
              crevice=max(seam*life,breaks*(.4+.5*props.g));
              waterMark+=.91*warp-1.38*breaks;
              diffuseColor.rgb*=mix(vec3(.71,.82,.92),vec3(1.26,1.15,.98),.5+.5*sin(.71*bed));
            }
            float steepEdge=(1.-smoothstep(28.,72.,site.y))*steep;
            diffuseColor.rgb=mix(diffuseColor.rgb,(.44+.86*props.b)*mix(vec3(.074,.071,.063),pigment,.42),
              .55*steepEdge);
            diffuseColor.rgb*=1.-.4*crevice*steepEdge;
            if(splitTide){
              // Restore local contrast from the measured rock.
              // Keep the repeating profile out of the gain.
              float flake=clamp((props.b-.48)*1.68+(props.r-.68)*.59,-.63,.67);
              float visible=1.-smoothstep(.18,.83,length(fwidth(rfPoint)));
              diffuseColor.rgb*=1.+clamp(1.84*flake,-.58,.78)*visible*steepEdge;
            }
          }
          float spray=site.x>0.?.83:.29;
          if(surgePools){
            float gust=.5+.5*sin(site.z*.34+site.x*.73+2.8*props.b);
            spray*=.31+.92*gust+.21*max(0.,axis.y);
            waterMark+=.69-3.28*spray;
          }
          float wetZone=1.-smoothstep(.41,3.4,waterMark);
          float salt=smoothstep(1.4,2.3,waterMark)*(1.-smoothstep(2.3,5.6,waterMark));
          if(splitTide){
            salt*=smoothstep(.19,.65,props.b+.34*sin(.44*site.x-.28*site.z));
            roughnessFactor=mix(roughnessFactor,.87,.66*salt);
          }
          vec3 slate=mix(vec3(.042,.061,.058),granite*.43,.5+.44*props.b);
          diffuseColor.rgb=mix(diffuseColor.rgb,slate,.87*wetZone);
          diffuseColor.rgb+=vec3(.074,.069,.051)*salt*props.r;
          roughnessFactor=mix(roughnessFactor,.21+.11*props.g,wetZone);
          if(surgePools){
            diffuseColor.rgb+=vec3(.091,.096,.081)*salt*spray;
            diffuseColor.rgb*=1.-.32*wetZone*spray;
            roughnessFactor=mix(roughnessFactor,.34-.18*spray+.06*props.g,wetZone);
          }
        }
        if(runoff){
          // Use the same world-space path on the upper wall and its debris.
          vec3 m=rfPoint*(stoneSpan*2.7);
          float fall=m.z+.38*m.x+.19*m.y;
          float catchment=sin(fall*.104+1.42*sin(.051*m.y+.015*m.x)+.6*cos(m.z*.14));
          float vein=sin(.39*fall+1.7*catchment+.078*m.x);
          float channel=1.-smoothstep(.09,.56,abs(catchment+.17*vein+.09*(props.b-.5)));
          float shelter=smoothstep(.28,.85,1.-props.r+.37*props.b);
          float damper=1.-smoothstep(7.,115.,m.y);
          float line=.56+1.14*channel+.7*sin(.09*m.z)+.27*cos(m.x*.56);
          float pool=1.-smoothstep(line,line+1.6,m.y);
          float flow=clamp(pool+.77*channel*(.47+.53*steep)*(.37+.63*damper)+.42*shelter*damper,0.,1.);
          float exposedRock=1.-smoothstep(82.,139.,m.y);
          float wet=flow*exposedRock;
          if(chutes&&province==0.&&!bankStone){
            // Keep the crest, snow chute and wet toe on one drainage field.
            float altitude=site.y+12.*sin(.027*site.z+.014*site.x)+8.*(props.b-.5);
            float upper=smoothstep(67.,132.,altitude);
            float high=smoothstep(163.,222.,altitude);
            float shelf=smoothstep(.18,.84,abs(axis.y));
            // Break the channel rhythm with the actual scanned crevices.
            // Snow mostly rests on ledges. A vertical seam holds only small pockets.
            vec2 offsets=vec2(site.z+.42*site.x,site.y-.11*site.z)*vec2(.012,.019);
            vec3 pockets=texture2D(rf_surface,offsets+vec2(.14,.21)*props.b).rgb;
            float hollow=clamp((1.-pockets.r)*1.37+.51*pockets.b+.28*shelter,0.,1.);
            float aspect=.5+.5*dot(axis,normalize(vec3(.49,.46,.82)));
            float lip=smoothstep(.09,.73,abs(axis.y)+.16*(props.b-.5));
            float flake=upper*(.1+.58*lip+.33*hollow+.13*aspect+.18*props.b)+.21*high;
            float ribbon=channel*channel*(.14+.44*hollow)*(.34+.66*lip);
            float snow=smoothstep(.68,1.22,flake+upper*ribbon)*(.42+.58*lip);
            if(alpineFlow){
              float route=-site.z;
              float flank=site.x-bendWaves.x*sin(route*bendWaves.y)-bendWaves.z*sin(route*bendWaves.w);
              float aspectSign=sign(flank),reach=abs(flank);
              float u=route-.39*reach+13.*sin(.022*reach+aspectSign);
              float mainRun=abs(sin(.0143*u+.22*aspectSign));
              float branch=abs(sin(.0224*(u+.55*reach)-.61*aspectSign));
              float gully=max(0.,1.-min(2.43*mainRun,3.1*branch));
              float drift=clamp(.65*gully+.34*hollow+.25*pockets.b-.26*aspect,0.,1.);
              float limit=smoothstep(109.,241.,altitude+106.*drift-44.*aspect);
              float load=smoothstep(.19,.8,.55*lip+.7*drift+.17*props.b);
              snow=limit*load*(.45+.55*lip);
              channel=max(channel,gully*upper);
            }
            float wetToe=channel*smoothstep(1.,8.,site.y)*(1.-smoothstep(72.,149.,altitude));
            wet=max(wet,.76*wetToe);
            vec3 spurs=mix(granite,vec3(.16,.144,.132),.22)*(.48+.52*props.r);
            diffuseColor.rgb=mix(diffuseColor.rgb,spurs,upper*(1.-shelf*.45)*(1.-snow)*.51);
            vec3 powder=vec3(.62,.706,.79)*(.46+.29*props.r+.25*pockets.r+.07*props.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,powder,snow);
            roughnessFactor=mix(roughnessFactor,.91,snow);
            normal=normalize(mix(normal,normalize(mat3(viewMatrix)*axis),snow*.79));
            wet*=1.-snow;
          }
          float margin=smoothstep(.16,.52,flow)*(1.-smoothstep(.6,.89,flow));
          float pad=margin*smoothstep(.21,.68,abs(axis.y))*smoothstep(.19,.53,props.b)*exposedRock;
          if(iron){
            vec3 oxide=vec3(1.28,.91,.66)*(.88+.2*props.r);
            diffuseColor.rgb*=mix(vec3(1.),oxide,margin*.81*exposedRock);
            diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.47,.56),wet);
          }
          if(growth){
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.091,.126,.041)*(.55+.64*props.r),pad*.84);
          }
          if(polish){
            roughnessFactor=mix(roughnessFactor,.16+.12*props.g,wet);
            if(growth)roughnessFactor=mix(roughnessFactor,.9,pad);
            // Attenuate grain at grazing and minified footprints.
            float detail=1.-smoothstep(.055,.44,max(length(dFdx(m)),length(dFdy(m))));
            vec3 perturb=ridge-axis*dot(ridge,axis);
            normal=normalize(normal+mat3(viewMatrix)*perturb*(.27*pad-.35*wet)*detail);
          }
        }
        if(riverFinish&&province==0.){
          // A fractured wall and its talus share the same world-space mineral beds.
          // Let silt settle on upward shelves. The water cut follows the local relief.
          float extent=1.-smoothstep(31.,78.,site.y);
          float up=smoothstep(.31,.86,axis.y);
          float belt=dot(site,vec3(-.21,1.,.185))+.73*sin(.19*site.z)+.99*props.b;
          // Integrate the rockUnit tilt along station. The integrated phase
          // follows the changing dip without restarting at each mesh boundary.
          float along=-site.z;
          float crossBank=site.x-bendWaves.x*sin(along*bendWaves.y)-bendWaves.z*sin(along*bendWaves.w);
          float side=sign(crossBank);
          float phase=.004*along+side;
          float dip=.105*sin(phase)+.064*side;
          float bedding=site.y+26.25*cos(phase)-.064*side*along-.18*abs(crossBank);
          if(dipGrain){
            float offset=.61*sin(.37*site.x+.08*site.z)+.92*sin(dot(site,vec3(.16,.093,.28)));
            belt=bedding+.82*(props.b-.5)+offset+.44*sin(.34*bedding+.52*offset);
          }
          // Same strike and dip for solid rock and detached blocks. The
          // triplanar RGB and normal scans still use the measured 2.7 m pitch.
          float seamLife=1.;
          float unitTint=.5;
          if(driftBeds){
            float across=abs(crossBank);
            float strike=(along+side*across*.42)*surfaceScale.x;
            float fold=sin(strike*.048+.067*site.y)+.64*cos(.092*across-.031*along);
            float fault=smoothstep(-.19,.16,sin(.117*(strike-.23*site.y+3.7*fold)+1.23*side));
            float band=bedding+1.57*fold+1.86*(fault-.5)+.41*(props.b-.5);
            float ripple=.93*sin(.29*band+.046*strike)+.57*sin(.036*along+.12*band);
            belt=(band*.72+ripple+.33*sin(.56*band+fold))*surfaceScale.y;
            seamLife=smoothstep(-.65,.71,cos(.109*along+.13*site.y)+.38*fold+.6*(props.b-.5));
            unitTint=smoothstep(-.75,.8,sin(band*.21+.64*fold)+.54*cos(.075*strike));
          }
          belt+=bedSlip*2.4;
          vec2 plane=vec2(site.z+.58*site.x,belt);
          vec2 strataUV=plane*vec2(.041,.096);
          vec3 bedrock=texture2D(rf_surface,strataUV).rgb;
          float fracture=abs(fract(.36*belt+.25*bedrock.b)-.5);
          float seam=1.-smoothstep(.012,.06+min(.12,fwidth(belt)*.52),fracture);
          if(dipGrain)seam*=.21+.77*smoothstep(.33,.65,bedrock.b);
          if(driftBeds)seam*=seamLife*(1.-smoothstep(.25,1.15,fwidth(belt)));
          float pore=clamp(.38*props.r+.42*bedrock.r+.2*bedrock.b,.08,1.);
          float height=site.y+.64*(bedrock.b-.47)+.25*sin(plane.x*.84)+.29*props.b;
          if(sortedFoot){
            float sink=clamp(.46+.64*up+.55*(1.-bedrock.r),0.,1.);
            height+=.67*(props.b-.58)-sink*(.27+1.24*bedrock.g);
          }
          float contact=1.-smoothstep(.11,1.82,height);
          float seep=1.-smoothstep(.6,4.6,height+1.75*bedrock.r);
          float moisture=clamp(.87*contact+.35*seep+.21*(1.-pore),0.,1.);
          float catchment=0.;
          if(seepFoot){
            // Branches converge downslope. Use the same local domain as the beds.
            float run=along-.32*abs(crossBank)+1.07*sin(.28*site.y+.047*along);
            float confluence=run+.18*site.y;
            float first=sin(confluence*.141+.29*sin(.28*site.y)+.7*side);
            float second=sin((run-.56*site.y)*.197-.36*side);
            float path=min(abs(first),abs(second)+.12*smoothstep(7.,22.,site.y));
            float basin=clamp((1.-pore)*.57+.41*bedrock.g+.46*seam,0.,1.);
            float flow=(1.-smoothstep(.018,.21+.11*basin,path))*(1.-smoothstep(7.,31.,site.y));
            catchment=clamp(flow*.84+basin*.59+.13*(1.-up),0.,1.);
            float sink=height-.64*catchment-.46*seam;
            float channel=1.-smoothstep(.04,1.47+1.3*basin,sink);
            moisture=clamp(channel*.76+flow*.47+.27*basin*(1.-smoothstep(2.,9.,site.y)),0.,1.);
          }
          float ledge=up*smoothstep(.25,.77,props.b+.13*bedrock.g);
          float moss=ledge*smoothstep(.42,.78,bedrock.b)*(1.-contact);
          float value=clamp(.048+.155*pore+.73*min(.39,luma),.06,.46);
          vec3 slate=vec3(.8,.86,.94)*value*(.6+.73*bedrock.b);
          slate*=mix(vec3(1.),vec3(1.18,.99,.82),smoothstep(.41,.84,props.b));
          vec3 dust=mix(vec3(.12,.092,.071),vec3(.22,.18,.125),pore);
          vec3 strataTint=mix(slate,dust,ledge*.78);
          strataTint=mix(strataTint,vec3(.062,.084,.043)*(.74+.53*props.r),moss);
          if(ledgeGrowth){
            float cover=.5+.31*sin(-.163*site.z+.062*site.x)+.19*sin(-.49*site.z);
            float soil=smoothstep(.33,.71,cover*max(axis.y,0.)+.12*(bedrock.g-.5));
            strataTint=mix(strataTint,vec3(.075,.059,.032)*(.8+.45*props.b),soil*smoothstep(3.4,6.,site.y));
          }
          if(driftBeds){
            vec3 formation=mix(vec3(.71,.82,.96),vec3(1.32,1.12,.87),unitTint);
            strataTint*=mix(formation,vec3(1.),.63*up);
          }
          strataTint*=mix(1.,.63,seam*.83)*(1.-.54*moisture);
          if(forestEdge){
            float matting=smoothstep(.28,.78,bedrock.b+.25*props.r);
            float topsoil=smoothstep(.69,.95,axis.y)*smoothstep(1.5,6.,site.y);
            vec3 duff=mix(vec3(.079,.054,.035),vec3(.042,.066,.037),matting);
            if(groveSoil){
              float strip=abs(sin(.025*along+.008*crossBank+.013*site.y+.75*cos(.008*along)));
              float shade=.5+.5*sin(.032*along+.017*crossBank-.051*site.y+.77*cos(.042*crossBank));
              float soil=clamp((strip-.18)*4.8,0.,1.)*(.16+.84*shade);
              duff=mix(vec3(.14,.091,.041),duff*.63,soil);
              topsoil*=.3+.7*soil;
              diffuseColor.rgb*=1.-.42*topsoil*soil;
            }
            strataTint=mix(strataTint,duff*(.5+.78*pore),topsoil);
            diffuseColor.rgb*=mix(1.,.68,topsoil*extent);
          }
          float coverage=extent*(bankStone?.9:mix(.94,.53,up));
          diffuseColor.rgb=mix(diffuseColor.rgb,strataTint,coverage);
          roughnessFactor=mix(roughnessFactor,mix(.58+.19*props.g+.15*ledge,.2+.12*pore,moisture),coverage);
          vec2 relief=texture2D(rf_relief,strataUV).rg*2.-1.;
          vec3 grain=vec3(.58*relief.x-.21*relief.y,relief.y,relief.x+.185*relief.y);
          if(dipGrain){
            // Keep the measured triplanar rock scan at the original pitch.
            // Erode the intervening ledges, fading narrow cracks at distance.
            float pixels=max(fwidth(belt),.0001);
            float resolved=1.-smoothstep(.085,.55,pixels);
            vec2 splitUV=vec2(.36*along+.44*site.x+.07*site.y,.87*belt);
            vec3 deposit=texture2D(rf_surface,splitUV).rgb;
            float breakLine=abs(fract(belt*.83+.33*deposit.b+.08*bedrock.b)-.5);
            float joint=(1.-smoothstep(.018,.072+.25*min(.3,pixels),breakLine))*resolved;
            float mineral=smoothstep(.31,.72,bedrock.b*.63+deposit.b*.37);
            float scar=sin(.48*along+.19*site.y+.26*site.x+2.35*bedrock.b);
            float fissure=(1.-smoothstep(.012,.1+min(.19,fwidth(scar)),abs(scar)));
            joint*=.8*smoothstep(.2,.67,bedrock.b+.18*scar);
            if(driftBeds)joint*=seamLife*(1.-smoothstep(.91,2.1,fwidth(belt)*max(0.,surfaceScale.z-1.)));
            float shadow=clamp(.67+.68*(bedrock.b-.48)+.33*deposit.b-.46*fissure*resolved,.27,1.18);
            vec3 hue=mix(vec3(.69,.73,.77),vec3(1.29,1.16,.98),mineral);
            vec3 stone=diffuseColor.rgb*hue*shadow*(.65+.51*props.r);
            float cutMask=coverage*(1.-.48*up);
            diffuseColor.rgb=mix(diffuseColor.rgb,stone*(1.-.56*joint),cutMask);
            roughnessFactor=clamp(roughnessFactor+cutMask*(.26*(deposit.g-.6)+.11*joint-.12*mineral)*(1.-moisture),.13,.99);
            vec3 slope=vec3(-.18*side,1.,dip);
            grain=vec3(.58,0.,1.)*relief.x+relief.y*slope+ridge*(.51+.77*resolved);
          }
          if(driftBeds){
            float unresolved=smoothstep(.18,.92,fwidth(belt))*(1.-up);
            grain=mix(grain,ridge*.76,unresolved);
            roughnessFactor=mix(roughnessFactor,.76,.42*unresolved*coverage*(1.-moisture));
          }
          if(seepFoot){
            float contact=coverage*catchment*moisture;
            diffuseColor.rgb*=mix(vec3(1.),vec3(.54,.62,.68),contact);
            roughnessFactor=mix(roughnessFactor,.13+.23*props.g,contact);
            grain*=1.-.36*contact;
          }
          normal=normalize(normal+mat3(viewMatrix)*(grain-axis*dot(axis,grain))*.67*coverage);
        }
        if(rind&&province!=1.){
          // Resolve a dipping mineral face in metres. Retain the original
          // scanning scale for grain and reuse the packed height and AO.
          float up=smoothstep(.31,.86,axis.y);
          vec2 faceUV=vec2(site.z+.56*site.x,site.y-.25*site.x+.14*site.z);
          vec2 blockUV=mat2(.81,.59,-.59,.81)*faceUV*(.045*surfaceScale.x);
          vec3 mass=texture2D(rf_surface,blockUV).rgb;
          vec2 riftUV=faceUV*vec2(.127,.082)*surfaceScale.y+mass.rb*.19;
          vec3 joint=texture2D(rf_surface,riftUV).rgb;
          vec2 chip=texture2D(rf_relief,riftUV).rg*2.-1.;
          float footprint=max(length(dFdx(riftUV)),length(dFdy(riftUV)))*surfaceScale.z;
          float resolve=1.-smoothstep(.042,.29,footprint);
          if(mineralStrike){
            // Broad oxidation fronts cross a displaced joint. The existing
            // triplanar scan supplies the fine chips on the fracture faces.
            float station=dot(site,vec3(.49,-.14,.82));
            float slope=.18*sin(station*.051)+.14*cos(.096*site.y);
            float seamHeight=site.y+4.7*sin(station*.12)+.18*site.x+2.2*mass.b;
            float veinPhase=.46*seamHeight+1.34*joint.b+.72*sin(station*.3);
            float band=sin(veinPhase),grad=max(.005,fwidth(veinPhase));
            float erode=1.-smoothstep(.21,.93,grad);
            float notch=(1.-smoothstep(.018,.16+min(.33,grad),abs(band)))*erode;
            float oxide=smoothstep(.22,.78,.52*mass.b+.22*props.g+.19*band*erode+.23*joint.b);
            float damp=1.-smoothstep(.09,2.35,site.y+.8*(joint.b-.56));
            float strength=(1.-.78*up)*(1.-smoothstep(88.,215.,site.y));
            vec3 patchColor=mix(vec3(.55,.64,.77),vec3(1.24,1.04,.77),oxide);
            vec3 stone=mix(diffuseColor.rgb,pigment*(.46+.67*props.r),.33);
            diffuseColor.rgb=mix(diffuseColor.rgb,stone*patchColor*(1.-.35*notch-.21*damp),strength);
            roughnessFactor=mix(roughnessFactor,mix(.54+.34*props.g+.08*notch,.16+.17*mass.g,damp),.81*strength);
            vec3 bed=normalize(vec3(.18,1.,slope));
            vec3 edgeNormal=bed-axis*dot(axis,bed);
            normal=normalize(normal+mat3(viewMatrix)*edgeNormal*notch*clamp(band*9.,-1.,1.)*.62*strength);
          }
          if(jointGrain){
            float crust=clamp(.42*props.b+.36*joint.b+.22*mass.g,0.,1.);
            vec3 ash=mix(vec3(.83,.91,1.04),vec3(1.12,1.03,.92),crust);
            vec3 strong=mix(diffuseColor.rgb,pigment*(.46+.68*props.r),.42)*ash;
            diffuseColor.rgb=mix(diffuseColor.rgb,strong,jointWall)*(1.-jointCut*.42);
            roughnessFactor=mix(roughnessFactor,.53+.36*props.g,.28*jointWall);
            roughnessFactor=mix(roughnessFactor,.88,jointCut*.77);
            vec3 cutDir=faultAxis-axis*dot(faultAxis,axis);
            normal=normalize(normal+mat3(viewMatrix)*cutDir*jointCut*bedSlip*1.62);
          }
          if(footSilt){
            float grains=.6*props.b+.4*joint.b;
            float tide=site.y+.84*(grains-.5)+.38*sin(.32*site.z+.54*site.x);
            float wet=1.-smoothstep(.14,1.43+.75*(1.-up),tide);
            float grit=up*(1.-smoothstep(.7,3.4,tide))*smoothstep(.18,.69,grains);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.19,.109)*(.53+props.r),.65*grit);
            diffuseColor.rgb*=1.-.39*wet;
            roughnessFactor=mix(roughnessFactor,.12+.23*props.g+.19*grit,wet);
          }
          float ridgeCut=1.-smoothstep(.1,.39,.56*mass.b+.44*joint.b);
          float vein=clamp(.8*ridgeCut+.77*(1.-joint.r)+.36*(1.-props.r),0.,1.);
          float edge=clamp(.54*up+.65*joint.b+.3*mass.g-.29,0.,1.);
          float basal=1.-smoothstep(.12,2.65,site.y+mass.b*.86-joint.g*.31);
          float wet=basal*clamp(.48+.68*vein-.42*up,.08,1.);
          float faciesMix=smoothstep(.23,.73,.55*mass.b+.27*joint.g+.18*props.b);
          vec3 deposit=mix(vec3(.69,.75,.82),vec3(1.23,1.07,.86),faciesMix);
          float opacity=clamp(exposed*(1.-.69*smoothstep(.54,.91,up))*
             (1.-smoothstep(47.,123.,site.y)),0.,1.);
          diffuseColor.rgb*=mix(vec3(1.),deposit*(1.06-.53*vein+.12*edge)*
             mix(vec3(1.),vec3(.54,.63,.72),wet),opacity);
          float finish=clamp(.5+.35*mass.g+.16*edge-.19*joint.g,.33,.96);
          roughnessFactor=mix(roughnessFactor,mix(finish,.17+.16*joint.g,wet),opacity*.84);
          if(faultFaces){
            // Evaluate against the geometric normal. Camera motion and the
            // normal map cannot rotate beds or move the fault cut.
            vec3 slope=normalize(vec3(.27,1.,-.18));
            vec3 across=cross(axis,slope);
            float metric=max(.001,length(across));
            vec3 tangent=across/metric;
            vec3 dip=cross(tangent,axis);
            float panel=dot(site,vec3(.62,-.31,.81));
            // Offset different faces on the scale of an outcrop. Let the
            // source texture break up each run between large fractures.
            float turn=sin(.063*site.z-.11*site.x+.046*site.y+1.47*mass.g);
            float fault=sin(panel*.18+1.21*turn+1.48*mass.b+.62*joint.b);
            float breakWidth=max(.018,fwidth(fault));
            float stopBand=smoothstep(.01,.16+breakWidth,abs(fault));
            float ledge=dot(site,slope)*.39+.53*joint.b+.42*mass.b+.55*turn;
            ledge+=.32*sin(.54*ledge+.15*faceUV.x+.66*mass.g);
            ledge+=.43*smoothstep(-breakWidth,breakWidth,fault);
            float seam=fract(ledge)-.5;
            float aa=min(.48,.55*fwidth(ledge)*surfaceScale.z);
            float fine=(1.-smoothstep(.055,.34,aa))*smoothstep(.23,.69,metric);
            float line=(1.-smoothstep(.014,.071+aa,abs(seam)))*stopBand*fine;
            float fracture=(1.-stopBand)*resolve*smoothstep(.29,.58,props.b);
            float exposedBed=smoothstep(.29,.67,.42*joint.g+.33*mass.b+.25*props.b+.21*turn);
            line*=.16+.77*exposedBed;
            fracture*=.69*(1.-.73*exposedBed);
            float cavity=max(line,fracture);
            float bleach=smoothstep(.19,.69,joint.g*.68+edge*.32)*(.35+.65*mass.b);
            float strength=opacity*(1.-.76*up);
            vec3 tint=mix(vec3(.57,.66,.72),vec3(1.34,1.21,1.03),bleach);
            diffuseColor.rgb*=mix(vec3(1.),tint*(1.-.57*cavity),strength);
            roughnessFactor=mix(roughnessFactor,clamp(.71+.19*props.g-.23*bleach+.12*cavity,.32,.98),strength*(1.-wet));
            vec3 plane=dip*(line*clamp(seam*14.,-1.,1.)+.27*chip.y*resolve)
                     +tangent*(.43*fracture*sign(fault)+.18*chip.x*resolve);
            normal=normalize(normal+mat3(viewMatrix)*plane*strength);
          }
          if(splashBand){
            // Capillary uptake reaches higher on porous, sheltered faces.
            // The shoreline, roughness and normal response use one film.
            float swash=.26*sin(site.z*1.37+site.x*.44)+.12*sin(site.x*2.3-site.z*2.7);
            float pore=clamp(.54*joint.b+.31*props.g+.37*vein,0.,1.);
            float ledge=clamp(.33+.82*axis.y+.42*(1.-mass.r),0.,1.);
            float limit=.28+swash+.94*pore+.71*vein+.62*ledge*mass.b;
            float aa=max(.09,.66*fwidth(site.y));
            float contact=1.-smoothstep(limit-aa,limit+.18+aa,site.y);
            float damp=1.-smoothstep(limit-.1,limit+1.78+.72*pore,site.y);
            float fines=ledge*damp*(1.-.69*contact)*smoothstep(.13,.62,joint.g);
            float moss=vein*ledge*(damp-contact)*.46;
            float flow=clamp(contact*.68+.3*damp,0.,1.)*opacity;
            vec3 film=diffuseColor.rgb*mix(vec3(1.),vec3(.52,.65,.71),flow);
            vec3 silt=vec3(.152,.115,.072)*(.63+.7*mass.g);
            diffuseColor.rgb=mix(film,silt*vec3(1.-moss,1.,1.-moss),opacity*fines);
            roughnessFactor=mix(roughnessFactor,.102+.16*joint.g+.14*fines,flow);
            wet=max(wet,flow);
            chip*=1.-.56*flow;
          }
          vec3 chipSlope=vec3(.56*chip.x-.25*chip.y,chip.y,chip.x+.14*chip.y);
          normal=normalize(normal+mat3(viewMatrix)*(chipSlope-axis*dot(chipSlope,axis))*
             (.52+.51*vein)*opacity*resolve*(1.-.6*wet));
        }
      }
      #include <lights_physical_fragment>
    `).replace("#include <opaque_fragment>",`
      if(rockView==1)outgoingLight=diffuseColor.rgb;
      if(rockView==2)outgoingLight=normalize(normal*mat3(viewMatrix))*.5+.5;
      if(rockView==3)outgoingLight=vec3(roughnessFactor);
      #include <opaque_fragment>
    `);
  };
  m.customProgramCacheKey=()=>base+"|rock-face"+(extra?"-substrate":"");
  m.needsUpdate=true;
  return {inspect(channel=0){
    if(!Number.isInteger(channel)||channel<0||channel>3)throw RangeError("Rock channel");
    controls.rockView.value=channel;
  },update(on,blend=false,shore=false,layers=false,ripple=false,ground=false,surface={}){
    controls.ledgeGrowth.value=!!(surface.ledgeGrowth&&surface.forest&&surface.cleavage);
    controls.sortedFoot.value=!!surface.sortedFoot;
    const settings=surface.surfaceProfile;
    const scale=controls.surfaceScale.value;
    scale[0]=settings?30/settings.formationMetres:1;
    scale[1]=settings?2.9/settings.seamMetres:1;
    scale[2]=settings?.detailPixels??1;
    controls.driftBeds.value=!!surface.driftBeds;
    controls.seepFoot.value=!!surface.seepFoot;
    controls.groveSoil.value=!!surface.groveSoil;
    controls.alpineFlow.value=!!surface.alpineFlow;
    controls.splitTide.value=!!surface.splitTide;
    controls.rind.value=!!surface.rind;
    controls.faultFaces.value=!!surface.faultFaces;
    controls.splashBand.value=!!surface.splashBand;
    controls.mineralStrike.value=!!surface.mineralStrike;
    controls.jointGrain.value=!!surface.jointGrain;
    controls.footSilt.value=!!surface.footSilt;
    controls.dipGrain.value=!!surface.dipGrain;
    controls.filterRelief.value=!!surface.filterRelief;
    controls.tideline.value=!!surface.tideline;controls.seaSteps.value=!!surface.seaSteps;controls.surgePools.value=!!(surface.surgePools&&surface.seaSteps);
    controls.chutes.value=!!surface.chutes;
    controls.fabric.value=!!surface.fabric;controls.riverFinish.value=!!surface.riverFinish;controls.forestEdge.value=!!surface.forestEdge;
    controls.groundCover.value=!!ground;controls.washEdge.value=!!ripple;
    controls.facies.value=!!layers;controls.tide.value=!!shore;
    controls.struck.value=!!on;controls.geology.value=!!blend;
    for(const key of ["runoff","iron","polish","growth"])controls[key].value=!!surface[key];
  },dispose(){m.onBeforeCompile=prior;m.customProgramCacheKey=key;m.needsUpdate=true}};
}

// A receding toe and uneven upper benches. Keep the submerged boundary in place.
export function inletPoint(x,h,d){
  if(h<=0)return [x,h];
  const side=Math.sign(x),cut=Math.min(1,h/8);
  const joint=Math.sin(.067*d+side+.011*h);
  const ledge=Math.sin(.23*h+.028*d);
  const scallop=5*Math.exp(-Math.abs(h-3)*.18)+2.3*ledge+3.4*joint;
  return [x+side*cut*scallop,h+cut*(1.85*ledge+Math.min(1,h/60)*9*joint)];
}
// Erode the headlands above the tide. Lock all vertices of triangles crossing the water.
export function coastalCut(x,y,d){
  if(y<=0||d>275)return [x,y];
  const side=Math.sign(x),joint=Math.sin(d*.089+side*.9+.028*y);
  const s=Math.min(1,y/24)*Math.min(1,(275-d)/31);
  const layer=(y+.12*d+5*joint)/17.5;
  const fraction=layer-Math.floor(layer);
  const ledge=Math.tanh((fraction-.54)*8)-2*(fraction-.5);
  const cave=Math.exp(-Math.abs(y-18-4*joint)*.055);
  const gate=.5+.5*Math.sin(.039*d-.71*side);
  const recess=22*gate*gate*cave+11*joint+7*ledge;
  return [side*Math.max(43,Math.abs(x)+s*recess),y+s*(6*ledge+Math.min(1,y/68)*(13*joint-6*gate))];
}
export function tidalMesh(geometry){
  const g=geometry.clone(),v=g.attributes.position,ix=g.index.array;
  const keep=new Uint8Array(v.count);
  for(let i=0;i<ix.length;i+=3){
    const [a,b,c]=[ix[i],ix[i+1],ix[i+2]];
    if(Math.min(v.getY(a),v.getY(b),v.getY(c))<=0)keep[a]=keep[b]=keep[c]=1;
  }
  for(let i=0;i<v.count;i++)if(!keep[i]){
    const z=v.getZ(i),[x,h]=coastalCut(v.getX(i),v.getY(i),-z);
    v.setXYZ(i,x,h,z);
  }
  g.computeVertexNormals();g.computeBoundingSphere();return g;
}
// Split every source triangle into four using shared edge samples. Keep triangles
// intersecting the sea exactly in their original plane, including their boundary.
export function promontory(x,y,d){
  if(y<=0||d>=275||d<=-100)return [x,y,-d];
  const s=Math.sign(x),r=Math.abs(x),side=s<0;
  const w=Math.min(1,y/14,(275-d)/46,(d+100)/52,Math.max(0,(455-r)/120));
  const cove=Math.exp(-(((d-(side?168:73))/(side?52:31))**2));
  const tilt=side?-.37:.29;
  const bed=Math.sin(.147*(y+d*tilt)+.78*Math.cos(.041*x));
  const fault=Math.abs(Math.sin(d*.112+y*.044+.073*x+1.41*s));
  const angular=Math.abs(Math.sin(.084*d-.078*r+1.77*s));
  const spall=12*Math.max(0,1-2.5*fault)-3.2*bed+9*(angular-.62);
  const cut=side?38*cove-9*bed+spall:19*cove+spall+7*Math.sin((y+d)*.083);
  const h=side?y*(.72+.28*cove)+7*bed-6*fault:y*(1.12+.24*fault)+5*bed-8*cove;
  return [s*Math.max(43,r+w*cut),Math.max(.1,y+w*(h-y)),-d+w*(side?2.8:-3.6)*bed];
}
export function inletBanks(T,source){
  const src=source.attributes.position,ix=source.index.array;
  const vertices=Array.from({length:src.count},(_,j)=>[src.getX(j),src.getY(j),src.getZ(j)]);
  const edges=new Map(),locked=new Set(),indices=[];
  const mid=(a,b)=>{
    const id=Math.min(a,b)*src.count+Math.max(a,b);
    if(!edges.has(id)){
      const p=vertices[a].map((v,i)=>(v+vertices[b][i])*.5);
      edges.set(id,vertices.push(p)-1);
    }
    return edges.get(id);
  };
  for(let j=0;j<ix.length;j+=3){
    const a=ix[j],b=ix[j+1],c=ix[j+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
    indices.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);
  }
  // Preserve only the new triangles actually touching the sea.
  for(let j=0;j<indices.length;j+=3){
    const a=indices[j],b=indices[j+1],c=indices[j+2];
    if(Math.min(vertices[a][1],vertices[b][1],vertices[c][1])<=0){
      locked.add(a);locked.add(b);locked.add(c);
    }
  }
  const out=new T.BufferGeometry(),v=new Float32Array(vertices.length*3);
  vertices.forEach(([x,y,z],i)=>v.set(locked.has(i)?[x,y,z]:promontory(x,y,-z),3*i));
  out.setAttribute("position",new T.BufferAttribute(v,3));out.setIndex(indices);
  out.computeVertexNormals();out.computeBoundingSphere();return out;
}
// Locate exposed rock at the intersection of each triangle and sea level.
// The existing bank and vegetation remain untouched.
export function tideSites(g){
  const pos=g.attributes.position,ix=g.index.array,sites=[];
  for(let i=0;i<ix.length;i+=3){
    const hits=[];
    for(let j=0;j<3;j++){
      const a=ix[i+j],b=ix[i+(j+1)%3],ha=pos.getY(a),hb=pos.getY(b);
      if((ha<0)===(hb<0))continue;
      const t=ha/(ha-hb);
      hits.push([pos.getX(a)*(1-t)+pos.getX(b)*t,pos.getZ(a)*(1-t)+pos.getZ(b)*t]);
    }
    if(hits.length!==2)continue;
    const [[u,v],[w,h]]=hits,len=Math.hypot(u-w,v-h);
    const count=Math.ceil(len/2.6);
    for(let k=0;k<count;k++){
      const t=(k+.5)/count,x=u+(w-u)*t,z=v+(h-v)*t;
      if(z>40||z< -264||Math.abs(x)<44||Math.abs(x)>174)continue;
      const shelf=.5+.5*Math.sin(z*.158+Math.cos(.047*z)+Math.sign(x)*1.41);
      if(shelf<.15)continue;
      const teeth=x>0?1:.58;
      const width=Math.min((Math.abs(x)-43)*.56,1.35+5.2*shelf*teeth);
      sites.push({x,z,width,height:width*(x>0?1.12:.51)*(.75+.39*Math.cos(.83*z))});
    }
  }
  return sites;
}
function tidalRocks(T,bank,mat){
  const sites=tideSites(bank),g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const edge=1-.24*Math.abs(Math.sin(x*5+y*3+z*7));
    p.setXYZ(i,x*edge+.22*y,Math.sign(y)*Math.abs(y)**.76*edge,z*edge);
  }
  g.computeVertexNormals();
  const obj=new T.Object3D(),rocks=new T.InstancedMesh(g,mat,sites.length);
  sites.forEach(({x,z,width,height},i)=>{
    obj.position.set(x,0,z);obj.scale.set(width,height,width*.72);
    obj.rotation.y=.21*z;obj.updateMatrix();rocks.setMatrixAt(i,obj.matrix);
  });
  rocks.visible=false;return rocks;
}
// Build an apron of cross-bedded rock from existing sea-plane intersections.
// Every rib runs below datum at the ends and returns into the landward bank.
export function waveCuts(T,bank,pools=false){
  const vertices=[],faces=[];
  for(const [idx,{x,z,width,height}] of tideSites(bank).entries()){
    if(idx%3||width<1.35)continue;
    const side=Math.sign(x),origin=vertices.length/3;
    const dip=Math.sin(z*.087+side);
    const reach=Math.min(Math.abs(x)-43.3,width*(1.48+.54*dip));
    const crest=(side>0?11:5)+height*1.23+6*Math.cos(.121*z);
    const stations=pools?18:10,profile=[[-.49,.37],[.025,.84],[.11,.51],[.22,.92],[.31,.66],
      [.41,.7],[.55,.23],[.61,.46],[.82,.12],[1,-.64],[.58,-2.6],[-.43,-3.1]];
    for(let i=0;i<=stations;i++){
      const u=2*i/stations-1,s=z+u*(4+width*1.34);
      const cut=Math.abs(Math.sin(.77*s+dip)),rim=Math.max(0,1-u*u);
      for(let j=0;j<profile.length;j++){
        const [h,lip]=profile[j],breaks=Math.max(0,1-3*Math.abs(Math.sin(.39*s+2*h)));
        const retreat=lip*rim-.34*breaks-.27*cut-.21*Math.abs(u);
        const a=side*Math.max(43.3,Math.abs(x)-reach*retreat);
        const b=crest*h*(.69+.31*cut)-Math.abs(u)**3*(crest+4)+.38*Math.sin(s*.52+j);
        if(pools){
          const exposed=side>0,notch=Math.max(0,1-4.4*Math.abs(u+.19*dip));
          const pocket=Math.max(0,1-5*Math.abs(u-.51));
          const slope=exposed?.31:-.12;
          const groove=exposed?(j===2||j===6?1.19:.09):(j===3?.54:.06);
          const push=(groove+notch*1.13-(exposed?.43:.21))*reach*rim;
          const y=b*(exposed?1.14:.76)+slope*(s-z)*rim;
          const hollow=(j>0&&j<5)?Math.max(pocket,notch)*(.39*crest+2):0;
          vertices.push(side*Math.max(43.3,Math.abs(a)+push),j===0||j===11?Math.min(y,-.92):y-hollow,
            s+h*(dip*3.1-1.1)+(exposed?1.47:-.73)*h*rim);
        }else vertices.push(a,b,s+h*(dip*3.1-1.1));
        if(!i||!j)continue;
        const k=origin+i*profile.length+j,prev=k-profile.length;
        if(side>0)faces.push(prev-1,k-1,prev,k-1,k,prev);
        else faces.push(prev-1,prev,k-1,k-1,prev,k);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setIndex(faces);
  g.computeVertexNormals();g.computeBoundingSphere();return g;
}
import {drainage} from "./highlands.mjs";
export function inlet(T,mesh,maps){
  const original=mesh.geometry,carved=original.clone(),pos=carved.attributes.position;
  for(let i=0;i<pos.count;i++){
    const z=pos.getZ(i),[x,h]=inletPoint(pos.getX(i),pos.getY(i),-z);
    pos.setXYZ(i,x,h,z);
  }
  carved.computeVertexNormals();
  const reef=tidalMesh(carved),banks=inletBanks(T,reef);
  const stone=outcrop(T,mesh.material,maps,{climate:"coast"});
  const escarpment=banks.clone(),high=escarpment.attributes.position;
  // Keep the planted inlet and the moving tideline on their surveyed triangles.
  for(let i=0;i<high.count;i++){
    const x=high.getX(i),y=high.getY(i),d=-high.getZ(i);
    const gain=Math.max(0,Math.min(1,(d-312)/70,(y-66)/104));
    if(!gain)continue;
    const {rib,channel}=drainage(d,x,y,1.58);
    high.setX(i,x+Math.sign(x)*gain*(18*channel-12*rib));
    high.setY(i,y+gain*(26*rib-41*channel));
  }
  escarpment.computeVertexNormals();escarpment.computeBoundingSphere();
  const regular=waveCuts(T,banks),eroded=waveCuts(T,banks,true);
  // The overhanging notch closes at the existing upper and lower seams.
  const broken=eroded.clone(),p=broken.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const span=Math.max(0,1-Math.abs(y-.87)/1.48);
    const slip=Math.sin(.29*z+.35*Math.abs(x))+.51*Math.cos(.62*z);
    const joint=Math.max(0,1-4.4*Math.abs(slip));
    p.setX(i,x+Math.sign(x)*span*(.32+.88*joint));
  }
  broken.computeVertexNormals();broken.computeBoundingSphere();
  const apron=new T.Mesh(regular,mesh.material);
  apron.visible=false;
  const rocks=tidalRocks(T,banks,mesh.material);mesh.add(rocks,apron);
  return {geometry:carved,reef,banks,inspect:stone.inspect,update(active,local=false,ground=false,surface={}){
    rocks.visible=!!(active&&local&&surface.inletShape&&surface.tideline);
    apron.visible=!!(surface.seaSteps&&rocks.visible);
    apron.geometry=surface.surgePools?(surface.splitTide?broken:eroded):regular;
    mesh.geometry=active?(local?(surface.inletShape?(surface.drainage?escarpment:banks):reef):carved):original;stone.update(active,true,true,local,local,ground,surface);
  },
    dispose(){apron.removeFromParent();regular.dispose();eroded.dispose();broken.dispose();rocks.removeFromParent();rocks.geometry.dispose();rocks.dispose();mesh.geometry=original;stone.dispose();carved.dispose();reef.dispose();escarpment.dispose();banks.dispose()}};
}
