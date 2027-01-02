// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {cinema} from "../../skills/folkex-blender-studio/scripts/cinema.mjs";
import {subjectMotion} from "../../skills/folkex-blender-studio/scripts/subject-motion.mjs";
import {flightHistory,vortices} from "../../skills/folkex-blender-studio/scripts/vortices.mjs";
import {outcrop,strataSet} from "../../skills/folkex-blender-studio/scripts/lithology.mjs";
import {scans} from "./sediment.mjs";
import {face} from "./rock-face.mjs";
import {mist} from "../../skills/folkex-blender-studio/scripts/mist.mjs";
import {airlight} from "../../skills/folkex-blender-studio/scripts/airlight.mjs";
import {alpineLight,daylight,cloudBanks} from "../../skills/folkex-blender-studio/scripts/alpine-light.mjs";
import {patina} from "../../skills/folkex-blender-studio/scripts/patina.mjs";
import {trim,rigidBatches} from "../../skills/folkex-blender-studio/scripts/trim.mjs";
import {jetTrim} from "./trim-data.mjs";
import {shelfRoots,montaneStands,woodland,understory,copses} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";
import {bankContour,riverStations} from "../../skills/folkex-blender-studio/scripts/swell.mjs";
import {bankFragments,riverScarps,ridgeline,bedding,fractureBelts,highlands,mineralFinish,scree} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {wake,velocityPass} from "../../skills/folkex-blender-studio/scripts/speed.mjs";
import {outdoorLayers} from "../../skills/folkex-blender-studio/scripts/outdoor.mjs";
import {rearRange,snowCatchment,bendWall,splitCrown,rearSaddle,fallAprons,bankShoulder,blockReturns,splitSpur,plateScars,spurReturn,spurLedges} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {aircraft} from "./plane.mjs";
import {driver,random} from "./track.mjs";
import {Reflector} from "three/addons/objects/Reflector.js";
const bendWaves=[20,.011,32,.0052];
const bend=d=>bendWaves[0]*Math.sin(d*bendWaves[1])+bendWaves[2]*Math.sin(d*bendWaves[3]);
const rise=d=>21+8*Math.sin(d*.016);
const yaw=d=>-.22*Math.cos(d*.011)-.1664*Math.cos(d*.0052);
export function create(T,renderer){
  const world=new T.Scene(),camera=new T.PerspectiveCamera(52,16/9,.6,2900);
  const air=airlight(T,new T.Vector3(-.52,.58,-.7));
  const previous=camera.clone(),priorLead=new T.Object3D(),subject=subjectMotion(T,[7,3.2,8]);
  const player=driver(),jet=aircraft(),lead=aircraft(),tail=wake(T),rand=random(452);
  const batchable=part=>!part.userData.folkexSkip&&part.geometry.attributes.uv;
  const chaseParts=[jet,lead].map(craft=>rigidBatches(T,craft,batchable));
  const history=flightHistory(player);
  const vapor=vortices(T,(mesh,p,age)=>{
    const q=history.previous(p,age);
    flight(mesh,q.d*4.5+75,4*Math.sin(q.t),0);
  });
  world.add(vapor.points);
  tail.points.position.z=4.99;jet.add(tail.points);
  const kit=trim(T,jet,jetTrim);
  const weather=patina(T,jet,["Enamel white","Enamel signal","Aluminum rim","Metal charcoal","Trim steel","Glass"]);
  const sun=new T.DirectionalLight(0xffdeae,2.65);
  sun.position.set(-.52,.58,-.7);
  const layers=outdoorLayers(T,{cloudSteps:48,cover:.51,altitude:1250,Reflector,
    direction:sun.position.toArray(),water:{span:6800,resolution:512,segments:128,focus:[0,-640],chop:.52}});
  const fog=mist(layers.sky.material.uniforms.uVolume.value),fogView=new T.Matrix4();
  const finish=cinema();
  const pass=velocityPass(T,1280,720,{protectedMetres:34,maxPixels:26,filters:[air,fog,finish],subject,grade:finish.grade});
  const lake=new T.Mesh(new T.PlaneGeometry(6800,6800),new T.MeshBasicMaterial({color:0x338697}));
  lake.rotation.x=-Math.PI/2;
  const valley=highlands(T,bend),legacy=new T.Group();world.add(valley.root,legacy);
  const forest=new T.Group(),points=[],strata={value:false};
  const stone=new T.MeshStandardMaterial({flatShading:true,side:T.DoubleSide,vertexColors:true});
  stone.onBeforeCompile=s=>{
    s.uniforms.strata=strata;
    s.vertexShader="varying vec3 cliff;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncliff=position;");
    s.fragmentShader=`varying vec3 cliff;uniform bool strata;
      float roughRock(vec2 p){
        vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
        vec4 r=fract(sin(dot(a,vec2(56.3,13.9))+vec4(0.,56.3,13.9,70.2))*6355.);
        return mix(mix(r.x,r.y,b.x),mix(r.z,r.w,b.x),b.y);
      }
    `+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(strata){
        vec2 patchUV=vec2(cliff.z,cliff.y+abs(cliff.x)*.31+sin(cliff.z*.06)*4.);
        float moss=roughRock(patchUV*.16);
        float veins=roughRock(patchUV*vec2(.48,1.9)+moss*2.);
        float grit=roughRock(patchUV*6.8);
        vec3 granite=vec3(.21,.16,.134)*(.38+veins+grit*.51);
        diffuseColor.rgb=mix(diffuseColor.rgb*(.54+grit*.76),granite,
            smoothstep(.26,.71,moss+.1*veins)*(1.-smoothstep(94.,160.,cliff.y)));
      }
    `);
  };
  const library=strataSet(T,face,scans);
  valley.root.children[0].material.onBeforeCompile=stone.onBeforeCompile;
  function banks(profile,skyline=null){
    const walls=highlands(T,bend,{scarps:true,profile,skyline}),group=new T.Group();
    walls.root.children[0].material.onBeforeCompile=stone.onBeforeCompile;
    group.add(walls.root);world.add(group);
    const ground=understory(T,walls.root.children.slice(0,2));group.add(ground.root);
    const thickets=understory(T,walls.root.children.slice(0,2),859,"river");group.add(thickets.root);
    const ledges=fractureBelts(T,walls,bend);group.add(ledges.root);
    const rockBeds=bedding(walls,bend,!!skyline);
    if(profile)rockBeds.update(true);
    const herbs=profile?understory(T,walls.root.children.slice(0,2),859,"river",true):null;
    const woods=profile?copses(T,walls.root.children.slice(0,2),{centre:bend}):null;
    if(skyline)rockBeds.update(true,true);
    const upland=skyline?montaneStands(T,walls.root.children.slice(0,2),bend):null;
    if(skyline)rockBeds.update(true,true,true);
    const ages=skyline?montaneStands(T,walls.root.children.slice(0,2),bend,582,true):null;
    const margin=skyline?understory(T,walls.root.children.slice(0,2),859,"river",true,true):null;
    const belts=skyline?montaneStands(T,walls.root.children.slice(0,2),bend,582,true,true,true,true):null;
    if(belts)group.add(belts.root);
    const patches=skyline?montaneStands(T,walls.root.children.slice(0,2),bend,582,true,true,true):null;
    const linked=skyline?montaneStands(T,walls.root.children.slice(0,2),bend,582,true,true):null;
    const floor=skyline?understory(T,walls.root.children.slice(0,2),859,"river",true,true,bend):null;
    if(upland)group.add(upland.root,ages.root,margin.root,linked.root,patches.root,floor.root);
    if(profile){group.add(herbs.root,woods.root);rockBeds.update(false)}
    const stones=scree(T,walls,519,profile?bend:null,!!skyline);group.add(stones.root);
    const rockFinish=mineralFinish(T,walls.root.children[0].material);
    const granite=outcrop(T,walls.root.children[0].material,library.maps,{bendWaves});
    const fallen=outcrop(T,stones.material,library.maps,{bank:true,bendWaves});
    const grove=woodland(T,walls.points,{sideLimit:skyline?174:Infinity});group.add(grove.root);
    return {group,walls,woods,upland,ages,margin,linked,patches,belts,floor,ground,herbs,thickets,ledges,rockBeds,stones,rockFinish,granite,fallen,grove,
      actors:[walls.root,stones.root,ground.root,ledges.root],
      owned:[...(upland?[upland,ages,margin,linked,patches,belts,floor]:[]),...(herbs?[herbs,woods]:[]),fallen,granite,ledges,ground,thickets,stones,rockFinish,rockBeds,grove,walls]};
  }
  const original=banks(false),sides=banks(true),cut=banks(true,ridgeline());
  const distant=rearRange(T,bend,"valley");
  const farFaces=distant.root.children.map(mesh=>{
    const original=mesh.geometry,cut=snowCatchment(T,original,bend,2.4);
    return {mesh,original,cut};
  });
  cut.owned.push({dispose(){for(const {mesh,cut,original} of farFaces)(cut===mesh.geometry?original:cut).dispose()}});
  cut.group.add(distant.root);cut.owned.push(distant);
  const shore=riverScarps(T,bend,cut.walls.root.children[0].material);
  cut.group.add(shore.root);cut.actors.push(shore.root);cut.owned.push(shore);
  const joints=riverScarps(T,bend,cut.walls.root.children[0].material,undefined,true);
  const chips=bankFragments(T,joints,bend,cut.stones.material);
  const formed=riverScarps(T,bend,cut.walls.root.children[0].material,undefined,true,true);
  const debris=bankFragments(T,formed,bend,cut.stones.material);
  const split=riverScarps(T,bend,cut.walls.root.children[0].material,undefined,true,true,true);
  cut.rockBeds.update(true,true,true);
  const shoulder=bankShoulder(T,split,cut.walls,bend);
  const falls=fallAprons(T,cut.walls.root.children[1],bend,cut.stones.material);
  cut.group.add(falls.root);cut.actors.push(falls.root);cut.owned.push(falls);
  // Build each stand before drawing to keep layer changes off the frame path.
  const banksByCut=new Map();
  let replanted=null;
  function riverBank(id){
    if(!banksByCut.has(id)){
      cut.rockBeds.update(true,true,true);
      const shape=fallAprons(T,cut.walls.root.children[1],bend,cut.stones.material,
        (site,u,r,h)=>site===1407?bendWall(u,r,h):site===1240?bendWall(u,r,h,27):null,
        id&2?[1240,1407,2044]:[1240,1407],
        (site,...position)=>site===1407&&(id&1)?splitCrown(...position)
          :site===2044&&(id&2)?rearSaddle(...position):null);
      const plants=montaneStands(T,cut.walls.root.children.slice(0,2),bend,582,true,true,true,true,shape);
      cut.group.add(shape.root,plants.root);cut.actors.push(shape.root);cut.owned.push(shape,plants);
      banksByCut.set(id,{shape,plants});
    }
    for(const {shape,plants} of banksByCut.values())shape.root.visible=plants.root.visible=false;
    const selected=banksByCut.get(id);
    replanted=selected.plants;
    return selected.shape;
  }
  for(let id=0;id<4;id++)riverBank(id);
  const sheltered=montaneStands(T,cut.walls.root.children.slice(0,2),bend,582,true,true,true,true,
    banksByCut.get(3).shape,true);
  cut.group.add(sheltered.root);cut.owned.push(sheltered);
  cut.rockBeds.update(false);
  cut.owned.push(shoulder);
  function ledgeStand(geometry){
    const points=shelfRoots(T,{...split,root:{geometry}},bend);
    const group=woodland(T,points.map(r=>r.point),{breadth:1.18,
      palette(color,x,y,d){color.multiplyScalar(.73+.23*(.5+.5*Math.sin(.163*d+.062*x)))}});
    cut.group.add(group.root);cut.actors.push(group.root);cut.owned.push(group);
    return {group,points};
  }
  const joinedBlocks=blockReturns(T,split,bend,shoulder.geometry);
  const saddle=splitSpur(split,bend,joinedBlocks,1103,-1);
  const plates=plateScars(T,split,bend,saddle,[691,754,1103,1992,2336]);
  const returnWall=plateScars(T,split,bend,saddle,[691,754,1103,1992,2336],
    (at,...point)=>at===1103?spurReturn(...point):null);
  const ledged=plateScars(T,split,bend,saddle,[691,754,1103,1992,2336],
    (at,...point)=>at===1103?spurLedges(...point):null);
  cut.owned.push(plates,returnWall,ledged);
  const freeBlocks=blockReturns(T,split,bend,split.root.geometry);
  cut.owned.push({dispose(){saddle.dispose();joinedBlocks.dispose();freeBlocks.dispose()}});
  const ledgeSets=[split.root.geometry,shoulder.geometry,freeBlocks,joinedBlocks,saddle,plates.geometry,returnWall.geometry,ledged.geometry].map(ledgeStand);
  let shelf=ledgeSets[0].points;
  const splitFoot=bankFragments(T,split,bend,cut.stones.material);
  const sortedFoot=[0,1,2].map(i=>bankFragments(T,split,bend,cut.stones.material,i));
  const drainageFoot=[0,1,2].map(i=>bankFragments(T,split,bend,cut.stones.material,i,true));
  const slabFoot=[0,1,2].map(i=>bankFragments(T,split,bend,cut.stones.material,i,true,true));
  for(const part of [...slabFoot,joints,chips,formed,debris,split,splitFoot,...sortedFoot,...drainageFoot]){
    cut.group.add(part.root);cut.actors.push(part.root);cut.owned.push(part);
  }
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(1,1,75,468),v=g.attributes.position;
    const colors=[],rock=new T.Color();
    for(let i=0;i<v.count;i++){
      const d=-200+Math.floor(i/76)*10,k=(i%76)/75;
      const x=bend(d)+side*(28+7*Math.sin(.022*d)+850*k**1.34);
      const ridge=.72+.22*Math.sin(.017*d+side*4+k*8)+.15*Math.sin(.033*d+k*17)+.18*rand();
      const y=-7+ridge*(Math.pow(k,.78)*514+18*Math.sin(19*k));
      v.setXYZ(i,x,y,-d);
      rock.set(y>168+rand()*70?0xe3edff:y>67+rand()*24?0x71645e:0x476651).multiplyScalar(.77+.4*rand());
      colors.push(...rock.toArray());
      if(y>0&&y<100&&rand()<.65)points.push([x,y,d,3+9*rand()]);
    }
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
    legacy.add(new T.Mesh(g,stone));
  }
  const trees=new T.InstancedMesh(new T.LatheGeometry([[1,-.5],[.49,-.18],[.78,-.22],[.32,.11],[.52,.06],[0,.5]].map(x=>new T.Vector2(...x)),7),new T.MeshStandardMaterial({color:0x184843,flatShading:true,side:T.DoubleSide}),points.length);
  const temp=new T.Object3D();
  points.forEach(([x,y,d,h],i)=>{
    temp.position.set(x,y+h*.31,-d);temp.scale.set(h*.19,h,h*.19);temp.updateMatrix();
    trees.setMatrixAt(i,temp.matrix);
  });
  forest.add(trees);
  const pines=new T.InstancedMesh(trees.geometry,trees.material,valley.points.length);
  valley.points.forEach(([x,y,d,h],i)=>{
    temp.position.set(x,y+h*.38,-d);temp.scale.set(h*.17,h,h*.17);temp.updateMatrix();
    pines.setMatrixAt(i,temp.matrix);
  });
  const pine=woodland(T,valley.points);forest.add(pines,pine.root);
  world.background=new T.Color(0x8bc1e2);world.fog=new T.FogExp2(0xffe7d1,.00235);
  const fill=new T.HemisphereLight(0xddeeff,0xa4b2bb,1.55);
  world.add(layers.sky,layers.lake,lake,forest,jet,lead,sun,fill);
  const light=alpineLight(T,renderer,world,sun,fill,[jet,lead,valley.root,...original.actors,...sides.actors,...cut.actors]);
  function aim(cam,d,offset){
    cam.position.set(bend(d-23)+offset,rise(d)+6.9,-d+23);
    cam.lookAt(bend(d+16)+offset*.8,rise(d)+.2,-d-16);
    cam.rotateZ(.075*Math.sin(d*.011));
  }
  function flight(model,d,x,roll){
    model.position.set(bend(d)+x,rise(d),-d);
    model.rotation.set(.1*Math.cos(d*.016),yaw(d),.52*Math.sin(d*.011)+roll,"YXZ");
  }
  let lightReview=0,footTable=null,footKey="";
  const shade=cloudBanks(T,world,layers.sky,{water:layers.lake.material});
  function draw(p,flags,before,tier="high",quality={}){
    const e=before?{}:flags,d=p.d*4.5,offset=p.x*1.9;
    const litSheet=!!(e.sheet&&e.sunlight&&e.light);
    // High leaves the first bank intact and spends fewer triangles beyond the approach.
    if(litSheet&&e.range&&e.balance&&tier==="high"&&quality.rockBands){
      quality={...quality,trees:Math.min(.76,quality.trees),stoneReach:Math.min(162,quality.stoneReach),
        rockBands:[Math.min(620,quality.rockBands[0]),Math.min(283,quality.rockBands[1])]};
    }
    const clear=!!e.definition;
    for(const parts of chaseParts)parts.update(clear);
    aim(camera,d,offset);
    // Include steering, acceleration and roll from the same short exposure.
    const q=history.previous(p,1/30);
    if(e.rigid)aim(previous,q.d*4.5,q.x*1.9);
    else aim(previous,Math.max(0,d-4.5*p.speed/35),offset);
    flight(priorLead,q.d*4.5+75,4*Math.sin(q.t),0);
    flight(jet,d,offset,-.19*p.steer);flight(lead,d+75,4*Math.sin(p.t),0);
    subject.update(lead,priorLead,previous,!!e.rigid);
    weather.update(e.wear,0,e.lacquer,e.panels,e.optics,null,e.heatFinish,false,e.wearZones,e.runoffWear,e.finishWear);kit.root.visible=!!e.trim;
    jet.userData.exhaust(p.t,false,e.heatFinish,e.wearZones);lead.userData.exhaust(p.t,true,e.heatFinish,e.wearZones);
    vapor.update(p,!!e.vapor,quality.wing);
    tail.update(p.t,e.particles?4.5*p.speed:0);
    const cliff=!!(e.ridges&&e.scarps);
    const bank=e.profile?(e.crests?cut:sides):original;
    sides.group.visible=cliff&&bank===sides;
    cut.group.visible=cliff&&bank===cut;
    original.group.visible=cliff&&bank===original;
    const {walls,ground,thickets,ledges,rockBeds,stones,rockFinish,granite,fallen,grove}=bank;
    walls.root.visible=cliff;
    valley.root.visible=pines.visible=!!e.ridges&&!cliff;legacy.visible=trees.visible=!e.ridges;
    pine.update(p.t,d,!!(e.wood&&e.ridges&&e.forest&&!cliff),quality.trees);
    grove.sprays(e.sprayDepth&&e.needles,e.ridgeCrowns&&e.needles,e.frayedTips,e.surfaceProfile?.plantCover,e.boughTips);
    grove.update(e.wood?p.t:0,d,cliff&&!!e.forest,quality.trees,e.needles,e.habitat,e.families,e.windDetail,e.compact,quality.shadowEnd,quality.crownReach);
    const montane=!!(e.treeline&&bank.upland&&e.faults);
    const linked=!!(montane&&e.shelter&&e.succession&&e.ribs);
    const rooted=!!(bank===cut&&e.apronRoots&&e.bendWall&&e.fallAprons&&e.ribs&&e.faults&&
      e.riverScarps&&e.bankJoints&&e.bankForms&&e.cleavage);
    const carved=riverBank((e.splitCrown?1:0)|(e.rearSaddle?2:0));
    sheltered.root.visible=false;
    if(e.gullyShelter&&e.splitCrown&&e.rearSaddle)replanted=sheltered;
    const stand=linked?(e.forestPatches?(e.forestBelt?(rooted?replanted:bank.belts):bank.patches):bank.linked):e.succession&&e.ribs?bank.ages:bank.upland;
    if(bank.upland){bank.upland.root.visible=false;bank.ages.root.visible=false;bank.linked.root.visible=false;bank.patches.root.visible=false;bank.belts.root.visible=false}
    stand?.sprays(e.sprayDepth&&e.needles,e.ridgeCrowns&&e.needles,e.frayedTips,e.surfaceProfile?.plantCover,e.boughTips);
    bank.woods?.sprays(e.sprayDepth&&e.needles,e.ridgeCrowns&&e.needles,e.frayedTips,e.surfaceProfile?.plantCover,e.boughTips);
    stand?.update(e.wood?p.t:0,d,!!(montane&&cliff&&e.forest&&e.groves&&e.benches),
      quality.trees*.85,!!e.needles,!!e.habitat,!!e.families,!!e.windDetail,e.compact,quality.shadowEnd,quality.crownReach);
    bank.woods?.update(e.wood?p.t:0,d,!!(!montane&&cliff&&e.forest&&e.groves&&e.benches),
      quality.trees*.85,!!e.needles,!!e.habitat,!!e.families,!!e.windDetail,e.compact,quality.shadowEnd,quality.crownReach);
    if(pine.root.visible)pines.visible=false;
    if(e.ridges)(cliff?walls:valley).update(d,tier,e.bands);
    rockBeds.update(e.benches&&cliff,e.faults,e.ribs,e.alpineFlow,e.drainage);
    shore.root.visible=!!(bank===cut&&cliff&&e.benches&&e.riverScarps);
    joints.root.visible=shore.root.visible&&!!e.bankJoints;
    shore.root.visible=shore.root.visible&&!e.bankJoints;
    formed.root.visible=joints.root.visible&&!!e.bankForms;
    joints.root.visible=joints.root.visible&&!e.bankForms;
    split.root.visible=formed.root.visible&&!!e.cleavage;
    split.history(d,quality.crownReach===undefined?Infinity:215);
    for(const {mesh,cut,original} of farFaces)mesh.geometry=e.snowCatchment?cut:original;
    distant.root.visible=!!(e.rearRange&&cliff);
    const apron=e.bendWall?carved:falls;
    (e.bendWall?falls:carved).root.visible=false;
    apron.compact(e.routeFootprint&&tier!=="ultra");
    apron.root.visible=!!(split.root.visible&&e.fallAprons&&e.ribs&&e.faults);
    const joined=!!(split.root.visible&&e.joinFin&&e.ribs&&e.faults);
    shoulder.update(joined);
    const broken=!!(split.root.visible&&e.blockBreak);
    const cleft=joined&&broken&&e.splitSpur;
    const battered=cleft&&e.plateScars;
    const skin=e.spurReturn?(e.spurLedges?ledged:returnWall):plates;
    if(broken){
      const {start,count}=split.root.geometry.drawRange;
      split.root.geometry=battered?skin.geometry:cleft?saddle:joined?joinedBlocks:freeBlocks;
      if(battered)skin.range(start);
      else split.root.geometry.setDrawRange(start,count);
    }
    const ledgeIndex=battered?(skin===ledged?7:skin===returnWall?6:5):cleft?4:Number(joined)+2*Number(broken);
    for(const [i,set] of ledgeSets.entries())if(i!==ledgeIndex)set.group.root.visible=false;
    const cliffStand=ledgeSets[ledgeIndex].group;
    shelf=ledgeSets[ledgeIndex].points;
    formed.root.visible=formed.root.visible&&!e.cleavage;
    cliffStand.sprays(e.sprayDepth&&e.needles,e.ridgeCrowns&&e.needles,e.frayedTips,e.surfaceProfile?.plantCover,e.boughTips);
    cliffStand.update(e.wood?p.t:0,d,!!(split.root.visible&&e.ledgeGrowth&&e.forest),
      quality.trees*.76,!!e.needles,!!e.habitat,!!e.families,!!e.windDetail,e.compact,quality.shadowEnd,quality.crownReach);
    splitFoot.root.visible=split.root.visible&&!!(e.scree&&e.talus);
    const activeFoot=e.seepFoot?(battered?slabFoot:drainageFoot):sortedFoot;
    for(const family of [sortedFoot,slabFoot,drainageFoot]){
      if(family!==activeFoot)for(const group of family)group.root.visible=false;
    }
    for(const group of activeFoot){
      group.root.visible=splitFoot.root.visible&&!!e.sortedFoot;
      if(group.root.visible)group.update(d,e.bankBudget&&e.range&&e.compact&&e.balance&&tier!=="ultra"?quality.stoneReach:0);
    }
    splitFoot.root.visible=splitFoot.root.visible&&!e.sortedFoot;
    if(splitFoot.root.visible)splitFoot.update(d,e.bankBudget&&e.range&&e.compact&&e.balance&&tier!=="ultra"?quality.stoneReach:0);
    debris.root.visible=formed.root.visible&&!!(e.scree&&e.talus);
    if(debris.root.visible)debris.update(d,e.bankBudget&&e.range&&e.compact&&e.balance&&tier!=="ultra"?quality.stoneReach:0);
    chips.root.visible=joints.root.visible&&!!(e.scree&&e.talus);
    if(chips.root.visible)chips.update(d,e.bankBudget&&e.range&&e.compact&&e.balance&&tier!=="ultra"?quality.stoneReach:0);
    ledges.update(d,e.fins&&cliff,quality.trees);
    stones.update(d,e.scree&&cliff,e.deposits,e.talus,quality.stoneReach,e.debris,quality.rockBands,e.footprints&&e.benches,e.fans);
    const fringe=!!(bank.margin&&e.forestEdge&&e.cover&&e.forms&&e.benches&&e.colonies);
    const surface=quality.filterRelief?{...e,filterRelief:true}:e;
    fallen.update(e.slabs&&e.scan&&e.scree&&cliff,e.stratum,e.debris&&e.deposits,e.facies,e.footprints&&e.benches,e.substrate,surface);
    granite.update(e.scan&&cliff,e.stratum,e.debris&&e.deposits,e.facies,e.footprints&&e.benches,e.substrate,{...surface,forestEdge:fringe,groveSoil:linked});
    rockFinish.update(e.minerals,e.deposits);
    strata.value=!!e.rock;layers.update(p.t);layers.sky.visible=!!e.clouds;forest.visible=!!e.forest;
    lake.visible=!e.river;layers.lake.visible=!!e.river;
    if(layers.lake.visible){
      const size=Math.round(512*(quality.reflectionScale??1));
      const target=layers.lake.getRenderTarget();
      if(target.width!==size)target.setSize(size,size);
    }
    const seaState=layers.lake.material.uniforms;
    seaState.uFootSilt.value=!!(e.footSilt&&e.river&&e.waveFetch&&apron.root.visible&&battered);
    seaState.uBankCurrent.value=!!e.bankCurrent;
    seaState.uCrossSwell.value=!!e.crossSwell;
    seaState.uRiverChop.value=!!(e.river&&e.waveFetch);
    if(seaState.uRiverChop.value)seaState.uRiverStart.value=riverStations(bend,d,seaState.uRiverCenters.value);
    if(seaState.uFootSilt.value){
      const key=[split.root.geometry.id,apron.root.id,e.alpineFlow,e.drainage].join("/");
      if(footKey!==key){
        footTable=bankContour([...walls.root.children.slice(0,2),split.root,
          ...apron.root.children.filter(mesh=>!mesh.isInstancedMesh)],bend);
        footKey=key;
      }
      footTable.window(seaState.uRiverStart.value,seaState.uToeWidths.value);
    }
    const separated=!!e.depthSun;
    const moisture=(quality.strength??1)*(e.sunlight?.73:1)*(separated?.108:clear?.24:1);
    fog.update(p.t,e.mist,quality.fog||tier,moisture);

    world.fog.density=e.air?(separated?.00028:clear?.00036:.00055):.00235;
    pass.exposure(clear?10:26);
    finish.update(e.film,0,quality.bloom);
    light.update(jet.position,!!e.light,separated);
    if(clear&&e.light){
      fill.intensity=.49;sun.intensity=4.03;world.environmentIntensity=.54;
    }
    if(separated&&e.light){
      fill.intensity=.54;sun.intensity=4.26;world.environmentIntensity=.42;
    }
    const keyLight=e.sunlight&&e.light?daylight(sun,fill,world,layers.sky,jet.position,e.linkedSun):1;
    shade.update(p.t,litSheet,keyLight,e.lightBalance);
    const haze=litSheet?.374+.19*(1.-keyLight):e.sunlight?.54:clear?.69:1;
    air.update(e.air,haze,separated);
    if(litSheet&&e.air)world.fog.density*=.91;
    if(lightReview===3){
      world.fog.density=0;fog.update(p.t,false,quality.fog||tier,0);air.update(false,0,separated);
    }
    ground.update(d,cliff&&e.cover&&!e.colonies,quality.trees);
    // The new habitat groups are outside the legacy light actor list.
    thickets.shadow(!!(e.range&&e.light));
    const forms=e.forms&&bank.herbs&&e.benches;
    thickets.update(d,cliff&&e.cover&&e.colonies&&!forms,quality.trees);
    if(bank.herbs){
      bank.herbs.shadow(!!(e.range&&e.light));
      bank.herbs.update(d,!fringe&&forms&&cliff&&e.cover&&e.colonies,quality.trees);
      if(bank.margin){
        const border=linked?bank.floor:bank.margin;
        (linked?bank.margin:bank.floor).root.visible=false;
        border.shadow(!!(e.range&&e.light));
        border.update(d,fringe&&cliff,quality.trees,e.shelfLife);
      }
    }
    if(lightReview!==3&&e.sunAir&&e.mist&&e.air&&e.sunlight){
      camera.updateMatrixWorld();
      fog.update(p.t,true,quality.fog||tier,moisture,
        fogView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    }
    pass.draw(renderer,world,camera,e.motion?previous:null,quality.sceneScale);
  }
  return {world,scene:"chase",lightView:i=>{lightReview=i;shade.inspect(i)},lightStudy:t=>{
      const d=player.pose(t).d*4.5;
      return [d+95,d+320].map(at=>shade.probe({x:bend(at)+52,y:17,z:-at},t));
    },crownStudy:()=>woodland(T,[[0,5,180,10,1]]),shelfStudy:()=>shelf,groveStudy:()=>[replanted.root.visible?replanted:cut.belts.root.visible?cut.belts:cut.patches.root.visible?cut.patches:cut.linked.root.visible?cut.linked:cut.ages.root.visible?cut.ages:cut.upland.root.visible?cut.upland:cut.woods,cut.walls.root.children.slice(0,2),camera],stoneView:i=>{cut.granite.inspect(i);cut.fallen.inspect(i)},support:cut.stones.support,get roots(){return (cut.margin.root.visible?cut.margin:cut.herbs).audit},census:()=>(cut.margin.root.visible?cut.margin:cut.herbs).census(camera),ready:library.ready,owned:[shade,...original.owned,...sides.owned,...cut.owned,library,...chaseParts,layers,valley,pine,kit,weather,tail,vapor,light,pass],...player,step:history.step,reset:history.reset,verb:"Fly",title:"Kestrel · Mountain pursuit",help:"Arrows to bank and change speed · B to compare",
    layers:[["fastStart","Early overload response and Low scene scale"],["finishWear","Burnished panel edges and exhaust bands"],["gullyShelter","Mature pockets and low gully margins"],["footSilt","Water contact on the measured bank"],["jointGrain","Dislocated seams across exposed stone"],["rearSaddle","Setback between the far rock shoulders"],["splitCrown","Cleft between upper rock faces"],["steadyPass","Adaptive headroom and reflection resolution"],["linkedSun","Warm bank light and cool ambient shade"],["bankCurrent","Sheltered water and local eddies"],["apronRoots","Grounded sapling groups on talus"],["runoffWear","Panel scuffs and exhaust soot"],["mineralStrike","Mineral fronts and water-darkened fractures"],["snowCatchment","Branching high snow channels"],["spurLedges","Offset back face and two cross joints"],["bendWall","Oblique recess and broken river bench"],["routeFootprint","Projected detail and deposit budget"],["crossSwell","Crossing swell and bank eddies"],["forestBelt","Forest stands on sheltered shelves"],["wearZones","Heat rings and uneven panel wear"],["splashBand","Capillary wetting and trapped sediment"],["faultFaces","Dipping beds and cross-cutting joints"],["rearRange","Overlapping ridges and recessed snowfields"],["fallAprons","Gullies and attached fall deposits"],["spurReturn","Deep joint and rear buttress"],["sceneDetail","Surface scale by landscape and tier"],["sunAir","Sunlit spray, directional shadows and local haze"],["waveFetch","Wind trains and sheltered reflection edges"],["shelfLife","Lichen and leaf litter below anchored shrubs"],["boughTips","Forked boughs and weighted branch tips"],["forestPatches","Forest clearings and sheltered gullies"],["heatFinish","Heat-tinted collars and filtered paint"],["rind","Fracture patina and damp rock"],["drainage","Eroded ridges and branching gullies"],["plateScars","Dipping plates and fractured rock edges"],["splitSpur","Split crest and recessed saddle"],["siteScale","Physical feature sizes and pixel thresholds"],["alpineFlow","Upper gullies and windward rock"],["shelter","Sheltered stands and forest floor"],["frayedTips","Tapered sprays and open distance crowns"],["seepFoot","Runoff paths and seated wedges"],["driftBeds","Variable bedding and fault offsets"],["blockBreak","Oblique joints and broken returns"],["joinFin","Lower spur and river shoulder"],["crownBudget","Near branches and rear scarp limits"],["ledgeGrowth","Rooted cliff groves"],["ridgeCrowns","Exposed and sheltered branches"],["sortedFoot","Gravel, plates and wedges"],["dipGrain","Stone grain along dipping beds"],["cleavage","Cross-cutting joints"],["bankForms","Fins, shelves and fans"],["bankBudget","Fade distant river fragments"],["forestEdge","Sheltered ground cover and litter"],["sprayDepth","Broken tips and crown light"],["riverFinish","River stone, silt and seepage"],["bankJoints","Oblique splits and fallen slabs"],["riverScarps","Undercut river walls"],["succession","Mixed-age stands and clearings"],["chutes","Snow gullies and wet toes"],["fabric","Stone scale and aligned relief"],["fans","Rockfall fans and isolated stacks"],["ribs","Slanted cliff ribs and recesses"],["lightBalance","Cloud shade and surface highlights"],["treeline","Wooded gullies and open chutes"],["runoff","Water paths"],["iron","Mineral stains"],["polish","Damp surface response"],["growth","Lichen at wet margins"],["substrate","Rocky ground and fine gravel"],["faults","Cross joints and ledge breaks"],["crests","Overlapping ridgelines"],["compact","Visible detail budgets"],["sheet","Cloud transmission by position"],["groves","Sheltered groves"],["forms","Grass, shrubs and moss"],["optics","Engine collars and highlights"],["footprints","Bank exposure and footing"],["facies","Fracture, patina and silt"],["profile","Spurs and side valleys"],["range","Distance budgets"],["sunlight","Sky transfer"],["windDetail","Crown size transitions"],["colonies","Shore plant communities"],["families","Mixed crown ages"],["panels","Fitted panel wear"],["debris","Sorted shore debris"],["benches","Carved cliff beds"],["slabs","Stone across banks"],["depthSun","Valley sun and depth"],["habitat","Valley ecology"],["needles","Blender branches"],["lacquer","Enamel and glazing"],["talus","Broken boulders"],["stratum","Stone scale blend"],["fins","Fractured ridges"],["scan","Scanned stone"],["definition","Valley definition"],["cover","Grass and shrubs"],["deposits","Wet rock and snow"],["scree","Bank boulders"],["minerals","Mineral relief"],["scarps","Jointed cliffs"],["bands","Terrain distance"],["film","Filmic light"],["rigid","Subject motion"],["vapor","Wing vapour"],["mist","Valley mist"],["air","Air scattering"],["light","Valley light"],["wear","Surface wear"],["trim","Engine trim"],["wood","Wind in branches"],["ridges","Alpine ridges"],["motion","Velocity blur"],["particles","GPU exhaust"],["rock","Rock strata"],["forest","Valley pines"],["clouds","Cloud volume"],["river","River reflections"]],
    draw,state:()=>({camera:camera.matrixWorld.toArray(),jet:jet.matrixWorld.toArray(),lead:lead.matrixWorld.toArray()}),
    hud:p=>Math.round(p.speed*4.5*3.6)+" km/h    ·    "+Math.round(jet.position.y)+" m    ·    "+p.t.toFixed(1)+" s"};
}
