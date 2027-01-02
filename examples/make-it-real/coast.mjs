// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {shorelineCanopy,understory,copses} from "../../skills/folkex-blender-studio/scripts/woodland.mjs";
import {scans} from "./sediment.mjs";
import {face} from "./rock-face.mjs";
import {strataSet,inlet} from "../../skills/folkex-blender-studio/scripts/lithology.mjs";
import {waterfront} from "../../skills/folkex-blender-studio/scripts/waterfront.mjs";
import {patina} from "../../skills/folkex-blender-studio/scripts/patina.mjs";
import {alpineLight,daylight,cloudBanks} from "../../skills/folkex-blender-studio/scripts/alpine-light.mjs";
import {trim,rigidBatches} from "../../skills/folkex-blender-studio/scripts/trim.mjs";
import {jetTrim} from "./trim-data.mjs";
import {rearRange} from "../../skills/folkex-blender-studio/scripts/highlands.mjs";
import {harbour,channelWater,plotProfile,skyline,portCrests} from "../../skills/folkex-blender-studio/scripts/harbour.mjs";
import {outdoorLayers} from "../../skills/folkex-blender-studio/scripts/outdoor.mjs";
import {surfacePass} from "../../skills/folkex-blender-studio/scripts/physical.mjs";
import {aircraft} from "./plane.mjs";
import {driver,random} from "./track.mjs";
export function create(T,renderer){
  const world=new T.Scene(),camera=new T.PerspectiveCamera(49,16/9,.8,2900),player=driver();
  const jet=aircraft(),city=harbour(T),water=channelWater(T,renderer,960,540);
  // Keep overlapping nozzle trim in a fixed draw order across material swaps.
  const hull=rigidBatches(T,jet,o=>!o.userData.folkexSkip&&o.geometry.attributes.uv);
  let order=0;
  jet.traverse(o=>{if(o.isMesh)o.renderOrder=++order});
  const port=waterfront(T,city.lots);world.add(port.root);
  const district=harbour(T,{districts:true}),promenade=waterfront(T,district.lots);
  const blocks=waterfront(T,district.lots.map(plotProfile));
  world.add(district.root,promenade.root,blocks.root);
  const kit=trim(T,jet,jetTrim);
  const sun=new T.DirectionalLight(0xffc28d,3.2),direction=[.18,.25,-1];
  sun.position.fromArray(direction);
  const air=outdoorLayers(T,{direction,altitude:670,cover:.48,cloudSteps:48});
  const rand=random(73),cliffs=new T.Group();
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(1,1,50,100),v=g.attributes.position;
    for(let i=0;i<v.count;i++){
      const d=-300+Math.floor(i/51)*20,k=(i%51)/50;
      const start=d>270?321:65+20*Math.sin(d*.022);
      const h=(.6+.26*Math.sin(d*.014+k*8)+.18*Math.cos(d*.037+k*17)+.22*rand())*Math.pow(k,.54)*302;
      v.setXYZ(i,side*(start+k*620),h-8,-d);
    }
    g.computeVertexNormals();
    cliffs.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x456576,flatShading:true,side:T.DoubleSide})));
  }
  const distant=rearRange(T,()=>0,"coast");world.add(distant.root);
  const library=strataSet(T,face,scans),shores=cliffs.children.map(m=>inlet(T,m,library.maps));
  const cove=understory(T,shores,731,"coast");world.add(cove.root);
  const terrace=understory(T,shores.map(s=>({geometry:s.reef})),731,"coast");
  const herbs=understory(T,shores.map(s=>({geometry:s.reef})),731,"coast",true);
  const woods=copses(T,shores.map(s=>({geometry:s.reef})),{coast:true});
  const shaped=shores.map(s=>({geometry:s.banks,areaFraction:.25}));
  let closestBank=Infinity;
  for(const {geometry} of shaped){
    const v=geometry.attributes.position;
    for(let i=0;i<v.count;i++)closestBank=Math.min(closestBank,Math.abs(v.getX(i)));
  }
  if(closestBank<43)throw Error("Shore inside flight envelope");
  const patches=understory(T,shaped,731,"coast");
  const pockets=understory(T,shaped,731,"coast",true);
  const slopeTrees=copses(T,shaped,{coast:true}),canopy=shorelineCanopy(T,shaped);
  const lee=shorelineCanopy(T,shaped,711,true),hollows=shorelineCanopy(T,shaped,711,true,true);
  const hedges=understory(T,shaped,731,"coast",true,true,null,true);
  const season=shorelineCanopy(T,shaped,711,true,true,true);
  const saltGroves=shorelineCanopy(T,shaped,711,true,true,true,true);
  const lowShore=shorelineCanopy(T,shaped,711,true,true,true,true,true);
  world.add(lowShore.root,saltGroves.root,season.root,canopy.root,lee.root,hollows.root,hedges.root);
  world.add(terrace.root,herbs.root,woods.root,pockets.root,patches.root,slopeTrees.root);
  world.background=new T.Color(0x8fc1e7);world.fog=new T.FogExp2(0xfbcdb5,.0017);
  const fill=new T.HemisphereLight(0xfff1ed,0x91aadb,1.6),focus=new T.Vector3();
  world.add(air.sky,sun,fill,jet,cliffs,water.plane,city.root);
  const key=alpineLight(T,renderer,world,sun,fill,[jet,district.root,promenade.root,blocks.root],
    {radius:173,size:1536,singlePass:true});
  // Composite additive exhaust in floating point, then quantize once.
  const plate=new T.WebGLRenderTarget(1280,720,{type:T.HalfFloatType,samples:0});
  const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:plate.texture,depthTest:false})));
  const screenBlocks=district.lots.flatMap(l=>skyline(l,"districts").sections);
  const crestScreens=screenBlocks.concat(district.lots.flatMap(portCrests));
  const sunsetHaze=new T.Color(0xffd0a4);
  const revised=district.lots.map(l=>({...l,blockShape:true}));
  const blockScreens=revised.flatMap(l=>skyline(l,"districts").sections);
  const roofScreens=blockScreens.concat(revised.flatMap(portCrests));
  const mixed=revised.map(l=>({...l,districtCuts:true}));
  const mixedFaces=mixed.flatMap(l=>skyline(l,"districts").sections);
  const mixedRoofs=mixedFaces.concat(mixed.flatMap(portCrests));
  function canalLight(x,y,z,crests,shaped,useMixed){
    // Project the ray into the actual block spans, clear of the aircraft.
    let shade=0;
    for(const part of shaped&&useMixed?(crests?mixedRoofs:mixedFaces):shaped?(crests?roofScreens:blockScreens):crests?crestScreens:screenBlocks){
      const d=z-part.z;
      if(d<=0||d>360)continue;
      const edge=Math.abs(x+direction[0]*d-part.x)-part.w*.5;
      if(edge>5)continue;
      const height=(part.y+.5*part.h-y-d*direction[1])/8;
      shade=Math.max(shade,Math.min(1,height,1-edge/5));
    }
    return 1-shade;
  }
  let finish,weather,frontSample;
  const shade=cloudBanks(T,world,air.sky,{water:water.plane.material});
  function draw(p,flags,before,tier,quality={}){
    const e=before?{}:flags,t=p.t,z=-p.d*3.23,x=11*Math.sin(t*.91)+p.x*2.6;
    const y=39+7*Math.sin(.68*t)+Math.max(0,t-13)*7;
    jet.position.set(x,y,z);jet.rotation.set(.04,-.103*Math.cos(t*.91),.35*Math.sin(t*.91)-.2*p.steer);
    hull.update(!!e.balance);kit.root.visible=!!e.trim;
    jet.userData.exhaust(t,!!e.exhaust,e.heatFinish,e.wearZones);
    camera.position.set(x+6*Math.cos(t*.65),y+8,z+25);
    camera.lookAt(x*.77,y-2,z-22);
    camera.rotateZ(.052*Math.sin(t*.91));
    const repaint=!weather||Boolean(e.finish)!==Boolean(finish);
    if(repaint){shade.unbind(jet);weather?.unbind()}
    if(e.finish&&!finish)finish=surfacePass(T,jet,{"Enamel white":"enamel","Enamel signal":"signal",
      Glass:"canopy","Aluminum rim":"alloy","Metal charcoal":"graphite"});
    else if(!e.finish&&finish){finish.restore();finish=null}
    weather??=patina(T,jet,["Enamel white","Enamel signal","Aluminum rim","Metal charcoal","Trim steel","Glass"]);
    if(repaint){weather.bind();shade.bind(jet)}
    weather.update(e.wear,0,e.lacquer,e.panels,e.optics,null,e.heatFinish,false,e.wearZones,e.runoffWear,e.finishWear);const varied=!!(e.districts&&e.city);
    district.root.visible=varied;city.root.visible=!varied;
    const revised=!!(varied&&e.quarters&&e.shapes&&e.districtForm&&e.beacon&&e.parcels);
    blocks.root.visible=promenade.root.visible=false;
    if(varied){
      port.root.visible=false;district.update({...e,frontSample,wholeFront:quality.quayBack!==undefined},z,quality.frontage,t);
      (revised?blocks:promenade).update(t,e,z,quality.quayBack);
    }
    else{promenade.root.visible=false;city.update(e);port.update(t,e)}
    const split=!!(e.outcrops&&e.localStone&&e.inletShape);
    for(const group of [cove,terrace,herbs,pockets,patches,hedges]){
      const live=group===(split?(e.forms?(e.windEdge?hedges:pockets):patches):e.localStone?(e.forms?herbs:terrace):cove);
      group.shadow(live&&!!(e.range&&e.portLight&&quality.castPort!==false));
      group.update(-z,live&&e.colonies&&e.outcrops,1.3,e.shelfLife);
    }
    lowShore.root.visible=saltGroves.root.visible=season.root.visible=canopy.root.visible=lee.root.visible=hollows.root.visible=false;
    const trees=e.windEdge?(e.forestPatches?(e.shoreSeason?(e.shorePockets?(e.inletShelter?lowShore:saltGroves):season):hollows):lee):canopy;
    trees.sprays(e.ridgeWalk&&e.hamlet,e.gableYards&&e.ridgeWalk&&e.hamlet,e.windEdge,e.surfaceProfile?.plantCover);
    trees.update(t,-z,!!(split&&e.screenTrees&&e.groves&&e.colonies),e.compact?.88:1.1,true,true,true,true,e.compact);
    slopeTrees.update(t,-z,!!(split&&!e.screenTrees&&e.groves&&e.colonies),e.compact?1.21:1.46,true,true,true,true,e.compact);
    woods.update(t,-z,!!(!split&&e.groves&&e.localStone&&e.outcrops&&e.colonies),e.compact?1.21:1.46,true,true,true,true,e.compact);
    distant.root.visible=!!(e.rearRange&&e.outcrops);
    for(const shore of shores)shore.update(!!e.outcrops,e.localStone,e.substrate,e);
    air.sky.visible=!!e.clouds;air.update(t);
    const lit=!!e.portLight,shadows=lit&&quality.castPort!==false;
    key.update(focus.set(x,31,z-89),shadows,true);
    if(lit){
      fill.intensity=shadows?.78:1.31;fill.color.set(0xb6d6ff);fill.groundColor.set(0x8b8081);
      sun.intensity=4.12;sun.color.set(0xffc496);
      if(shadows)world.environmentIntensity=.35;
    }
    world.fog.density=lit?.00137:.0017;
    const keyLight=e.sunlight&&lit?daylight(sun,fill,world,air.sky,jet.position,e.linkedSun):1;
    shade.update(t,e.sheet&&e.sunlight&&lit,keyLight,e.lightBalance);
    if(e.sheet&&e.sunlight&&lit)world.fog.density*=.93;
    world.fog.color.set(0xfbcdb5);
    if(e.sunAir&&e.sunlight&&lit&&e.city&&e.districtRise){
      const litAir=canalLight(x,y,z,e.portCrests,e.blockShape&&e.districtRise,e.districtCuts);
      world.fog.color.set(0xb4c5d7).lerp(sunsetHaze,litAir);
      world.fog.density*=.82+.12*litAir;
    }
    water.prepare(world,camera,t,e,quality.grid,quality.reflectionScale);
    const size=quality.sceneScale??1;
    if(plate.width!==Math.round(1280*size))plate.setSize(Math.round(1280*size),Math.round(720*size));
    renderer.setRenderTarget(plate);
    try{renderer.render(world,camera)}finally{renderer.setRenderTarget(null)}
    renderer.render(screen,ortho);
  }
  return {world,scene:"coast",closestBank,stoneView:i=>shores.forEach(s=>s.inspect(i)),windowView:district.inspect,frontStudy:z=>{frontSample=z},groveStudy:()=>[lowShore.root.visible?lowShore:saltGroves.root.visible?saltGroves:season.root.visible?season:hollows.root.visible?hollows:lee.root.visible?lee:canopy.root.visible?canopy:slopeTrees,cliffs.children,camera],roots:pockets.audit,census:()=>pockets.census(camera),ready:library.ready,owned:[distant,library,...shores,cove,terrace,herbs,woods,pockets,patches,slopeTrees,canopy,lee,hollows,season,saltGroves,lowShore,hedges,kit,hull,key,city,port,district,promenade,blocks,air,water,plate,{dispose(){weather?.dispose();finish?.restore()}},shade],...player,verb:"Fly",title:"Sundown · Port flight",help:"Arrows to bank and change speed · B to compare",
    layers:[["fastStart","Early overload response and Low scene scale"],["channelReturn","Depth support at reflected edges"],["quaySteps","Stepped terraces and stone quay caps"],["floorLife","Occupied floors and dark service belts"],["districtCuts","Rounded office wings and split towers"],["finishWear","Burnished panel edges and exhaust bands"],["inletShelter","Rust groves and low windward scrub"],["steadyPass","Adaptive headroom and reflection resolution"],["linkedSun","Warm bank light and cool ambient shade"],["bankCurrent","Sheltered water and local eddies"],["entranceWalk","Loading platforms and shaded shop walks"],["roomGroups","Room blinds and deep window heads"],["blockShape","Courtyards, long spans and offset towers"],["shorePockets","Salt exposure and shaded quay groups"],["runoffWear","Panel scuffs and exhaust soot"],["mineralStrike","Mineral fronts and water-darkened fractures"],["routeFootprint","Projected detail and deposit budget"],["crossSwell","Crossing swell and bank eddies"],["portWork","Service roofs, canopies and drains"],["cornerBays","Wrapped returns and grouped room light"],["portCrests","Industrial roofs, offset towers and open terraces"],["shoreSeason","Sheltered groves and seasonal quay trees"],["wearZones","Heat rings and uneven panel wear"],["splashBand","Capillary wetting and trapped sediment"],["faultFaces","Dipping beds and cross-cutting joints"],["rearRange","Overlapping ridges and recessed snowfields"],["sceneDetail","Surface scale by landscape and tier"],["sunAir","Sunlit spray, directional shadows and local haze"],["waveFetch","Wind trains and sheltered reflection edges"],["quayFinish","Roof services, recessed doors and tide marks"],["bayDepth","Brick piers, balcony slabs and recessed office glass"],["districtRise","Warehouse roofs, courtyard blocks and tower groups"],["shelfLife","Lichen and leaf litter below anchored shrubs"],["forestPatches","Sheltered woodland pockets"],["heatFinish","Heat-tinted collars and filtered paint"],["rind","Fracture patina and damp rock"],["drainage","Eroded ridges and branching gullies"],["siteScale","Physical feature sizes and pixel thresholds"],["quayDoors","Quay thresholds, curb cuts and crossings"],["recessView","Room returns and independent sky reflection"],["wallFinish","Measured masonry, flashing and roof drainage"],["courtyards","Shed runs, office atria and marina courts"],["splitTide","Broken salt beds and tidal notches"],["windEdge","Wind-cut inlet margin and brush roots"],["streetLinks","Shaded loading bays and shopfronts"],["baySections","Deep bays and paired floors"],["skyBlocks","District rooflines and courts"],["gableYards","Planted workshop terraces"],["surgePools","Surge shelves and rock pools"],["quayPaving","Quay joints and shop thresholds"],["suiteLights","Grouped windows and recessed rooms"],["skinWear","Metal joints and weathered masonry"],["yards","Courtyards, terraces and warehouse bays"],["ridgeWalk","Woodland boardwalk and stepped roofs"],["seaSteps","Wave-cut ledges and splash zone"],["fetchWaves","Sheltered waves and sun streak"],["shops","Working shopfronts and dock fittings"],["frontFinish","Reflective blue glazing and masonry"],["parcels","Plot widths and varied podiums"],["hamlet","Sheltered boatyards and stepped walk"],["tideline","Tidal rock shelves and salt line"],["lightBalance","Cloud shade and surface highlights"],["movingGlass","Street reflections and room groups"],["wraps","Curved window reveals"],["beacon","Harbour beacon and stepped skyline"],["screenTrees","Wooded port approach"],["inletShape","Asymmetric headlands"],["runoff","Water paths"],["iron","Mineral stains"],["polish","Damp surface response"],["growth","Lichen at wet margins"],["substrate","Rocky ground and fine gravel"],["compact","Visible detail budgets"],["sheet","Cloud transmission by position"],["contact","Moorings and launch wakes"],["closeGlass","Grouped rooms and traffic in glass"],["depthBays","Sills and sun fins"],["districtForm","Waterfront silhouettes"],["groves","Sheltered groves"],["forms","Grass, shrubs and moss"],["optics","Engine collars and highlights"],["localStone","Sea ledges and recesses"],["range","Distance budgets"],["sunlight","Sky transfer"],["quay","Shopfronts and waterline"],["interiors","Glazing and occupancy"],["facades","Construction details"],["quarters","District silhouettes"],["bays","Metric window bays"],["colonies","Shore plant communities"],["panels","Fitted panel wear"],["outcrops","Regional stone"],["portLight","Harbour sunlight"],["quays","Alders and bridge decks"],["glints","Neighbour reflections"],["reveals","Window surrounds"],["cladding","District finishes"],["lacquer","Enamel and glazing"],["streets","Promenade detail"],["rooms","Glass and rooms"],["shapes","Distinct buildings"],["districts","Quay districts"],["life","Waterfront life"],["surf","Coastal swell"],["wear","Surface wear"],["trim","Engine trim"],["exhaust","Hot exhaust"],["city","Tower blocks"],["windows","Window lights"],["roads","River roads"],["bridges","Cable bridges"],
      ["reflections","Water reflections"],["waves","Wave normals"],["clouds","Cloud volume"],["finish","Jet surfaces"]],
    draw,state:()=>({camera:camera.matrixWorld.toArray(),jet:jet.matrixWorld.toArray()}),
    hud:p=>Math.round(p.speed*3.23*3.6)+" km/h    ·    "+Math.round(jet.position.y)+" m    ·    "+p.t.toFixed(1)+" s"};
}
