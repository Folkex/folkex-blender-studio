// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {face} from "./rock-face.mjs";
import {cloudBanks} from "../../skills/folkex-blender-studio/scripts/alpine-light.mjs";
import {stoneSet,outcrop} from "../../skills/folkex-blender-studio/scripts/lithology.mjs";
import {sprayProfile,throwSnow,wheelAt,wheelSnow,trackGLSL} from "../../skills/folkex-blender-studio/scripts/impressions.mjs";
import {patina} from "../../skills/folkex-blender-studio/scripts/patina.mjs";
import {trim} from "../../skills/folkex-blender-studio/scripts/trim.mjs";
import {carTrim} from "./trim-data.mjs";
import {lightBalance} from "../../skills/folkex-blender-studio/scripts/alpine-light.mjs";
import {frostShelves,snowCut,winterRange} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {planting,nursery,bankHeight} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";
import {detail} from "../../skills/folkex-blender-studio/scripts/budget.mjs";
import {CSM} from "three/addons/csm/CSM.js";
import {Reflector} from "three/addons/objects/Reflector.js";
import {snowPenumbra,iceReliefGLSL,iceCoverageGLSL,pressureSnow,compaction,snowBeams,winterLayers,treadMap,sprayRate,winterSky,roadFinish} from "../../skills/folkex-blender-studio/scripts/winter.mjs";
import {driver,random,center,slope,clamp} from "./track.mjs";
import {coupe} from "./coupe.mjs";

export function create(T,renderer){
  const world=new T.Scene(),camera=new T.PerspectiveCamera(55,16/9,.25,650);
  const rand=random(197),sky=winterSky(T),track=treadMap(T),post=roadFinish(T,renderer,1280,720);
  const car=coupe(T),field=new T.Group(),player=driver();
  const direction=new T.Vector3(.83,.52,-.38).normalize();
  const winterSun=winterSky(T,direction),snowAir=snowBeams(T);car.root.add(snowAir.root);
  const cuts=wheelSnow(T,player,car.wheels.map(o=>o.position),center,slope);
  const kit=trim(T,car.root,carTrim);world.add(car.root,field);
  const sun=new T.DirectionalLight(0xffdfad,2.2);
  const bounce=new T.HemisphereLight(0xd1e8ff,0xa6c8e5,.86);
  sun.position.set(40,29,-60);world.add(sun,bounce);
  world.fog=new T.FogExp2(0xf3e7dc,.0052);
  const csm=new CSM({camera,parent:world,cascades:3,maxFar:128,shadowMapSize:1024,
    lightDirection:new T.Vector3(-.83,-.52,.38).normalize(),lightIntensity:3.1,shadowBias:-.00012});
  csm.fade=true;csm.updateFrustums();
  for(const l of csm.lights){l.color.set(0xffdfad);l.shadow.normalBias=.032}
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const flags={sunAir:{value:false},icePores:{value:false},brokenGlaze:{value:false},calmIce:{value:false},iceVeil:{value:false},snowPixels:{value:1},rutGlaze:{value:false},floeRelief:{value:false},treadBreak:{value:false},contactWake:{value:false},contactPoints:{value:car.wheels.map(()=>new T.Vector2())},pressedIce:{value:false},blackIce:{value:false},glaze:{value:false},spindrift:{value:false},powder:{value:false},loadFactor:{value:1},rough:{value:false},shine:{value:false},detail:{value:false},glass:{value:false},lamps:{value:false},origin:{value:new T.Vector2()}};
  const snow=new T.MeshStandardMaterial({color:0xf4f8ff,roughness:.91,normalMap:track});
  const penumbra=snowPenumbra(T.ShaderChunk.shadowmap_pars_fragment);
  snow.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",()=>penumbra);
    Object.assign(s.uniforms,flags,cuts.uniforms);
    s.fragmentShader=trackGLSL+pressureSnow+iceCoverageGLSL+iceReliefGLSL+`uniform bool sunAir,contactWake,pressedIce,blackIce,powder,spindrift,glaze;uniform vec2 contactPoints[4];uniform float loadFactor;uniform bool rough,shine,detail,glass,lamps;uniform vec2 origin; varying vec2 road;
      float grain(vec2 p){
        if(pressedIce)p=mat2(.921061,.389418,-.389418,.921061)*p;
        vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        vec4 r;
        if(pressedIce){
          // Adjacent cells must evaluate a shared corner in the same order.
          vec4 x=a.x+vec4(0.,1.,0.,1.),y=a.y+vec4(0.,0.,1.,1.);
          vec4 ix=fract(x*.1031),iy=fract(y*.1177);
          vec4 h=ix*(iy+33.33)+iy*(ix+19.19);
          r=fract((ix+h)*(iy+h));
        }else r=fract(sin(dot(a,vec2(53.2,27.1))+vec4(0.,53.2,27.1,80.3))*3298.3);
        return mix(mix(r.x,r.y,f.x),mix(r.z,r.w,f.x),f.y);
      }
      `+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float n=grain(road*.5)*.5+grain(road*3.5)*.33+grain(road*16.)*.17;
        float footprintWidth=max(length(dFdx(road)),length(dFdy(road)));
        float resolved=1.-smoothstep(.019,.123,footprintWidth*snowPixels);
        if(rutGlaze){
          n=mix(grain(road*.5)*.6+grain(road*3.5)*.23+.085,n,resolved);
        }
        float line=abs(abs(road.x)-.86);
        float ice=1.-smoothstep(.12,.39,line);
        if(detail)diffuseColor.rgb*=vec3(.85,.91,1.)*(.63+.54*n);
        if(rough)diffuseColor.rgb*=mix(vec3(1.),vec3(.48,.62,.81),ice);
        vec2 wheel=pressure(road);
        vec3 granular=vec3(0.);
        if(powder)granular=snowSurface(road,vec2(wheel.x*loadFactor,wheel.y));
        float tread=.83+.17*sin(road.y*53.+abs(road.x)*18.);
        vec3 stateIce=vec3(0.);
        if(rutGlaze){
          stateIce=rutState(road,wheel,floeSample(road));
          tread=mix(.83,tread,resolved);
          granular.z=mix(.48,granular.z,resolved);
          granular.x+=.028*stateIce.y-.046*stateIce.x;
          granular.y=clamp(granular.y+.18*stateIce.x-.39*stateIce.y,0.,1.);
        }
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.086,.173,.267)*tread,wheel.x*.83);
        diffuseColor.rgb+=vec3(.43,.44,.46)*wheel.y;
        if(powder){
          float press=granular.y,speck=granular.z;
          vec3 powderTone=vec3(.76,.84,.92)*(.61+.71*speck);
          vec3 compact=vec3(.15,.219,.288)*(.54+.73*speck);
          diffuseColor.rgb=mix(powderTone,compact,press)+vec3(.18)*wheel.y;
        }
        float extent=clamp(min(min((road.y-260.)/11.,(370.-road.y)/11.),(5.15-abs(road.x))/1.42),0.,1.);
        float iceThreshold=spindrift?extent*(.37+.18*grain(road*vec2(.59,.12))):.64;
        if(spindrift&&powder){
          float bank=smoothstep(3.9,6.3,abs(road.x)+.51*n);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.89,.98)*(.67+.55*n),bank);
          diffuseColor.rgb*=1.-.17*wheel.x*loadFactor;
          diffuseColor.rgb+=.13*wheel.y*vec3(.72,.81,.89);
        }
        float polish=0.,ridge=0.;
        if(glaze){
          float breaks=grain(road*vec2(2.4,.32))+.35*grain(road*vec2(5.,1.8));
          polish=extent*smoothstep(.18,.82,breaks);
          ridge=smoothstep(4.4,6.2,abs(road.x)+.73*n);
          iceThreshold=extent*(.29+.23*breaks);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.39,.52)*(.75+.36*n),polish*.57);
          diffuseColor.rgb*=1.-.22*wheel.x*(1.-.62*tread);
          diffuseColor.rgb+=vec3(.081,.084,.09)*(wheel.y+ridge)*(1.-n);
        }
        float footprint=0.;
        if(contactWake){
          for(int k=0;k<4;k++){
            vec2 radius=(road-contactPoints[k])*vec2(2.62,1.5);
            float r2=dot(radius,radius);
            footprint=max(footprint,.74*exp(-r2*1.5)+.26*exp(-r2*.41));
          }
        }
        float coverage=0.,crust=0.;
        vec3 floeField=vec3(0.);
        vec2 floeTracks=vec2(0.);
        if(floeRelief){
          floeField=floeSample(road);
          floeTracks=floeContact(wheel,loadFactor,floeField.z);
        }
        if(pressedIce){
          float stripe=grain(road*vec2(1.16,.35)+n*.3);
          float chipped=grain(road*vec2(7.3,2.6)+stripe);
          crust=smoothstep(.37,.8,.48*stripe+.31*chipped+.21*n);
          wheel.x*=1.-.5*crust*(1.-wheel.x);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.81,.9),
             crust*wheel.x*(.55+.18*tread));
        }
        if(blackIce){
          float drift=.68*grain(road*vec2(.68,.29))+.32*grain(road*vec2(2.3,.98));
          coverage=pressedIce?pressureGlass(extent,n,drift,wheel,crust):iceCoverage(extent,n,drift,wheel);
          if(floeRelief){
            float pooled=extent*(.31*floeTracks.x+.23*(1.-floeField.z));
            coverage=clamp(coverage*(1.-.42*floeField.z)+pooled-.66*floeTracks.y,0.,1.);
          }
          if(rutGlaze){
            float island=extent*stateIce.z;
            coverage=clamp(.82*coverage+.43*island-.19*stateIce.y,0.,1.);
            vec2 under=(road-origin-vec2(0.,-1.53))*vec2(.93,1.56);
            footprint=max(footprint,.47*exp(-dot(under,under)));
          }
          if(iceVeil){
            float entry=iceWindow(road,stateIce,floeField);
            coverage*=.34+.79*entry;
            float contactSoft=0.;
            for(int k=0;k<4;k++){
              vec2 delta=(road-contactPoints[k])*vec2(3.8,2.36);
              contactSoft=max(contactSoft,exp(-dot(delta,delta)));
            }
            footprint=max(footprint,contactSoft);
            if(calmIce){
              if(brokenGlaze){
                float churn=packedCrust(road,stateIce,floeField);
                float splitEdge=smoothstep(.24,.74,churn+.36*wheel.y+.18*(n-.5));
                coverage*=1.-.76*splitEdge;
                float crush=wheel.x*(.35+.65*n);
                granular.x+=.036*splitEdge+.027*wheel.y*n-.04*crush;
                diffuseColor.rgb*=1.-.26*crush;
              }
              float lip=clamp(wheel.y*(.65+.51*n),0.,1.);
              float displaced=lip*(1.-.76*entry);
              coverage=clamp(coverage*(.87+.13*entry)+.29*displaced,0.,1.);
              if(icePores){
                float exposed=bareIce(road,stateIce,floeField);
                coverage*=.21+.79*exposed;
                displaced*=.33+.49*n;
                diffuseColor.rgb*=1.-.31*wheel.x*(1.-exposed);
              }
              diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.85,.94),displaced*.42);
              contactSoft=sqrt(contactSoft);
              footprint=max(footprint,contactSoft);
            }
            diffuseColor.rgb*=1.-.36*contactSoft;
          }
          if(contactWake)coverage*=1.-.88*footprint;
          float trackEdge=clamp(wheel.y+.55*wheel.x,0.,1.);
          float powderEdge=smoothstep(3.2,5.6,abs(road.x)+.67*n);
          vec3 frost=vec3(.095,.194,.297)*(.71+.44*n);
          diffuseColor.rgb*=mix(.84+.22*n,1.11,powderEdge);
          diffuseColor.rgb=mix(diffuseColor.rgb,frost,.87*coverage);
          diffuseColor.rgb+=vec3(.22,.24,.27)*trackEdge*(1.-coverage);
          float edge=rutGlaze?.63+.27*(n-.5)+.1*stateIce.y:.65+.17*(n-.5);
          if(iceVeil)edge=clamp(edge-.12+.25*wheel.y+.067*(n-.5),.47,.84);
          if(glass&&coverage>edge&&wheel.y<.45)discard;
        }else if(wheel.x<.1&&glass&&road.y>260.&&road.y<370.&&abs(road.x)<5.15&&n<iceThreshold&&line>.16)discard;
        if(treadBreak&&powder){
          float history=clamp(wheel.x*(.75+.31*n),0.,1.);
          float wind=grain(road*vec2(.91,.34)+vec2(2.*n,n));
          float chip=smoothstep(.37,.68,wind+.28*wheel.y);
          float polishEdge=granular.y*(1.-.72*chip);
          float ridgeTint=smoothstep(.38,.8,n+.29*wind);
          vec3 cold=vec3(.092,.182,.275)*(.7+.42*tread);
          diffuseColor.rgb*=mix(vec3(.83,.89,.97),vec3(1.04,1.01,.97),ridgeTint);
          diffuseColor.rgb=mix(diffuseColor.rgb,cold,clamp(.72*history+.33*polishEdge,0.,1.));
          diffuseColor.rgb+=vec3(.17,.16,.15)*wheel.y*(.51+chip);
          crust=max(crust,chip*.84*(1.-history));
        }
        if(floeRelief){
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.084,.175,.245)*(.62+.39*tread),floeTracks.x*.73);
          diffuseColor.rgb+=vec3(.165,.18,.196)*floeTracks.y;
        }
        if(contactWake)diffuseColor.rgb*=1.-.86*footprint;
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        if(rough)roughnessFactor=mix(.92,.115,ice);
        roughnessFactor=mix(roughnessFactor,.187,wheel.x);
        if(powder&&rough)roughnessFactor=mix(.91,.145+.18*granular.z,granular.y);
        if(glaze&&rough){
          roughnessFactor=mix(roughnessFactor,.078+.081*n,polish);
          roughnessFactor=mix(roughnessFactor,.24+.27*tread,wheel.x);
          roughnessFactor=mix(roughnessFactor,.98,clamp(ridge+wheel.y,0.,1.));
        }
        if(blackIce&&rough){
          float pack=clamp(.78*wheel.x+.43*granular.y,0.,1.);
          roughnessFactor=mix(.93-.41*pack,.093+.047*n,coverage);
          if(pressedIce){
            float compacted=mix(.93,.33+.17*tread,pack*(1.-.64*crust));
            roughnessFactor=mix(compacted,.074+.18*crust,coverage);
            if(floeRelief){
              float slick=clamp(coverage+floeTracks.x*.64,0.,1.);
              roughnessFactor=mix(roughnessFactor,.058+.235*floeField.z,slick);
              roughnessFactor=mix(roughnessFactor,.94,floeTracks.y);
              if(rutGlaze){
                roughnessFactor=mix(roughnessFactor,.118+.21*floeField.z,coverage*stateIce.z);
                roughnessFactor=mix(roughnessFactor,.965,stateIce.y);
                if(brokenGlaze){
                  float dust=packedCrust(road,stateIce,floeField);
                  roughnessFactor=mix(roughnessFactor,.89,dust*(1.-.58*wheel.x));
                }
                if(iceVeil)roughnessFactor=mix(.96,roughnessFactor,
                  smoothstep(.06,.88,iceWindow(road,stateIce,floeField)+.14*coverage));
              }
            }
          }
        }
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        if(powder){
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 a=cross(dy,normal),b=cross(normal,dx);
          float det=dot(dx,a);
          vec3 slope=dFdx(granular.x)*a+dFdy(granular.x)*b;
          float falloff=1.-smoothstep(14.,47.,length(vViewPosition));
          if(blackIce)falloff*=1.21-.98*coverage;
          normal=normalize(normal-.84*falloff*sign(det)*slope/max(abs(det),.000001));
          if(floeRelief){
            vec3 flow=mat3(viewMatrix)*vec3(floeField.x,0.,-floeField.y);
            if(rutGlaze)flow*=mix(1.26,.39,stateIce.z);
            normal=normalize(normal+.095*flow*falloff*(coverage+.6*floeTracks.x));
          }
        }
      `).replace("#include <opaque_fragment>",`
        if(treadBreak){
          // Read actual shadowed light from the directional cascades.
          float incident=dot(reflectedLight.directDiffuse,vec3(.26,.64,.1));
          float shade=1.-smoothstep(.023,.34,incident);
          if(sunAir){
            float width=min(.16,.51*fwidth(incident));
            float edge=1.-smoothstep(.015,.31+width,incident);
            outgoingLight*=mix(vec3(1.064,.994,.89),vec3(.63,.785,1.02),edge*(1.-.52*coverage));
            outgoingLight+=vec3(.012,.021,.043)*edge*(1.-coverage);
          }else outgoingLight*=mix(vec3(1.),vec3(.59,.71,.88),shade*(1.-.71*coverage));
        }
        #include <opaque_fragment>
      `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float head=road.y-origin.y;
        if(lamps&&head>2.&&head<19.){
          float side=abs(abs(road.x-origin.x)-.74);
          totalEmissiveRadiance+=vec3(1.2,.78,.29)*exp(-side*side/(.1+head*.2))*smoothstep(2.,4.,head)*(1.-smoothstep(6.,19.,head));
        }
        if(shine)totalEmissiveRadiance+=vec3(.48,.25,.12)*smoothstep(4.8,6.3,abs(road.x))*
          (1.-smoothstep(6.3,8.,abs(road.x)))*smoothstep(-.5,.5,normal.x);
      `);
    s.vertexShader=trackGLSL+"attribute vec2 route; varying vec2 road;\n"+s.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nroad=route;vec2 mark=pressure(route);transformed.y+=.045*mark.y-.022*mark.x;");
  };
  const u=[],road=[],pos=[],flat=[],index=[];
  for(let i=0;i<=820;i++){
    const d=i-30;
    for(let j=0;j<=84;j++){
      const x=(j-42)*.25,offset=x+Math.sign(x)*Math.pow(Math.max(0,Math.abs(x)-6),2.8);
      const drift=clamp((Math.abs(x)-5.3)*1.6,0,1);
      const height=drift*(.71+.17*Math.cos(d*.55)+.22*Math.sin(offset*1.6+d*.3)+.27*rand())+
        Math.max(0,Math.abs(offset)-14)*(.17+.14*Math.sin(d*.04+x)+rand()*.14);
      pos.push(center(d)+offset,height,-d);flat.push(center(d)+offset,height*.33,-d);
      road.push(offset,d);u.push(clamp(offset/4+.5,0,1),d/4);
      const k=i*85+j;
      if(i&&j)index.push(k-86,k-85,k,k-86,k,k-1);
    }
  }
  const terrain=[flat,pos].map(points=>{
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(points,3));
    geo.setAttribute("route",new T.Float32BufferAttribute(road,2));
    geo.setAttribute("uv",new T.Float32BufferAttribute(u,2));geo.setIndex(index);
    geo.computeVertexNormals();return geo;
  });
  const bed=new T.Mesh(terrain[1],snow);bed.receiveShadow=true;world.add(bed);
  const mirror=new Reflector(new T.PlaneGeometry(75,111),{textureWidth:768,textureHeight:432,color:0xd5e8fd});
  Object.assign(mirror.material.uniforms,cuts.uniforms,{icePores:flags.icePores,brokenGlaze:flags.brokenGlaze,calmIce:flags.calmIce,iceVeil:flags.iceVeil,treadBreak:flags.treadBreak,rutGlaze:flags.rutGlaze,snowPixels:flags.snowPixels});
  mirror.material.uniforms.floeRelief=flags.floeRelief;
  mirror.material.uniforms.pressedIce=flags.pressedIce;
  mirror.material.uniforms.blackIce=flags.blackIce;
  mirror.material.fragmentShader=trackGLSL+iceReliefGLSL+"uniform bool blackIce,pressedIce;\n"+mirror.material.fragmentShader.replace("blendOverlay( base.rgb, color )",
    "mix(vec3(.28,.43,.61),base.rgb,blackIce?.71:.32)");
  mirror.material.vertexShader="varying vec2 floe;\n"+mirror.material.vertexShader.replace(
    "vUv = textureMatrix", "floe=position.xy; vUv = textureMatrix");
  mirror.material.fragmentShader="varying vec2 floe;\n"+mirror.material.fragmentShader.replace(
    "vec4 base = texture2DProj( tDiffuse, vUv );",`
      vec4 sampleCoord=vUv;
        float station=315.+floe.y;
        float bend=12.*sin(.024*station)+5.*sin(.043*station);
        vec3 rippleField=vec3(0.);
        vec2 point=vec2(floe.x-bend,station);
        if(floeRelief)rippleField=floeSample(point);
        vec3 stateIce=vec3(0.);
        if(rutGlaze)stateIce=rutState(point,pressure(point),rippleField);
      if(blackIce){
        float frost=sin(11.2*floe.y+1.7*sin(8.4*floe.x))+cos(17.1*floe.x-5.7*floe.y);
        vec2 ripple=vec2(.26*sin(5.9*floe.x+frost),frost);
        if(floeRelief)ripple=mix(ripple,rippleField.xy,.86);
        if(rutGlaze)ripple*=mix(1.26,.39,stateIce.z);
        sampleCoord.xy+=vUv.w*.00185*ripple;
      }
      vec4 base=texture2DProj(tDiffuse,sampleCoord);
      if(blackIce&&pressedIce){
        // Broaden the reflected footprint on the fine scuffed patches.
        vec2 uv=sampleCoord.xy/sampleCoord.w;
        vec2 k=vec2(.0016,.0031);
        vec3 soft=.25*(texture2D(tDiffuse,uv+k).rgb+texture2D(tDiffuse,uv-k).rgb+
          texture2D(tDiffuse,uv+vec2(k.x,-k.y)).rgb+texture2D(tDiffuse,uv-vec2(k.x,-k.y)).rgb);
        float scatter=floeRelief?.17+.72*rippleField.z:.58;
        if(rutGlaze)scatter=clamp(scatter+.35*stateIce.y-.24*stateIce.z,.08,.95);
        base.rgb=mix(base.rgb,soft,scatter);
        if(iceVeil){
          float clear=iceWindow(point,stateIce,rippleField);
          if(calmIce){
            float compression=pressure(point).x;
            float deep=1.-smoothstep(1.3,3.86,abs(point.x));
            vec3 clean=texture2D(tDiffuse,uv).rgb;
            vec3 cool=clean*vec3(.57,.87,.98);
            base.rgb=mix(base.rgb,cool,(.48+.37*deep)*clear*(1.-.42*compression));
          }
          vec2 smear=vec2(.0027+.0017*rippleField.x,.0116)*(1.34-clear);
          vec3 field=.5*(texture2D(tDiffuse,uv+smear).rgb+texture2D(tDiffuse,uv-smear).rgb);
          base.rgb=mix(vec3(.243,.352,.433),mix(field,base.rgb,.28+.71*clear),.51+.47*clear);
          if(brokenGlaze){
            float snow=packedCrust(point,stateIce,rippleField);
            base.rgb=mix(base.rgb,mix(soft,vec3(.45,.54,.62),.68),.87*snow);
            if(icePores){
              float dry=1.-bareIce(point,stateIce,rippleField);
              vec3 grit=mix(vec3(.49,.56,.63),vec3(.21,.25,.29),stateIce.x);
              base.rgb=mix(base.rgb,grit,dry*.76);
            }
          }
        }
      }`);
  if(!mirror.material.fragmentShader.includes("vec4 sampleCoord")||
     !mirror.material.vertexShader.includes("floe=position.xy"))throw Error("Incompatible reflector shader");
  mirror.rotation.x=-Math.PI/2;mirror.position.set(0,-.009,-315);world.add(mirror);
  const item=new T.Object3D();
  function scatter(geometry,color,items,group=field){
    const m=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color,flatShading:true}),items.length);
    items.forEach(([x,y,z,w,h,r],i)=>{
      item.position.set(x,y,z);item.scale.set(w,h,w);item.rotation.y=r;item.updateMatrix();
      m.setMatrixAt(i,item.matrix);
    });
    m.castShadow=m.receiveShadow=true;group.add(m);return m;
  }
  const green=[],caps=[],trunks=[],poles=[],red=[];
  for(let i=0;i<1760;i++){
    const d=rand()*798-18,s=i%2?1:-1;
    const x=center(d)+s*(8.5+rand()**1.55*46),z=-d,h=3+rand()*11;
    const y=Math.max(0,Math.abs(x-center(d))-14)*.22;
    trunks.push([x,y+h*.23,z,h*.026,h*.62,0]);
    for(let k=0;k<6;k++){
      const w=h*(.174-.024*k),b=y+h*(.31+.117*k),r=rand()*5;
      green.push([x,b,z,w,h*.32,r]);caps.push([x,b+.04*h,z,w*.98,h*.31,r]);
    }
  }
  for(let d=0;d<790;d+=16)for(const side of [-1,1]){
    const x=center(d)+side*5.05;
    poles.push([x,.54,-d,.085,1.08,0]);red.push([x,.96,-d,.092,.29,0]);
  }
  const trunk=scatter(new T.CylinderGeometry(.77,1,1,5),0x4d3832,trunks,world);
  function bough(){
    const g=new T.ConeGeometry(1,1,24,1,true),a=g.attributes.position;
    for(let i=0;i<a.count;i++){
      const w=i%2?.56+rand()*.22:1;
      if(a.getY(i)<0)a.setXYZ(i,a.getX(i)*w,-.5+(1-w)*.65+.14*rand(),a.getZ(i)*w);
    }
    g.computeVertexNormals();return g;
  }
  const leaves=scatter(bough(),0x124438,green,world),frost=scatter(bough(),0xdceaff,caps);
  // Keep the previous full stand for the Ultra control. Split other tiers by route station.
  const stands=new Map(),far=[],white=[];
  trunks.forEach((base,i)=>{
    const k=Math.floor(-base[2]/42);
    if(!stands.has(k))stands.set(k,{at:42*k+21,trees:[],mode:null});
    stands.get(k).trees.push(i);
    for(const [src,out] of [[green,far],[caps,white]]){
      const [x,y,z,w,h,r]=src[i*6];out.push([x,y+h*.92,z,w,h*2.82,r]);
    }
  });
  const cone=new T.ConeGeometry(1,1,7,1,true);
  const batches=[trunk,leaves,frost,scatter(cone,0x124438,far,world),scatter(cone,0xdceaff,white)]
    .map((mesh,i)=>{
      mesh.computeBoundingSphere(); // The full stand bounds enclose every subset.
      if(i>=3)mesh.castShadow=false;
      return {mesh,all:mesh.instanceMatrix.array.slice(),mode:i<3?"full":"simple",parts:i===1||i===2?6:1};
    });
  const plantedOffsets=planting(trunks,terrain[1].attributes.position,center);
  const firs=nursery(T,trunks,plantedOffsets,detail);world.add(firs.root);
  for(const b of batches){
    b.bound=b.all.slice();
    for(let i=0;i<trunks.length;i++)for(let j=0;j<b.parts;j++){
      const k=(i*b.parts+j)*16;
      b.bound[k+12]+=plantedOffsets[i][0];b.bound[k+13]+=plantedOffsets[i][1];
    }
    b.mesh.boundingSphere.radius+=35;
  }
  let lastTier=null,lastBound=null;
  function forest(d,tier,bound){
    let dirty=tier!==lastTier||lastBound!==bound;lastTier=tier;lastBound=bound;
    for(const a of stands.values()){
      const mode=detail(tier,Math.max(0,Math.abs(a.at-d)-21));
      if(a.mode!==mode){a.mode=mode;dirty=true}
    }
    if(!dirty)return;
    for(const batch of batches){
      const {mesh,mode,parts}=batch,all=bound?batch.bound:batch.all;
      const buffer=mesh.instanceMatrix;
      let offset=0;
      if(tier==="ultra"){
        if(mode==="full"){buffer.array.set(all);offset=all.length}
      }else for(const a of stands.values())if(a.mode===mode){
        for(const index of a.trees){
          const first=16*parts*index;
          buffer.array.set(all.subarray(first,first+16*parts),offset);
          offset+=16*parts;
        }
      }
      mesh.count=offset/16;mesh.visible=offset>0;
      if(offset){
        buffer.clearUpdateRanges();buffer.addUpdateRange(0,offset);buffer.needsUpdate=true;
      }
    }
  }
  scatter(new T.BoxGeometry(),0x252c36,poles,world);
  scatter(new T.BoxGeometry(),0xff3107,red,world);
  const peaks=[];
  for(let i=0;i<90;i++)peaks.push([(i%2?1:-1)*(114+rand()*176),26,-48-rand()*880,53+rand()*46,110+rand()*168,rand()*6]);
  for(let i=0;i<13;i++)peaks.push([(rand()-.5)*460,20,-810-rand()*120,95,100+rand()*180,rand()*6]);
  const hills=scatter(new T.ConeGeometry(1,1,7,7),0xaabfd4,peaks,world);
  const v=hills.geometry.attributes.position;
  for(let i=0;i<v.count;i++)v.setY(i,v.getY(i)+.09*rand());
  hills.geometry.computeVertexNormals();hills.castShadow=false;
  const ridges=winterRange(T,center,(x,d)=>bankHeight(terrain[1].attributes.position,85,x,d));
  // Reserve the original and planted trunk positions. Both settings are
  // available independently and a tree must not intersect the rock in either.
  const plantedTrunks=trunks.map(([x,y,z,r],i)=>[x+plantedOffsets[i][0],y+plantedOffsets[i][1],z,r]);
  const outcrops=snowCut(T,center,(x,d)=>bankHeight(terrain[1].attributes.position,85,x,d),
    ridges.stone,trunks.concat(plantedTrunks));
  const shelves=frostShelves(T,center,(x,d)=>bankHeight(terrain[1].attributes.position,85,x,d),
    ridges.stone,trunks.concat(plantedTrunks));
  world.add(ridges.root,outcrops.root,shelves.root);
  const flakes=new Float32Array(1800*3);
  const foam=new T.BufferGeometry();
  foam.setAttribute("position",new T.BufferAttribute(flakes,3));
  const spray=new T.Points(foam,new T.PointsMaterial({color:0xf6fbff,size:.058,transparent:true,opacity:.62,depthWrite:false}));
  spray.frustumCulled=false;car.root.add(spray);
  const offsets=Array.from({length:1800},()=>[rand(),rand(),rand()]);
  const grainSpray=sprayProfile(T,spray,offsets);
  const materials=new Set();
  world.traverse(o=>{if(o.material?.isMeshStandardMaterial)materials.add(o.material)});
  // Preserve the terrain shader when installing the cascaded shadow defines.
  for(const m of materials){
    const base=m.onBeforeCompile;
    csm.setupMaterial(m);
    const hook=m.onBeforeCompile;
    m.onBeforeCompile=function(shader,r){base.call(this,shader,r);hook.call(this,shader,r)};
    m.customProgramCacheKey=()=>m===snow?"road":m===firs.foliage?"winter-tree":"club";
  }
  const library=stoneSet(T,face),glacial=outcrop(T,ridges.stone,library.maps,{climate:"winter"});
  const weather=patina(T,car.root,["Rally enamel","Trim steel","Rally glazing","Rally chrome"]);
  const bg=new T.Color(0x9ec7ec);
  const shade=cloudBanks(T,world,null,{winter:true,direction});
  function draw(p,e,before,tier="ultra",quality={}){
    const planted=!before&&!!e.roots&&!!e.drifts,diverse=!before&&!!e.species;
    if(diverse){for(const b of batches)b.mesh.visible=false;lastTier=null}
    else forest(p.d,tier,planted);
    firs.update(p.d,tier,diverse,planted,p.t,e.boughs&&!before,e.fade&&!before,!!e.canopy&&!before,!!e.spindrift&&!before,!!e.range&&!!e.balance&&!before,!!e.tips&&!before,!!e.compact&&!before,!!e.skirts&&!before,quality.boughLimit,!!e.snowLoad&&!before,!!e.cutBanks&&!before,!!e.frostShelves&&!before,!!e.firGaps&&!before,!!e.boughTips&&!before,!!e.openFir&&!before,!!e.fineFir&&!before,!!e.needleFans&&!before);
    const v=before?{}:e;
    glacial.update(v.outcrops&&v.alpine&&v.drifts,true);
    ridges.update(v.talus,v.localStone,v.drainage,v.rearRange,v.snowCatchment,!!v.buriedStone);
    outcrops.update(p.d,v.cutBanks&&v.localStone&&v.drifts&&v.talus&&v.alpine,!!v.buriedStone);
    shelves.root.visible=!!(outcrops.root.visible&&v.frostShelves);
    shelves.weather(!!v.leeCaps);
    ridges.root.visible=!!(v.alpine&&v.drifts);hills.visible=!ridges.root.visible;
    flags.floeRelief.value=!!(v.floeRelief&&v.pressedIce&&v.blackIce&&v.treadBreak);
    flags.snowPixels.value=v.surfaceProfile?.detailPixels??1;
    flags.rutGlaze.value=!!(v.rutGlaze&&flags.floeRelief.value);
    flags.iceVeil.value=!!(flags.rutGlaze.value&&v.iceVeil);
    flags.treadBreak.value=!!v.treadBreak;
    flags.calmIce.value=!!(v.calmIce&&flags.iceVeil.value);
    flags.brokenGlaze.value=!!(v.brokenGlaze&&flags.calmIce.value);
    flags.icePores.value=!!(v.icePores&&flags.brokenGlaze.value);
    flags.contactWake.value=!!v.contactWake;
    if(v.contactWake)car.wheels.forEach((wheel,i)=>{
      flags.contactPoints.value[i].fromArray(wheelAt(p,wheel.position,center,slope));
    });
    flags.pressedIce.value=!!v.pressedIce;flags.blackIce.value=!!v.blackIce;flags.glaze.value=!!v.glaze;
    const load=cuts.update(p,v.ruts,v.glaze||v.throwSnow);
    weather.update(v.wear,v.glaze?(v.rutGlaze?Math.min(1,.86*load+.12):load):.85,v.lacquer,v.panels,false,v.throwSnow?cuts.sides:null,false,v.iceVeil,v.wearZones,v.runoffWear,v.finishWear);
    // The four wheels share one rubber material. Salt is sampled locally
    // on the body and never changes wheel transforms or traction.
    const tire=car.wheels[0].material;
    tire.roughness=v.runoffWear?.67+.19*load:.82;
    tire.color.setHex(v.runoffWear?0x202329:0x11141c);
    kit.root.visible=!!v.trim;
    const {x,d,t}=p;
    const here=center(d)+x;flags.lamps.value=!!v.beams;flags.origin.value.set(x,d);
    car.root.position.set(here,.015,-d);
    car.root.rotation.y=-Math.atan(slope(d))-.17*p.steer;
    camera.position.set(here-6.2*slope(d),3.02,6.7-d);
    camera.lookAt(center(d+10)+x*.7,.25,-d-10);
    field.visible=!!v.drifts;bed.geometry=terrain[+!!v.drifts];
    flags.spindrift.value=!!v.spindrift;flags.powder.value=!!v.powder;flags.loadFactor.value=compaction(p.slip,1);
    flags.detail.value=!!v.drifts;flags.rough.value=!!v.roughness;flags.shine.value=!!v.scatter;
    const ice=!!v.reflection&&d>120&&d<380;
    flags.glass.value=mirror.visible=ice;
    if(ice){
      const target=mirror.getRenderTarget(),scale=quality.reflectionScale??1;
      if(target.width!==Math.round(768*scale))target.setSize(Math.round(768*scale),Math.round(432*scale));
    }
    snow.normalScale.setScalar(v.tracks?1.12:0);
    const dome=v.sunlight?winterSun:sky;
    world.background=v.sky?dome:bg;world.environment=v.sky?dome:null;
    const linked=!!(v.linkedSun&&v.sunAir&&v.sunlight);
    const lightRatio=lightBalance(direction.y);
    bounce.intensity=linked?.96*lightRatio.shade:v.sunlight?.96:.86;
    bounce.color.setHex(linked?0xafcffe:0xd1e8ff);
    bounce.groundColor.setHex(linked?0x849ec3:0xa6c8e5);
    sun.color.setHex(linked?0xffce89:0xffdfad);
    sun.intensity=linked?2.2*lightRatio.rim:2.2;
    // Scatter warm light into the plume along the same solar vector.
    const backlight=Math.max(0,camera.getWorldDirection(new T.Vector3()).dot(direction));
    spray.material.color.setHex(linked?0xffe8c5:0xf6fbff);
    if(linked)spray.material.color.multiplyScalar(1+.25*backlight);
    world.fog.density=v.sunlight?.00435:.0052;
    if(v.sunlight)sun.position.copy(direction);else sun.position.set(40,29,-60);
    snowAir.update(v.sunlight&&v.beams&&v.spray,t,d);
    sun.visible=!v.shadows;
    for(const l of csm.lights){
      l.color.copy(sun.color);l.intensity=linked?3.1*lightRatio.rim:3.1;
      l.visible=!!v.shadows;l.shadow.radius=v.sunAir&&v.sunlight?5/3:1;
    }
    renderer.shadowMap.enabled=!!v.shadows;
    camera.updateMatrixWorld();if(v.shadows)csm.update();
    for(const light of car.lamps)light.visible=!!v.beams;
    const baseRate=sprayRate(p.speed,p.slip);
    const rate=v.throwSnow?Math.min(1,baseRate*(.47+1.97*load)):baseRate;
    flags.sunAir.value=!!(v.sunAir&&v.sunlight);
    grainSpray.update(v.throwSnow,v.contactWake,flags.sunAir.value?p.slip:null);
    spray.material.size=v.throwSnow?.085+.12*load:.058;
    spray.material.opacity=v.calmIce&&v.throwSnow?.43+.18*load+.12*Math.min(1,Math.abs(p.slip)):v.throwSnow?(v.rutGlaze?.47+.24*load:.74):.62;
    spray.visible=!!v.spray&&rate>0;
    if(spray.visible){
      foam.setDrawRange(0,Math.floor(rate*offsets.length));
      offsets.forEach(([a,b,c],i)=>{
        const age=(a+t*1.75)%1,wheel=car.wheels[i%4].position;
        if(v.throwSnow){
          const amount=cuts.sides[Number(wheel.x>0)];
          throwSnow(flakes,3*i,wheel,age,b,c,p.speed,p.slip,amount,.39*Math.sin(.81*t)-.74*p.steer,v.contactWake);
          return;
        }
        flakes[3*i]=wheel.x+Math.sign(wheel.x)*(age*b*1.91-.12);
        flakes[3*i+1]=.08+age*(1-age)*(1.9+5*c)*rate;
        flakes[3*i+2]=wheel.z+.25+age*p.speed*.26;
      });
      foam.attributes.position.needsUpdate=true;
    }
    shade.update(t,v.sheet&&v.sunlight&&v.sky,1,v.lightBalance);
    if(v.sheet&&v.sunlight&&v.sky)world.fog.density*=.948;
    post.render(world,camera,v,p.speed,quality.sceneScale);
  }
  return {world,scene:"rally",ready:library.ready,owned:[shelves,outcrops,grainSpray,shade,snowAir,winterSun,library,glacial,ridges,firs,kit,weather,cuts],...player,step:cuts.step,reset:cuts.reset,adaptive:true,title:"Juniper · Ice Run",help:"Drive with arrows · B to compare",layers:[["fastStart","Early overload response and Low scene scale"],["finishWear","Wet streaks between slush deposits"],["icePores","Reflective patches between crushed treads"],["buriedStone","Buried rock and wind-shaped snow edges"],["needleFans","Daylight between the outer needle sprays"],["steadyPass","Adaptive headroom and reflection resolution"],["linkedSun","Amber tips and blue snow shade"],["fineFir","Drooping tips and light through needles"],["runoffWear","Slush at the wheel arches"],["brokenGlaze","Snow islands across the polished track"],["snowCatchment","Windward rock and sheltered snow"],["routeFootprint","Projected detail and deposit budget"],["calmIce","Clear ice and displaced powder"],["openFir","Forked sprays and broken snow pockets"],["wearZones","Road salt and arch wear"],["rearRange","Overlapping ridges and recessed snowfields"],["sceneDetail","Surface scale by landscape and tier"],["sunAir","Sunlit spray, directional shadows and local haze"],["iceVeil","Scuffed wheel paths and rough ice shoulders"],["boughTips","Forked boughs and weighted branch tips"],["drainage","Eroded ridges and branching gullies"],["siteScale","Physical feature sizes and pixel thresholds"],["rutGlaze","Compacted grooves, loose rims and polished ice"],["leeCaps","Split winter rock and wind-loaded caps"],["firGaps","Snow pockets and shaded fir gaps"],["floeRelief","Fractured ice between the tracks"],["frostShelves","Wind-loaded branches and exposed shelves"],["treadBreak","Broken ruts and blue canopy shade"],["cutBanks","Exposed stone and winter crown gaps"],["contactWake","Wheel contact and separate powder plumes"],["pressedIce","Polished tracks and frost islands"],["snowLoad","Uneven branch loads and exposed needles"],["lightBalance","Cloud shade and surface highlights"],["skirts","Low snow-laden boughs"],["throwSnow","Wheel spray and rear pickup"],["blackIce","Frost, ruts and clear ice"],["compact","Visible detail budgets"],["sheet","Cloud transmission by position"],["glaze","Glaze and wheel deposits"],["tips","Broken boughs and lee snow"],["localStone","Wind-cut snow caps"],["range","Distance budgets"],["sunlight","Snow in headlight beams"],["spindrift","Winter surface and shutter"],["panels","Fitted panel wear"],["outcrops","Regional stone"],["canopy","Frosted sprays"],["powder","Granular snow"],["lacquer","Enamel and glazing"],["talus","Capped boulders"],["alpine","Snowy escarpments"],["fade","Tree transitions"],["boughs","Snow and wind"],["species","Conifer varieties"],["roots","Surface planting"],["ruts","Fresh ruts"],["wear","Surface wear"],["trim","Coachwork"],...winterLayers],draw,
    state:()=>({camera:camera.matrixWorld.toArray(),car:car.root.matrixWorld.toArray()}),
    hud:p=>Math.round(p.speed*3.6)+" km/h    ·    "+Math.round(p.d)+" m    ·    "+p.t.toFixed(1)+" s"};
}
