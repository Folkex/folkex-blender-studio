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
// A single planting decision for the mesh and the reflection lookup.
export function quaySeason(x,z,pockets=false){
  if(pockets){
    const bed=quaySeason(x,z);
    const light=.5+.5*Math.sin(z*.046+.73*Math.cos(z*.15)+x*.09);
    return {...bed,scale:bed.scale*(.71+.56*light),warmth:Math.min(1,bed.warmth*.51+.43*(1-light))};
  }
  const grove=.5+.5*Math.cos(z*.079+x);
  return {present:Math.sin(z*.38+x*.053)>-.79,
    scale:.78+.24*Math.sin(z*.62)+.16*grove,warmth:Math.max(0,2*grove-1)};
}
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
// Reserve the existing central entrance and stay on the landward side
// of the 9 m quay road. Storefront boxes use per-instance colors.
export function shopRows(lots){
  const trim=[],lights=[],glass=[],docks=[],crowns=[];
  for(const {x,z,w,l,row,zone,block} of lots){
    if(row!==0)continue;
    const s=Math.sign(x),front=x-s*w*.5;
    const room=Math.min(4.5,Math.abs(front)-68.76);
    if(room<.82)continue;
    const old=zone==="old port",pier=zone==="marina";
    const space=Math.abs(front)-68.85;
    if(space>1.3){
      // A contrasting paving band runs to the centre door. Keep a clear
      // 4.6 m axial passage and leave cross streets open at the lot ends.
      const x=s*(68.85+.5*space);
      trim.push([x,2.62,z,space,.032,l,0,old?0x977b68:0x899394],
        [x,2.645,z,space,.014,4.58,0,0xbca98d]);
      for(let k=-2;k<=2;k++){
        if(!k)continue;
        trim.push([x,2.648,z+k*l*.19,space,.019,.13,0,0x575e61]);
      }
      if(space>5.25)for(const j of [-1,1]){
        const px=s*70.45,d=z+j*l*.29;
        trim.push([px,2.667,d,3.04,.027,5.2,0,0x303733],
          [px,2.94,d,2.15,.61,4.4,0,old?0x9e7460:0x7e8987],
          [px,3.29,d,1.84,.12,4.1,0,0x3c4c31],
          [px,4.77,d,.23,3.03,.25,0,0x50412b]);
        for(let k=0;k<4;k++){
          const u=k*2.4+block;
          crowns.push([px+.74*Math.sin(u),6.53+Math.sin(u*.5),d+.87*Math.cos(u),
            1.29,1.69+.63*Math.cos(u),1.44,u,k===1?0x73843b:0x426836]);
        }
        if(space>7){
          const b=px+s*1.79;
          trim.push([b,3.16,d,.72,.16,3.1,0,0xb78a54]);
          for(const end of [-1,1])trim.push([b,2.87,d+end*1.12,.48,.46,.19,0,0x363c3c]);
        }
      }
    }
    const bays=old?3:pier?2:1;
    const len=(l*.48-2.55)/bays;
    for(const side of [-1,1])for(let j=0;j<bays;j++){
      const station=z+side*(2.55+(j+.5)*len),width=len-.16;
      const closed=side===1&&j===bays-1&&block%3===1;
      const projection=room*(closed?.24:old?.89:pier?.74:.97);
      const h=closed?6.2:old?6.77:pier?6.31:7.31;
      const tone=closed?0x586469:old?[0x993a22,0xe1b474,0x35665f][(block+j)%3]:
        pier?0xe1d9bd:0x22404b;
      glass.push([front-s*.14,(h+2.8)*.5,station,.31,h-2.8,width,0,closed?0x54575a:0x183746]);
      trim.push([front-s*.31,2.83,station,.69,.29,width,0,0x473b31],
        [front-s*.31,(h+2.8)*.5,station+side*width*.49,.36,h-2.8,.23,0,0x8a7861],
        [front-s*projection*.5,h,station,projection,.24,width+.09,0,tone,s*(old?.16:.035)],
        [front-s*(projection-.06),h-(old?.42:.15),station,.12,.4,width,0,tone]);
      if(closed){
        for(let k=0;k<6;k++)trim.push([front-s*.35,3.3+k*.43,station,.15,.08,width,0,0x272f31]);
        continue;
      }
      lights.push([front-s*.35,h-.68,station,.14,.23,width*.91,0,old?0xffaf55:0xffe1a9]);
      if(room>2.1){
        trim.push([front-s*1.05,3.04,station,.69,.78,width*.55,0,0x8f6447],
          [front-s*1.05,3.61,station,.74,.58,width*.51,0,0x455c2a],
          [front-s*1.16,2.627,station,1.74,.036,width*.79,0,0x302f2d]);
      }
    }
  }
  for(const s of [-1,1])for(let j=0;j<5;j++)for(const end of [-1,1]){
    const z=-319-231*j+end*8.4;
    docks.push([s*42.7,2.03,z,.68,.56,1.02,0,0x394246],
      [s*42.7,2.4,z,.94,.22,1.29,0,0xd6ac6a]);
  }
  return {trim,lights,glass,docks,crowns};
}
// Pier elevations match the workshop deck at y=4. Keep the inside rail
// clear of the channel and place supports down into the wet bank.
export function woodlandWalk(){
  const line=[[-54,-246],[-49.4,-244.8],[-47.6,-239],[-45.7,-228],[-45.2,-217],[-45.2,-208],
    [-45.9,-193],[-45.8,-182],[-48.1,-170],[-54,-159],[-59,-149]];
  const timber=[],trees=[],corners=[],rooms=[];
  const sheds=[[-54.86,-241.7,5.62,5.36,6.7,-50.1],[-50.67,-234.3,3.58,5.45,4.7,-47.34],
    [-52.29,-172,3.87,5.71,4.42,-48.65]];
  const post=0x4d4742;
  for(let i=1;i<line.length;i++){
    const [x,z]=line[i],[a,b]=line[i-1],length=Math.hypot(x-a,z-b);
    const yaw=Math.atan2(x-a,z-b),parts=Math.ceil(length/3.2);
    const cx=Math.cos(yaw),cz=-Math.sin(yaw);
    for(let j=0;j<parts;j++){
      const k=(j+.5)/parts,u=a+(x-a)*k,v=b+(z-b)*k;
      timber.push([u,3.77,v,3.26,.46,length/parts+.14,yaw,(i+j)%2?0xb38353:0x926946]);
      for(const side of [-1,1]){
        const xx=u+side*cx*1.37,zz=v+side*cz*1.37;
        timber.push([xx,1.46,zz,.21,7.15,.21,yaw,post]);
        if(side===1||sheds.every(([,at])=>Math.abs(v-at)>2.7))timber.push([xx,4.94,zz,.14,.16,length/parts+.2,yaw,0x795334]);
      }
    }
    corners.push([x,4,z]);
  }
  // Three separate pitched sheds follow the surveyed gaps at the foot of the bank.
  for(const [i,[x,z,w,l,h,front]] of sheds.entries()){
    const back=x-w*.63,pitch=.38+.044*i;
    rooms.push({x,z,w,l,h,pitch});
    timber.push([(back+front)/2,3.66,z,front-back,.68,l+1,0,0x756451],
      [x,4+h/2,z,w,h,l,0,i===1?0xbc916b:0xd0bb94]);
    for(const s of [-1,1]){
      timber.push([x+s*w*.25,4+h+Math.tan(pitch)*w*.25,z,
        (w*.5+.42)/Math.cos(pitch),.39,l+.82,0,i===1?0x72422e:0x404e51,-s*pitch]);
      timber.push([x+w*.5+.04,6.45,z+s*l*.31,.13,1.8,1.47,0,0x39515b]);
      for(const u of [back+.64,front-.77])timber.push([u,1.11,z+s*l*.38,.39,5.72,.39,0,post]);
    }
    timber.push([x+w*.5+.06,5.41,z,.18,2.82,1.49,0,post]);
    // A deck planter sits just beyond each gable.
    const u=x+.25*w,v=z+l*.5+.2;
    timber.push([u,5.06,v,.26,2.5,.26,0,0x635346]);
    for(let j=0;j<3;j++)trees.push([u+.13*j,6.15+.42*j,v+.15,.63-.08*j,.86,.41,.6*j,0x435d33]);
  }
  return {timber,trees,line,corners,rooms};
}
// Keep new paving within the promenade or the shop setback. The travelled
// carriageway occupies x = 59.5 .. 68.5 m on each side of the channel.
export function shopDepth(lots){
  const trim=[],shade=[],trees=[];
  for(const {row,x,z,w,l,zone,block} of lots){
    if(row)continue;
    const side=Math.sign(x),front=x-side*w*.5;
    const gap=Math.min(6.2,Math.abs(front)-68.95);
    if(gap<1.57||l<15)continue;
    const old=zone==="old port",height=old?6.82:zone==="marina"?6.37:7.44;
    const reach=gap*.91,pitch=l*.28;
    for(const j of [-1,1]){
      const at=z+j*pitch,len=l*.25;
      const edge=front-side*reach,centre=front-side*reach*.5;
      shade.push([centre,2.79,at,reach,.025,len,0,0x48423e]);
      trim.push([centre,height,at,reach,.23,len,0,old?0xb7764c:0x9fa5a4],
        [edge,height-.2,at,.14,.43,len,0,old?0x793c2c:0x385359]);
      for(const a of [-1,1]){
        trim.push([edge+side*.16,(height+2.73)*.5,at+a*len*.45,.17,height-2.73,.17,0,0x554a40]);
      }
      if(j===1&&old){
        for(let k=0;k<6;k++)trim.push([front-side*.18,3.21+k*.51,at,.37,.46,len*.78,0,k%2?0x61615a:0x78766a]);
      }
      if(j<0&&gap>4.45){
        const u=front-side*.61,d=at-l*.127;
        trim.push([u,2.99,d,.92,.61,1.36,0,0x554137],[u,4,d,.14,1.72,.16,0,0x60523a]);
        for(let k=0;k<4;k++)trees.push([u+.23*Math.cos(k+block),4.82+k*.13,d+.32*Math.sin(k),
          .55,.69,.64,k,k%2?0x5a7041:0x375535]);
      }
    }
  }
  return {trim,shade,trees};
}
export function publicRealm(lots){
  const paving=[],shade=[],accents=[];
  for(const side of [-1,1]){
    for(let d=302;d<1290;d+=4){
      if([404,740,1076].some(bridge=>Math.abs(bridge-d)<9))continue;
      const colour=d<566?0xa99582:d<970?0x78868a:0xbdb49b;
      paving.push([side*56.69,2.696,-d,4.89,.214,3.94,0,colour],
        [side*59.31,2.754,-d,.33,.332,3.95,0,0xd2c3a9],
        [side*54.19,2.71,-d,.49,.34,3.95,0,0x736350]);
      if((d-302)%28===0){
        shade.push([side*58.69,2.81,-d,.33,.03,.94,0,0x302d2b]);
        for(let j=-2;j<=2;j++)accents.push([side*58.69,2.829,-d+j*.17,.34,.025,.04,0,0x98968a]);
      }
    }
    for(const [x,z,h] of streetPlan(side).trees){
      const r=Math.min(2.5,2.31+.019*h);
      shade.push([x,3.039,z,r,.067,r*1.18,.0,0x3e4538]);
      for(const j of [-1,1]){
        paving.push([x+j*r*.5,3.079,z,.14,.155,r*1.21,0,0x9b8772]);
        paving.push([x,3.079,z+j*r*.59,r,.155,.14,0,0x9b8772]);
      }
    }
  }
  for(const {x,z,w,l,row,zone} of lots){
    const side=Math.sign(x),edge=Math.abs(x)-w/2,span=edge-68.83;
    if(row||span<1.42)continue;
    const width=Math.min(3.8,l*.19),old=zone==="old port";
    paving.push([side*(edge-span*.5),2.682,z,span,.186,width,0,old?0xc89968:0xc8b9a5]);
    // Separate threshold shadow, sill, jambs and recessed warm entry.
    shade.push([side*(edge-.63),2.782,z,1.26,.03,width+.39,0,0x39312d]);
    accents.push([side*(edge-.45),2.838,z,.91,.09,width-.21,0,0xbdb8ad]);
    for(const j of [-1,1]){
      const d=z+j*width*.5;
      accents.push([side*(edge-.21),4.48,d,.44,3.42,.24,0,0x746657]);
      paving.push([side*(edge-span*.5),2.686,d,span,.197,.15,0,0x53473b]);
    }
    accents.push([side*(edge-.54),6.21,z,1.13,.23,width+.38,0,old?0xb44e29:0x405568]);
  }
  return {paving,shade,accents};
}
// Plant to the landward side of the three sheds. The original walk and all
// door openings stay clear. Crown centres are measured from the soil cap.
export function workshopYards({rooms,line}=woodlandWalk()){
  const timber=[],plants=[],beds=[],roots=[];
  for(const [i,{x,z,w,l,h,pitch}] of rooms.entries()){
    const rear=x-w*.5,front=x+w*.5,cap=4.5+.21*i;
    const u=rear-1.73,depth=l+.37;
    beds.push([u,cap,z,3.42,depth]);
    timber.push([u,2.16,z,3.42,4.15,depth,0,0x746e60],
      [u,(4.23+cap)*.5,z,3.42,cap-4.23,depth,0,0x504532]);
    for(const side of [-1,1]){
      timber.push([u,1.07,z+side*(depth/2-.27),3.47,5.95,.42,0,0x665745]);
      const k=z+side*l*.38;
      timber.push([front+.14,5.21,k,.29,2.42,.23,0,0x665248]);
      for(let j=0;j<4;j++){
        const y=4+h+Math.tan(pitch)*w*.25;
        timber.push([x+side*w*.25,y+.21,z+l*(.304-.205*j),
          (.5*w+.34)/Math.cos(pitch),.075,.081,0,0x746657,-side*pitch]);
      }
    }
    timber.push([x,4+h+.5*Math.tan(pitch)*w+.17,z,.4,.31,l+.88,0,0x473f38],
      [front+.34,6.98,z,.84,.19,2.17,0,0x865337]);
    for(let j=0;j<6;j++){
      const X=u+.81*Math.sin(i*2+j*1.77),Z=z+depth*((j+.5)/6-.5);
      const height=(j+i)%4===0?3.24:.62+.33*(j%3);
      roots.push([X,cap,Z,i]);
      timber.push([X,cap+height*.5,Z,.154,height+.04,.16,0,0x4c453b]);
      for(let k=0;k<3;k++)plants.push([X+.29*Math.cos(k*2),cap+height*(.79+.16*k),
        Z+.26*Math.sin(k*2),.65-.1*k,height*.37,.56-.08*k,.42*j+k,k?0x637041:0x394a37]);
    }
  }
  for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[x,z]=line[i],yaw=Math.atan2(x-a,z-b);
    const length=Math.hypot(x-a,z-b),n=Math.ceil(length/.46);
    for(let j=0;j<n;j++){
      const t=(j+.5)/n;
      timber.push([a+t*(x-a),4.011,b+t*(z-b),3.18,.026,length/n-.021,
        yaw,[0x9e794e,0x997756,0x826345,0xb4936e][(j+2*i)%4]]);
    }
  }
  return {timber,plants,beds,roots};
}
// Walk a clear line from the existing entrance across the lane. Only
// paint crosses traffic. Keep the bridge decks and the eleven parks free.
export function quayAccess(lots){
  const stone=[],paint=[],plants=[],cuts=[],routes=[];
  for(const {row,zone,x,z,w,l,block} of lots){
    const side=Math.sign(x),edge=Math.abs(x)-w/2;
    if(row||edge<70.26||l<16||[404,740,1076].some(d=>Math.abs(z+d)<16))continue;
    const path=streetPlan(side);
    const along=[0,1.2,-1.2,2.9,-2.9,4.7,-4.7].map(t=>z+t).find(d=>
      path.trees.every(([,p])=>Math.abs(p-d)>2.6)&&path.stops.every(([,p])=>Math.abs(p-d)>3.6));
    if(along===undefined)continue;
    const old=zone==="old port",marina=zone==="marina";
    routes.push({side,edge,z,along,zone});
    cuts.push([side,along]);
    const span=edge-68.91,at=68.91+span*.5;
    const colour=old?0xa87652:marina?0xd5c69b:0x91a0ac;
    // A shallow continuous inclined slab ties into the centre sill.
    const rise=old?.18:.102;
    stone.push([side*at,2.742+rise*.5,z,Math.hypot(span,rise),.114,2.32,0,colour,side*Math.atan2(rise,span)]);
    stone.push([side*69.57,2.752,(z+along)/2,1.32,.11,Math.abs(along-z)+2.25,0,colour]);
    for(let i=0;i<7;i++)paint.push([side*(60.1+1.3*i),2.688,along,.67,.017,2.12,0,old?0xd7b476:0xe3e0ce]);
    stone.push([side*56.98,2.818,along,4.47,.041,2.12,0,colour]);
    for(let k=0;k<5;k++)paint.push([side*(55.26+k*.83),2.845,along,.036,.015,2.12,0,0x544f4a]);
    for(const k of [-1,1]){
      stone.push([side*59.22,2.823,along+k*.89,.32,.046,.28,0,0xd7a955]);
      paint.push([side*at,2.803,z+k*1.29,span,.025,.14,0,0x483933]);
    }
    if(span>3.35){
      const shift=(block%2?1:-1)*l*.216,u=side*(edge-1.13),station=z+shift;
      stone.push([u,2.826,station,1.62,.214,2.26,0,old?0x805032:0x666962]);
      if(old){
        for(const k of [-1,1])stone.push([u,3.42,station+k*.54,1.28,1,.97,0,0x9f805a]);
      }else{
        for(let k=0;k<(marina?5:3);k++)plants.push([u+.22*Math.sin(k),3.12+.13*(k%2),
          station+.68*Math.cos(k*2.4),.55,marina?.49:.82,.58,k,k%2?0x6c8541:0x405738]);
      }
    }
  }
  return {stone,paint,plants,cuts,routes};
}
export function quayWear(plan){
  const wall=[],thresholds=[],shade=[];
  for(const side of [-1,1])for(let j=0;j<252;j++){
    const d=294+4*j,z=-d;
    // No new geometry in the mooring strip. The face is just inside the
    // old fender posts and follows the four-metre quay slabs.
    const level=.44+.24*Math.sin(.036*d)+.14*Math.cos(.187*d+side);
    wall.push([side*53.636,(level-.19)*.5,z,.04,level+.19,3.998,0,j%3?0x33493f:0x364439]);
    wall.push([side*53.64,level+.096,z,.034,.19,3.998,0,j%5?0x666250:0x766e5f]);
    if(j%4===1)wall.push([side*53.61,1.31,z+.23,.036,1.96,.28,0,0x493d32]);
  }
  for(const {zone,edge,z,side} of plan.routes){
    const x=side*(edge-.34),old=zone==="old port",marina=zone==="marina";
    thresholds.push([x,5.76,z,.83,.29,3.97,0,old?0x88462b:marina?0xd6b589:0x455460]);
    for(const k of [-1,1]){
      thresholds.push([x,4.25,z+k*1.73,.43,2.95,.24,0,old?0xad835b:0x80959b]);
      shade.push([x,2.825,z+k*1.73,.81,.017,.63,0,0x403b36]);
    }
    if(old)for(const k of [-1,1])thresholds.push([x,3.13,z+k*2.27,.86,.73,.82,0,0x956548]);
    if(marina)thresholds.push([x,5.42,z,.83,.34,3.41,0,0xb66947]);
  }
  return {wall,thresholds,shade};
}
export function serviceApron({routes}){
  const drains=[],slabs=[],arches=[],beds=[];
  for(const {side,edge,z,along,zone} of routes){
    const dock=zone==="old port",hotel=zone==="marina";
    const tint=dock?0xa95a37:hotel?0xdbc89b:0x437487;
    const run=Math.min(2.85,edge-69.1);
    arches.push([side*(edge-run/2),6.01,z,run,.205,4.84,0,tint]);
    for(const k of [-1,1]){
      const x=side*(edge-run+.16),port=z+k*2.19;
      arches.push([x,4.37,port,.13,3.13,.13,0,0x424d50]);
      // Keep drains parallel to the entry. Nothing protrudes into the ramp.
      const strip=along+k*1.46;
      drains.push([side*57.06,2.833,strip,3.75,.035,.24,0,0x303d41]);
      for(let j=0;j<8;j++)drains.push([side*(55.41+.46*j),2.858,strip,.072,.027,.246,0,0x87928d]);
      const u=side*(edge-(edge-69.42)/2);
      for(let j=0;j<4;j++){
        const at=z+k*(3.15+j*1.91);
        slabs.push([u,2.71,at,edge-69.42,.071,1.86,0,(j+(k>0?1:0))%3?0x797b75:0x8c8980]);
      }
      if(edge>72.6&&!dock){
        const shift=z+k*8.58;
        beds.push([side*(edge-2.2),3.02,shift,1.51,.54,1.17,0,0x72685d],
          [side*(edge-2.2),3.42,shift,1.27,.36,1.03,0,hotel?0x466d3b:0x355441]);
      }
    }
  }
  return {drains,slabs,arches,beds};
}
// Place signs of use on the shoulders of the existing service approach.
// The 4.8 m central opening and the entire traffic lane remain unobstructed.
export function entranceWalk({routes}){
  const parts=[],foliage=[];
  for(const {z,side,edge,zone} of routes){
    const width=edge-69.55;
    if(width<.6)continue;
    const dock=zone==="old port",hotel=zone==="marina";
    const tint=dock?0x9e6042:hotel?0xeee6c9:0x49747a;
    const run=Math.min(3.9,width*.91);
    for(const dir of [-1,1]){
      const row=z+dir*5.23;
      const floor=side*(edge-.5*run);
      if(dock){
        parts.push([floor,3.05,row,run,.64,4.32,0,0x5f6060]);
        for(let j=0;j<3;j++){
          const a=row+1.16*(j-1),h=.84+.39*((j+Number(dir>0))%3);
          parts.push([floor,3.37+h/2,a,run*.71,h,1.05,0,j%2?0xaa7455:0xbfa078]);
        }
      }else{
        parts.push([floor,5.89,row,run,.24,5.13,0,tint]);
        for(const k of [-1,1]){
          const cab=side*(edge-run+.14);
          parts.push([cab,4.25,row+k*2.27,.15,3.06,.15,0,0x393f45]);
        }
        if(width>1.8){
          parts.push([floor,3.07,row,run*.62,.68,2.53,0,0x807568]);
          for(const k of [-1,0,1])
            foliage.push([floor,3.67,row+k*.7,run*.27,.51+.17*k,.59,0,k?0x436340:0x697333]);
        }
      }
    }
  }
  return {parts,foliage};
}
// Build one bank of coping stones at a time and leave all three legs
// of each accessible crossing clear. The platform is above the public walk.
export function quaySteps({routes}){
  const banks=[[],[]];
  for(const {side,z,along,edge,zone} of routes){
    const rows=banks[side>0?1:0];
    const hotel=zone==="marina",dock=zone==="old port";
    const stone=dock?0xa27c62:hotel?0xe3cba2:0xaab2b1;
    const clear=(x,p,w,l)=>routes.every(r=>r.side!==side||
      (Math.abs(r.along-p)>l*.5+2.4&&(x+w*.5<68.8||Math.abs(r.z-p)>l*.5+2.4)));
    function slab(x,y,p,w,h,l,tint){
      if(clear(x,p,w,l))rows.push([side*x,y,p,w,h,l,0,tint]);
    }
    for(const dir of [-1,1]){
      const at=along+dir*5.47;
      // Slightly recessed skirts and cap joints keep the quay edge legible from the air.
      slab(54.58,2.86,at,.74,.26,5.49,0x64605a);
      for(let j=0;j<4;j++){
        const p=at+(j-1.5)*1.37;
        slab(54.56,3.04,p,.79,.155,1.34,j===2?0x9e9886:stone);
        if(j===1)slab(54.99,2.779,p,.13,.048,.92,0x494641);
      }
      // Low beds in the lee of the curb. Keep the pedestrian lane on their inland side.
      if(!dock){
        slab(55.65,2.985,at,1.18,.4,3.38,stone);
        slab(55.65,3.202,at,.99,.078,3.12,0x544838);
        for(let i=-1;i<=1;i++)slab(55.65,3.36,at+i,.87,hotel?.50:.34,.95,i?0x475d38:0x6a763e);
      }
      const depth=Math.min(edge-70.32,dock?2.32:1.67);
      const p=z+dir*5.24;
      if(depth<1.08)continue;
      // Connect the two entrances to their lateral terraces, leaving the centre ramp.
      const step=dock?.144:.074;
      const start=edge-depth;
      for(let j=0;j<3;j++){
        const s=depth*(1.-j*.23);
        slab(edge-s/2,2.746+step*(j+.5),p,s,step,3.71,stone);
      }
      slab(start-.135,2.755,p,.225,.012,3.71,0x49423c);
      slab(start-.259,2.754,p,.02,.012,3.71,0x88877d);
    }
  }
  return banks;
}
export function waterfront(T,lots){
  const root=new T.Group(),shore=new T.Group(),roads=new T.Group(),boats=new T.Group();
  root.add(shore,roads,boats);
  let quayTrees,autumnTrees,bedTrees;
  const entries=new T.Group(),stairs=new T.Group();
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
  const landing=new T.Group(),approach=new T.Group(),yards=new T.Group();
  if(lots[0]?.zone){
    const {parts,shrubs}=landingPlan();
    batch(landing,parts,0xffffff);
    batch(landing,shrubs,0xffffff,false,new T.IcosahedronGeometry(1));
    const path=woodlandWalk();
    batch(approach,path.timber,0xffffff);
    batch(approach,path.trees,0xffffff,false,new T.IcosahedronGeometry(1,1));
    const rows=workshopYards(path);
    for(const m of [batch(yards,rows.timber,0xffffff),batch(yards,rows.plants,0xffffff,false,new T.IcosahedronGeometry(1,1))]){
      m.material.roughness=.86;m.material.metalness=.02;
      m.castShadow=true;m.receiveShadow=true;
    }
    approach.add(yards);landing.add(approach);shore.add(landing);
  }
  const streetSurface=new T.Group(),fronts=new T.Group(),access=new T.Group();
  const kerbs=[],detailBand=new T.Group(),service=new T.Group();
  let lowered=false;
  if(lots[0]?.zone){
    const tiles=publicRealm(lots),plan=quayAccess(lots);
    const wear=quayWear(plan);
    shore.add(detailBand,service);
    const parts=serviceApron(plan);
    const frontage=entranceWalk(plan);
    service.add(entries,stairs);
    for(const rows of quaySteps(plan)){
      const m=batch(stairs,rows,0xffffff);
      m.userData.crossing=true;m.material.roughness=.88;m.material.metalness=.01;
      m.castShadow=true;m.receiveShadow=true;
    }
    for(const mesh of [batch(entries,frontage.parts,0xffffff),
      batch(entries,frontage.foliage,0xffffff,false,new T.IcosahedronGeometry(1,1))]){
      mesh.userData.crossing=true;mesh.material.roughness=.83;
      mesh.castShadow=true;mesh.receiveShadow=true;
    }
    for(const rows of [parts.drains,parts.slabs,parts.arches,parts.beds]){
      const m=batch(service,rows,0xffffff);m.material.roughness=.79;m.userData.crossing=true;
      m.castShadow=rows===parts.arches||rows===parts.beds;m.receiveShadow=true;
    }
    for(const list of [wear.wall,wear.thresholds,wear.shade]){
      if(!list.length)continue;
      const m=batch(detailBand,list,0xffffff);m.receiveShadow=true;
      m.castShadow=list===wear.thresholds;
      m.material.roughness=list===wear.wall?.54:.79;m.material.metalness=.035;
    }
    // Keep the upper surface of each painted line at its surveyed height.
    // The road hides its underside. Only shrubs need to cast a shadow.
    const stripe=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,.5,0);
    for(const rows of [plan.stone,plan.paint,plan.plants])rows.sort((a,b)=>a[2]-b[2]);
    for(const row of [batch(access,plan.stone,0xffffff),batch(access,plan.paint,0xffffff,false,stripe),
      batch(access,plan.plants,0xffffff,false,new T.IcosahedronGeometry(1,1))]){
      row.computeBoundingSphere();
      row.receiveShadow=true;row.material.roughness=.85;row.material.metalness=.03;
      row.castShadow=row.geometry.type==="IcosahedronGeometry";
      row.userData.crossing=true;
    }
    shore.add(access);
    for(const rows of [tiles.paving,tiles.shade,tiles.accents]){
      rows.sort((a,b)=>a[2]-b[2]);
      const m=batch(streetSurface,rows,0xffffff);
      m.userData.crossing=true;
      rows.forEach(([x,y,z],i)=>{
        if(Math.abs(x)===59.31&&plan.cuts.some(([side,d])=>x*side>0&&Math.abs(z-d)<3.14))
          kerbs.push([m,i,y]);
      });
      m.computeBoundingSphere();
      m.material.roughness=.84;m.material.metalness=.035;
      m.castShadow=false;m.receiveShadow=true;
    }
    const detail=shopDepth(lots);
    const lintels=batch(fronts,detail.trim,0xffffff);
    const trees=batch(fronts,detail.trees,0xffffff,false,new T.IcosahedronGeometry(1,1));
    const contact=batch(fronts,detail.shade,0xffffff);
    contact.castShadow=false;contact.receiveShadow=true;
    for(const m of [lintels,trees]){
      m.castShadow=m.receiveShadow=true;m.material.roughness=.72;m.material.metalness=.06;
    }
    shore.add(streetSurface,fronts);
  }
  const stalls=new T.Group(),previous=new T.Group();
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
    const oldLights=[],oldDark=[],oldAwnings=[];
    for(const {x,w,l,z,row,block} of lots){
      if(row>0)continue;
      const side=Math.sign(x),front=x-side*w*.5;
      shops.push([front,5.35,z,.62,4.91,l*.93]);
      for(let i=-2;i<=2;i++){
        const d=z+l*.18*i;
        const color=[0xa44434,0xd7b06c,0x537673][(block+i+3)%3];
        oldAwnings.push([front-side*1.09,7.71,d,2.93,.27,l*.173,0,color]);
        oldLights.push([front-side*.33,6.98,d,.18,.24,l*.15]);
        oldDark.push([front-side*.37,5.04,d+l*.086,.16,4.4,.18]);
      }
    }
    batch(walk,curbs,0xb4af9d);batch(walk,dark,0x263641);batch(walk,bollards,0x60717c);
    batch(walk,plinth,0x8f7e69);batch(walk,lit,0xffce88,true);batch(walk,awnings,0xffffff);
    walk.add(previous,stalls);
    batch(previous,shops,0x254151);batch(previous,oldDark,0x263641);
    batch(previous,oldLights,0xffce88,true);batch(previous,oldAwnings,0xffffff);
    const counters=shopRows(lots);
    batch(stalls,[...counters.trim,...counters.docks],0xffffff);
    if(counters.crowns.length)batch(stalls,counters.crowns,0xffffff,false,new T.IcosahedronGeometry(1,0));
    batch(stalls,counters.glass,0xffffff);batch(stalls,counters.lights,0xffffff,true);
    batch(oldCanopy,trunks,0x544133);
    batch(oldCanopy,crowns,0xffffff,false,new T.IcosahedronGeometry(1,0));
    const tree=batch(garden,alders,0xffffff,false,branchMesh(T,3));
    quayTrees=tree;
    // Only use surveyed tree beds. Leave gaps in the canopy next to crossings.
    const selected=alders.filter(([x,y,z])=>quaySeason(x,z).present);
    const autumn=selected.map(([x,y,z,w,h,l,turn])=>{
      const {scale,warmth}=quaySeason(x,z);
      const tint=new T.Color().setRGB(.77+1.92*warmth,.93-.15*warmth,.61-.31*warmth);
      return [x,y,z,w*scale*1.11,h*scale,l*scale,turn,tint];
    });
    autumnTrees=batch(garden,autumn,0xffffff,false,branchMesh(T,4));
    quayTrees.userData.quayTree=autumnTrees.userData.quayTree=true;
    autumnTrees.material.vertexColors=true;autumnTrees.material.side=T.DoubleSide;
    autumnTrees.material.roughness=.92;autumnTrees.material.metalness=0;
    bedTrees=batch(garden,selected.map(([x,y,z,w,h,l,turn])=>{
      const {scale,warmth}=quaySeason(x,z,true);
      const tint=new T.Color().setRGB(.62+1.86*warmth,.88-.32*warmth,.53-.26*warmth);
      return [x,y,z,w*scale*1.12,h*scale,l*scale,turn,tint];
    }),0xffffff,false,branchMesh(T,4));
    bedTrees.userData.quayTree=true;
    bedTrees.material.vertexColors=true;bedTrees.material.side=T.DoubleSide;
    bedTrees.material.roughness=.92;bedTrees.material.metalness=0;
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
  return {root,update(t,e,z=0,quayBack=Infinity){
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
    streetSurface.visible=!!(e.quayPaving&&e.quays&&e.streets&&e.quay&&e.shops);
    fronts.visible=!!(streetSurface.visible&&e.streetLinks);
    access.visible=!!(fronts.visible&&e.quayDoors);
    service.visible=access.visible&&!!e.portWork;
    entries.visible=!!e.entranceWalk;stairs.visible=!!e.quaySteps;
    detailBand.visible=access.visible&&!!e.quayFinish;
    if(access.visible!==lowered){
      lowered=access.visible;
      for(const [mesh,index,y] of kerbs){
        mesh.instanceMatrix.array[index*16+13]=y-(lowered?.116:0);
        mesh.instanceMatrix.needsUpdate=true;
      }
    }
    for(const collection of [streetSurface,access])if(collection.visible)for(const mesh of collection.children){
      // Matrix slots are in route order. Moving the end of the draw range
      // never reallocates storage or changes a placement.
      const matrix=mesh.instanceMatrix;
      let a=0,b=matrix.count;
      while(a<b){
        const i=(a+b)>>>1;
        if(matrix.array[16*i+14]<=z+quayBack)a=i+1;else b=i;
      }
      mesh.count=a;
    }
    approach.visible=!!e.ridgeWalk;yards.visible=!!e.gableYards;
    landing.visible=!!(e.hamlet&&e.inletShape&&e.localStone&&e.outcrops);
    if(quayTrees){
      quayTrees.visible=!e.shoreSeason;
      autumnTrees.visible=!!(e.shoreSeason&&!e.shorePockets);
      bedTrees.visible=!!(e.shoreSeason&&e.shorePockets);
    }
    garden.visible=decking.visible=!!e.quays;oldCanopy.visible=!garden.visible;
    stalls.visible=!!e.shops;previous.visible=!stalls.visible;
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
