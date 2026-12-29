// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {branchMesh} from "./woodland.mjs";
// Deterministic traffic lanes and small passenger launches along a negative-Z quay.
export function lane(t,index,water=false){
  const side=index%2?1:-1;
  const speed=water?5+index%3:9+index%5;
  const loop=water?910:952;
  const distance=((index*(water?139:41)+t*speed*side)%loop+loop)%loop;
  return [side*(water?24+(index%3)*6:64+side*1.89),water ? .65:3.31,-322-distance,side];
}
// Keep the promenade inside the kerb, reserve sight lines at every bridge.
export function streetPlan(side){
  if(![-1,1].includes(side))throw RangeError("Expected a bank side");
  const trees=[],stops=[],lights=[],rails=[];
  for(let i=0;i<98;i++){
    const d=300+i*10.1,gap=Math.min(...[404,740,1076].map(z=>Math.abs(z-d)));
    if(gap<10)continue;
    const s=Math.sin(i*64.127+side),x=side*(56.95+.66*s);
    if(i%3===0)lights.push([x,-d]);
    else if(i%7!==0)trees.push([x,-d,5.1+2.1*s+1.7*Math.cos(i*.62)]);
    if(i%12===1&&gap>20)stops.push([x,-d]);
    rails.push([side*54.53,-d]);
  }
  return {trees,stops,lights,rails};
}
// Repeated across the three 108 m spans. The top stays below the flight path.
export function bridgeDeck(z){
  const joints=[],rails=[],surface=[[0,7.015,z,108,.022,9.45]];
  for(const s of [-1,1]){
    const edge=z+s*4.49;
    rails.push([0,7.19,edge,108,.29,.41],[0,8.17,edge,108,.104,.147]);
    for(let j=-53;j<=53;j+=2)rails.push([j,7.7,edge,.11,1.08,.16]);
    joints.push([0,7.065,z+s*3.87,108,.05,.15]);
    for(let j=-48;j<=48;j+=12)surface.push([j,6.74,z+s*5.57,.68,.77,1.16]);
  }
  return {joints,rails,surface};
}
export function quayKit(lots){
  const stone=[],doors=[],metal=[],lamps=[],steps=[],timber=[],footings=[];
  for(const {x,z,w,l,row,zone} of lots){
    if(row!==0)continue;
    const s=Math.sign(x),front=x-s*w/2,wide=zone==="business"?3.41:2.18;
    const threshold=front-s*.48;
    // The quay top is at 2.6 m. A low sill and canopy sit outside the glass.
    steps.push([front-s*.92,2.71,z,1.84,.22,wide+1.3]);
    doors.push([threshold,4.5,z,.18,3.36,wide]);
    for(const sign of [-1,1]){
      metal.push([threshold-s*.1,4.54,z+sign*wide*.48,.16,3.44,.13],
        [threshold-s*.14,4.19,z+sign*.17,.086,.78,.065]);
      const center=z+sign*(.24*l+wide*.24);
      stone.push([front-s*.22,2.89,center,.58,.58,l*.46-wide*.56]);
    }
    metal.push([threshold-s*.12,4.54,z,.12,3.44,.084],[front-s*1.19,6.37,z,2.56,.23,wide+.51]);
    lamps.push([front-s*2.38,6.23,z,.12,.06,wide+.32]);
  }
  for(const s of [-1,1]){
    const {trees,rails}=streetPlan(s);
    for(const [x,z] of trees)for(const sign of [-1,1]){
      metal.push([x+sign*1.03,3.062,z,.124,.09,2.55],[x,3.062,z+sign*1.19,2.1,.09,.127]);
    }
    for(let i=0;i<168;i++){
      const z=-295-i*6;
      stone.push([s*53.84,1.04,z,.36,3.1,5.97]);
      steps.push([s*53.92,2.68,z,.72,.18,5.98]);
    }
    for(const z of [-404,-740,-1076]){
      footings.push([s*42,-.21,z,5.7,2.74,6.58],[s*42,1.42,z,5.04,.52,5.88]);
    }
    for(let i=0;i<5;i++){
      const z=-319-i*231;
      // Place piles just inside the existing T-shaped landings, outside the ferry lane.
      for(const sign of [-1,1]){
        timber.push([s*43.08,.41,z+sign*11.8,.72,3.94,.72]);
        metal.push([s*43.08,2.47,z+sign*11.8,.91,.2,.91]);
      }
      steps.push([s*49,1.986,z,9.8,.08,3.09]);
    }
    for(const [x,z] of rails)timber.push([s*53.55,1.1,z,.29,2.94,.58]);
  }
  return {stone,doors,metal,lamps,steps,timber,footings};
}
// Local dark contact patches sit just above the matching support levels.
export function quayFeet(lots){
  const rims=[],beds=[],ties=[];
  for(const [x,y,z,w,h,l] of quayKit(lots).steps){
    if(Math.abs(y-2.71)>.001)continue;
    beds.push([x,2.624,z,w+.31,.039,l+.39]);
    rims.push([x+Math.sign(x)*.64,2.843,z,.37,.037,l*.74]);
  }
  for(const side of [-1,1]){
    for(const [x,z] of streetPlan(side).trees){
      beds.push([x,3.081,z,1.74,.035,2.04]);
      for(let j=-3;j<=3;j++)rims.push([x+j*.218,3.111,z,.051,.034,1.98]);
    }
    for(let i=0;i<5;i++)for(const dir of [-1,1]){
      const z=-319-i*231+dir*11.8;
      rims.push([side*43.08,.074,z,.81,.42,.81]);
      ties.push([side*43.08,2.72,z,.19,.44,.21],[side*43.08,2.94,z,.59,.12,.19]);
    }
  }
  return {rims,beds,ties};
}
// Small waterfront workshops on the protected western side of the inlet.
// Box rows are x, y, z, width, height, length, yaw, tint, roll.
export function landingPlan(){
  const parts=[],shrubs=[],doors=[];
  const part=(x,y,z,w,h,l,color,roll=0)=>parts.push([x,y,z,w,h,l,0,color,roll]);
  const wood=0x97684c,slate=0x394e54;
  // A continuous pier with steps down to the old port sidewalk.
  part(-54,3.69,-268,4.7,.62,48,0xb5906c);
  for(let j=0;j<9;j++){
    const d=244+j*5.9;
    for(const x of [-52,-56])part(x,1.14,-d,.39,5.7,.45,slate);
    part(-52,4.54,-d,.18,1.1,.18,wood);
  }
  part(-52,5.04,-268,.14,.15,47.8,wood);
  for(let j=0;j<9;j++)part(-54.85,3.6-.16*j,-292.5-j,5.7,.48,1.03,0xa2a396);
  part(-59,3.7,-246,8,.6,3.1,wood);
  const plots=[[251,6.6,7.6,6.1],[261,8.6,9.9,8.4],[273.5,10.1,11.4,6.9],[286,7.5,9.4,7.7]];
  for(const [i,[d,w,l,h]] of plots.entries()){
    const x=-58.1-w/2,z=-d,top=4+h;
    const roof=[0xba5935,0x515e68,0x99412a,0xcc7746][i];
    part(x+.8,3.51,z,w+3.4,.98,l+1,0x76665a);
    for(const s of [-1,1])for(const t of [-1,1])
      part(x+s*w*.41,.82,z+t*l*.41,.63,5.5,.61,slate);
    part(x,4+h*.5,z,w,h,l,i%2?0xc69b6b:0xf0d5ab);
    for(const s of [-1,1]){
      const pitch=.41+.055*(i%2);
      part(x+s*w*.25,top+Math.tan(pitch)*w*.25,z,(w*.5+.75)/Math.cos(pitch),.48,l+1,roof,-s*pitch);
      part(-58,top-1.92,z+s*l*.28,.25,1.45,1.7,slate);
      part(x,top+.58,z+s*(l*.5-.1),w*.54,1.22,.24,wood);
      part(x,top-2.3,z+s*(l*.5+.03),w*.47,1.9,.19,slate);
    }
    part(x-w*.19,top+1.32,z-1,.89,3.62,.93,slate);
    part(-58,5.42,z,.22,2.84,1.85,wood);
    part(-57.3,7,z,1.7,.16,2.76,roof,-.11);
    doors.push([-58,4,z]);
    for(let j=0;j<4;j++){
      const u=-56.82+.35*Math.sin(j*4);
      shrubs.push([u,4.57,z+l*.39+.25*Math.cos(j*3),.83,1+.44*Math.sin(j),.85,0,0x51793f]);
    }
    part(-56.86,4.23,z+l*.39,1.14,.48,1.68,slate);
  }
  return {parts,shrubs,doors};
}
export function waterfront(T,lots){
  const root=new T.Group(),shore=new T.Group(),roads=new T.Group(),boats=new T.Group();
  root.add(shore,roads,boats);
  const obj=new T.Object3D(),actors=[];
  function batch(parent,list,color,glow=false,geo=new T.BoxGeometry()){
    const surface=glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.38,metalness:.24});
    const mesh=new T.InstancedMesh(geo,surface,list.length);
    list.forEach(([x,y,z,w,h,l,r=0,tint,roll=0],i)=>{
      obj.position.set(x,y,z);obj.scale.set(w,h,l);obj.rotation.set(0,r,roll);obj.updateMatrix();
      mesh.setMatrixAt(i,obj.matrix);
      if(tint!==undefined)mesh.setColorAt(i,new T.Color(tint));
    });
    parent.add(mesh);
    return mesh;
  }
  const landing=new T.Group();
  if(lots[0]?.zone){
    const {parts,shrubs}=landingPlan();
    batch(landing,parts,0xffffff);
    batch(landing,shrubs,0xffffff,false,new T.IcosahedronGeometry(1));
    shore.add(landing);
  }
  const ribs=[],cornices=[],awnings=[],louvers=[],trees=[],stems=[],lamps=[],poles=[],berths=[];
  for(const {x,z,w,h,l,tone} of lots){
    const s=Math.sign(x);
    const y=2.65+h,edge=x-s*w*.5;
    const pitch=tone>.48?7.8:12;
    if(Math.abs(x)<165)for(let v=8;v<h-4;v+=pitch)cornices.push([x,v+2.5,z,w+.7,.51,l+.7]);
    for(let j=-1;j<=1;j++)ribs.push([edge,h*.5+2.7,z+l*.435*j,1.5,h,1.24]);
    if(tone>.48){
      louvers.push([x,y+8,z,w*.62,13,l*.68],[x,y+17,z,w*.38,7,l*.47]);
      if(tone>.71)awnings.push([x,y+21,z,w*.42,.6,l*.51]);
    }
    if(Math.abs(x)<110)awnings.push([edge-s*1.7,8,z,4,.8,l*.72]);
  }
  for(const s of [-1,1])for(let j=0;j<90;j++){
    const z=-297-11*j,k=.5+.42*Math.sin(j*17.23);
    const x=s*57.6;
    if(j%2){
      poles.push([x,6.5,z,.22,7.8,.22]);lamps.push([x,10.45,z,.85,.76,.85]);
    }else{
      stems.push([x,4.3,z,.41,3.5,.41]);
      trees.push([x,7,z,1.93+k,2.18+k*2,1.82+k,k*3,k>.5?0x367345:0x285436]);
    }
    if(j%21===2)berths.push([s*49,1.1,z,10,1.7,3.3],[s*44,1,z,2.8,1.5,28]);
  }
  const oldTrim=new T.Group();shore.add(oldTrim);
  batch(oldTrim,cornices,0x6b8293);batch(oldTrim,ribs,0x9bb2bc);batch(oldTrim,louvers,0x3c5264);
  const basic=new T.Group(),walk=new T.Group(),span=new T.Group();shore.add(basic,walk,span);
  batch(oldTrim,awnings,0xfda74e,true);batch(basic,poles,0x3e4049);batch(basic,lamps,0xffd27d,true);
  batch(basic,trees,0xffffff,false,new T.IcosahedronGeometry(1,1));
  batch(basic,stems,0x916548);batch(shore,berths,0xc0986a);
  const garden=new T.Group(),oldCanopy=new T.Group(),decking=new T.Group();
  walk.add(garden,oldCanopy);span.add(decking);
  const contact=new T.Group(),piers=new T.Group();
  walk.add(contact);span.add(piers);
  if(lots[0]?.zone){
    const kit=quayKit(lots);
    batch(contact,kit.doors,0x1a3944);
    batch(contact,kit.metal,0x786450);
    batch(contact,kit.lamps,0xffd189,true);
    batch(contact,kit.steps,0xbdac8c);
    for(const [name,color] of [["stone",0x9e907e],["timber",0x655341],["footings",0x797269]]){
      const m=batch(name==="footings"?piers:contact,kit[name],color).material;
      m.onBeforeCompile=sh=>{
        sh.vertexShader="varying vec3 quayPoint;\n"+sh.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          quayPoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`);
        sh.fragmentShader="varying vec3 quayPoint;\n"+sh.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float edge=.14*sin(quayPoint.z*2.)+.08*sin(quayPoint.x*7.+quayPoint.z*5.);
          float wet=1.-smoothstep(.07,1.06,quayPoint.y+edge);
          vec2 joint=abs(fract(vec2(quayPoint.z*.36,quayPoint.y*1.67))-.5);
          float line=smoothstep(.447,.5,max(joint.x,joint.y));
          diffuseColor.rgb*=mix(vec3(1.),vec3(.21,.35,.32),wet)*(1.-.28*line);
          roughnessFactor=mix(.87,.23,wet);`);
      };
    }
    const alders=[],grates=[],crossings=[];
    const trunks=[],crowns=[],curbs=[],dark=[],lit=[],awnings=[],shops=[],plinth=[],bollards=[],beams=[],lanes=[];
    for(const s of [-1,1]){
      const plan=streetPlan(s);
      curbs.push([s*54.95,2.54,-796,1.82,.61,1008],[s*59.12,2.72,-796,.38,.33,1008]);
      for(const [x,z] of plan.rails){
        dark.push([x,3.92,z,.09,.13,10.2],[x,3.43,z,.08,.09,10.2]);
        for(let k=0;k<4;k++)bollards.push([x,3.41,z-4.7+k*2.52,.14,1.35,.14]);
      }
      for(const [x,z,h] of plan.trees){
        const tall=1.12*h+1.23;
        alders.push([x,2.69,z,tall*1.3,tall,tall*1.22,z*.729]);
        grates.push([x,3.04,z,1.86,.056,2.19]);
        trunks.push([x,2.65+h*.36,z,.28,h*.72,.28]);
        plinth.push([x,2.84,z,2.7,.36,3.1]);
        for(let k=0;k<6;k++){
          const a=k*2.39+z,r=k===5?0:h*.176;
          const tint=new T.Color().setHSL(.186+.065*Math.sin(z*.71)+k*.009,.39,.21+.021*k);
          crowns.push([x+r*Math.cos(a),2.7+h*(.64+.066*k),z+r*Math.sin(a),h*.17,h*.26,h*.21,a,tint]);
        }
      }
      for(const [x,z] of plan.lights){
        dark.push([x,6.21,z,.17,7.3,.17],[x-s*.79,9.87,z,1.71,.18,.21]);
        lit.push([x-s*1.27,9.7,z,.88,.22,.4]);
      }
      for(const [x,z] of plan.stops){
        const bx=x+s*14;
        plinth.push([bx,3.02,z,2.81,.69,9]);
        dark.push([bx,4.4,z-4,.23,3.56,.23],[bx,4.4,z+4,.23,3.56,.23]);
        awnings.push([bx,6.29,z,3.6,.27,10.17,0,0x5f8579]);
      }
      for(let b=1;b<18;b++){
        const cross=-292-b*56;
        if(b%6===2)continue;
        for(let j=0;j<7;j++)crossings.push([s*(60.8+j*1.04),2.768,cross+6.34,.48,.032,2.91]);
      }
      for(const z of [-404,-740,-1076]){
        for(const a of [-1,1]){
          const p=s*42,edge=z+a*5;
          beams.push([s*23,18,edge,Math.hypot(38,21),.36,.38,0,undefined,s*Math.atan2(21,38)],[s*31,7.67,edge,60,.67,.49],[p,23.6,edge,2.24,12,1.69],[p,29.75,z,2.4,.94,11.6]);
          for(let i=0;i<8;i++){
            const dx=(i+1)*4;
            const h=21*(1-dx/38);
            beams.push([s*(42-dx),7.5+h*.5,edge,.18,h,.21]);
          }
        }
        for(let j=0;j<10;j++)lanes.push([s*(j*6+2),7.03,z,3.7,.05,.22]);
      }
    }
    for(const {x,w,l,z,row,block} of lots){
      if(row>0)continue;
      const side=Math.sign(x),front=x-side*w*.5;
      shops.push([front,5.35,z,.62,4.91,l*.93]);
      for(let i=-2;i<=2;i++){
        const d=z+l*.18*i;
        const color=[0xa44434,0xd7b06c,0x537673][(block+i+3)%3];
        awnings.push([front-side*1.09,7.71,d,2.93,.27,l*.173,0,color]);
        lit.push([front-side*.33,6.98,d,.18,.24,l*.15]);
        dark.push([front-side*.37,5.04,d+l*.086,.16,4.4,.18]);
      }
    }
    batch(walk,curbs,0xb4af9d);batch(walk,dark,0x263641);batch(walk,bollards,0x60717c);
    batch(walk,plinth,0x8f7e69);batch(walk,lit,0xffce88,true);batch(walk,awnings,0xffffff);
    batch(walk,shops,0x254151);batch(oldCanopy,trunks,0x544133);
    batch(oldCanopy,crowns,0xffffff,false,new T.IcosahedronGeometry(1,0));
    const tree=batch(garden,alders,0xffffff,false,branchMesh(T,3));
    tree.material.vertexColors=true;tree.material.side=T.DoubleSide;
    tree.material.roughness=.9;tree.material.metalness=0;
    batch(garden,grates,0x465351);batch(garden,crossings,0xe2ded2);
    const spans=[-404,-740,-1076].map(bridgeDeck);
    batch(decking,spans.flatMap(d=>d.rails),0xabbac3);
    batch(decking,spans.flatMap(d=>d.surface),0x353f43);
    batch(decking,spans.flatMap(d=>d.joints),0xf6bf5b);
    const priorSpan=batch(span,beams,0x963a27);priorSpan.name="Legacy bridge truss";batch(span,lanes,0xe9d4af);
  }
  function mobile(water,w,h,l,dy,dz,color,lit=false){
    const rows=Array.from({length:water?6:46},(_,i)=>[0,0,0,w,h,l,0,
      Array.isArray(color)?color[i%color.length]:color]);
    const mesh=batch(water?boats:roads,rows,0xffffff,lit);
    mesh.frustumCulled=false;
    actors.push({mesh,water,w,h,l,dy,dz});
  }
  mobile(true,3.15,1.08,9.4,0,0,0xe2e9dd);mobile(true,2.63,1.48,4.6,1.17,1,0x1b3e53);
  mobile(true,2.77,.22,4.9,2,1,0xffc471,true);
  mobile(false,2,.92,4.2,0,0,[0xd84c25,0x2a434f,0xe5dccc,0xe09b28]);
  mobile(false,1.67,.62,2.49,.61,.12,0x152531);
  mobile(false,1.64,.19,.13,.05,-2.14,0xffdfa7,true);
  mobile(false,1.7,.18,.15,.05,2.14,0xc22a15,true);
  const supports=new T.Group(),{rims,beds,ties}=quayFeet(lots);
  shore.add(supports);batch(supports,rims,0x554435);batch(supports,beds,0x282525);batch(supports,ties,0x394455);
  const tyres=batch(roads,Array.from({length:46*4},()=>[0,0,0,1,1,1]),0x14181c,false,
    new T.CylinderGeometry(.5,.5,1,10).rotateZ(Math.PI/2));
  const shade=batch(roads,Array.from({length:46},()=>[0,0,0,1,1,1]),0x171d23);
  tyres.frustumCulled=shade.frustumCulled=false;
  function travel(mesh,i,x,y,z,w,h,l){
    obj.position.set(x,y,z);obj.rotation.set(0,0,0);obj.scale.set(w,h,l);obj.updateMatrix();
    mesh.setMatrixAt(i,obj.matrix);
  }
  return {root,update(t,e){
    supports.visible=!!(e.contact&&e.quay&&e.quays&&e.streets);
    tyres.visible=shade.visible=!!e.contact;
    if(e.contact&&e.life&&e.roads){
      for(let i=0;i<46;i++){
        const [x,,z]=lane(t,i);
        travel(shade,i,x,2.715,z,2.28,.046,4.5);
        for(let j=0;j<4;j++)travel(tyres,4*i+j,x+(j%2?1:-1)*.93,2.908,z+(j<2?-1:1)*1.31,.284,.502,.502);
      }
      shade.instanceMatrix.needsUpdate=tyres.instanceMatrix.needsUpdate=true;
    }
    landing.visible=!!(e.hamlet&&e.inletShape&&e.localStone&&e.outcrops);
    garden.visible=decking.visible=!!e.quays;oldCanopy.visible=!garden.visible;
    walk.visible=!!(e.streets&&lots[0]?.zone);basic.visible=!walk.visible;
    span.visible=walk.visible&&!!e.bridges;
    contact.visible=!!e.quay&&!!e.quays;piers.visible=contact.visible&&!!e.quarters;
    const oldFrame=span.getObjectByName("Legacy bridge truss");
    if(oldFrame)oldFrame.visible=!(e.quarters&&e.shapes&&e.districts);
    oldTrim.visible=!(e.shapes&&lots[0]?.zone);
    root.visible=!!e.life;shore.visible=!!e.city;roads.visible=!!e.roads;
    if(!root.visible)return;
    for(const {mesh,water,w,h,l,dy,dz} of actors){
      for(let i=0;i<mesh.count;i++){
        const [x,y,z,dir]=lane(t,i,water);
        obj.position.set(x,y+dy+(water ? .19*Math.sin(2.1*t+i):0),z+dz*dir);
        obj.scale.set(w,h,l);obj.rotation.set(0,0,water ? .032*Math.sin(t+i):0);obj.updateMatrix();
        mesh.setMatrixAt(i,obj.matrix);
      }
      mesh.instanceMatrix.needsUpdate=true;
    }
  },dispose(){root.removeFromParent();root.traverse(o=>{
    if(o.isInstancedMesh){o.dispose();o.geometry.dispose();o.material.dispose()}
  })}};
}
