// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {lane,streetPlan,quaySeason} from "./waterfront.mjs";
import {swell,crest,surfGrid,coastalSea} from "./swell.mjs";
// Seeded waterfront layout in metres. Forward is -Z. Keep bridge decks below the flight.
export function parcels(seed=73,half=54,blocks=18){
  if(!Number.isInteger(seed)||!Number.isFinite(half)||half<15||!Number.isInteger(blocks)||blocks<2||blocks>60)
    throw new RangeError("Check seed, bank clearance and block count");
  const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
  const lots=[];
  for(const side of [-1,1])for(let i=0;i<blocks;i++)for(let row=0;row<5;row++){
    const w=21+rand()*16,l=25+rand()*14,h=18+rand()**1.7*(row===0?85:175);
    lots.push({x:side*(half+35+row*49),z:-320-i*56,w,l,h,tone:rand()});
  }
  return lots;
}

// Preserve the quay lanes and cross streets. Both banks keep their own
// waterfront setbacks and centres of activity along the flight corridor.
export function districtPlan(seed=73,half=54,blocks=18){
  const lots=[],squares=[];
  parcels(seed,half,blocks).forEach((base,i)=>{
    const row=i%5,side=Math.sign(base.x),block=Math.floor(i/5)%blocks;
    const key=base.tone,station=(block+.5)/blocks;
    const core=Math.exp(-(((station-(side===1?.56:.39))/.17)**2));
    const zone=core>.39?"business":station<.46?"old port":"marina";
    const w=21+12*key,l=24+14*(1-key),height=base.h;
    const dx=(.5-key)*(36-w)+Math.sin(block*.85+side)*1.4;
    const dz=(key-.5)*(42-l);
    const h=(zone==="business"?49:zone==="marina"?13:9)+
      (.19+.91*core)*height*(row===0?.66:1)+row*2;
    const lot={...base,x:base.x+side*dx,z:base.z+dz,h,w,l,zone,row,block};
    if((row===0&&(block+(side>0?2:0))%5===1)||(row===2&&block%7===4)){
      squares.push(lot);
    }else lots.push(lot);
  });
  return {lots,squares};
}
// Each section remains inside its parcel, with an occupied podium at street level.
// All new masses fit their original footprint. A low block keeps a clear gap in each cluster.
export function portMass(lot){
  const {zone,row,block,tone,x}=lot;
  const k=(block+2*row+(x<0?3:0))%6;
  let h,w=lot.w,l=lot.l;
  if(zone==="old port"){
    h=11+9*tone+2*row+(k===4?12:0);
    if(row===0&&block===2&&x<0)h=54;
    else if(k===0){w*=.69;h*=.73}
  }else if(zone==="business"){
    h=lot.h*[.42,.89,.74,1.14,.56,.98][k];
    if(row===0)h=Math.min(h,93);
    if(row===0&&block===8&&x>0)h=157;
    else if(k===0){w*=.67;l*=.71}
  }else{
    h=(12+34*tone+4*row)*(k===3?1.28:.87);
    if(row===0&&block===13&&x>0)h=71;
    if(k===1)l*=.59;
  }
  return {...lot,h,w,l};
}
// A rising old port, a lower group around the signal gallery and a drop
// toward the marina. Keep podiums inside the original parcel.
export function portProfile(lot){
  const p=portMass(lot),s=Math.sign(p.x);
  const k=(lot.row+3*lot.block+(s>0?1:0))%5;
  if(p.zone==="business"){
    const beacon=p.row===0&&p.block===8&&p.x>0;
    const gap=Math.abs(p.block-8)<2&&s>0;
    p.h=beacon?119:Math.max(17,p.h*(gap?.42:[.65,.54,1.08,.79,.42][k]));
    if(!beacon&&p.row===0){
      p.x+=s*p.w*.12;p.w*=.75;
    }
  }else if(p.zone==="old port"){
    p.h*=p.row===0&&p.block===2&&s<0?1.21:[.75,1,.68,1.12,.89][k];
  }else{
    p.h*=p.row===0&&p.block===13&&s>0?1.25:[1.11,.65,.77,1.22,.94][k];
    if(k===2||k===4){p.x+=s*p.w*.09;p.w*=.8}
  }
  return p;
}
export function signalGallery(part){
  const {x,y,z,w,h,l}=part,top=y+.5*h;
  const ribs=[],lantern=[];
  // A pair of splayed supports, a viewing deck and a copper weather vane.
  for(const side of [-1,1]){
    const dx=side*w*.57;
    ribs.push([x+dx*.5,top+7,z,Math.hypot(dx,14),1.65,l*.61,Math.atan2(14,dx)]);
    ribs.push([x+dx,top+20,z,1.37,11,l*.59]);
  }
  ribs.push([x,top+14,z,w*1.47,1.6,l*1.39],[x,top+25,z,w*1.58,1.64,l*1.52]);
  lantern.push([x,top+19.5,z,w*.98,9.6,l*.84],[x,top+35,z,1.15,20,1.15],
    [x-.17*w,top+42,z,w*.38,3,.95]);
  return {ribs,lantern};
}
// Give each district a different relationship to the street. Keep the three
// navigation landmarks and the street boundaries of the measured layout.
export function plotProfile(lot){
  const p=portProfile(lot),s=Math.sign(p.x);
  if(!p.row&&((p.block===2&&s<0)||((p.block===8||p.block===13)&&s>0)))return p;
  const i=(2*p.block+3*p.row+(s<0?1:0))%5;
  const old=p.zone==="old port",offices=p.zone==="business";
  const width=old?[.96,.66,.89,.78,.94][i]:offices?[.74,.98,.83,.95,.78][i]:[.94,.87,.66,.96,.78][i];
  p.x+=s*p.w*(1-width)*(old?-.46:offices?.38:-.19);
  p.w*=width;
  const depth=old?.96:offices?.82+.045*(i%4):.68+.066*i;
  p.z+=(i%2?1:-1)*p.l*(1-depth)*.4;
  p.l*=depth;
  const rise=old?[.86,1.26,.74,1.17,.93][i]:offices?[1.28,.66,1.22,.79,1.09][i]:[.8,.7,1.11,.66,1.02][i];
  p.h=Math.max(old?8:10,p.h*rise);
  return p;
}
// The back plots form two small high-rise groups. A lower block separates
// the towers from the three canal markers. Base slabs retain their address.
export function districtUse(lot){
  if(lot.zone==="old port")return "warehouse";
  if(lot.zone==="marina")return "terrace";
  const focus=lot.x>0?10:6;
  return Math.abs(lot.block-focus)<=1&&lot.row>=2&&(lot.block+lot.row)%3!==1?"tower":"court";
}
export function skyline(lot,regional=false){
  const yards=(regional==="yards"||regional==="blocks"||(regional==="courts"||regional==="districts")),plots=regional==="plots"||yards;
  const signature=plots||regional==="signature"||regional==="beacon";
  if(signature)lot=plots?plotProfile(lot):regional==="beacon"?portProfile(lot):portMass(lot);
  const {x,z,w,l,h,row,block,zone}=lot;
  const original=(block+2*row+(x>0?1:3))%5;
  const form=plots&&zone==="business"&&!(row===0&&block===8&&x>0)?
    [0,1,3,4,1][original]:signature&&row===0&&zone==="business"&&block===8&&x>0?2:
    signature&&zone==="old port"?(block%3===2?1:4):
    signature&&zone==="marina"?(row%2===0?0:1):!regional?original:zone==="old port"?[4,1,2,4,1][original]:
    zone==="business"?[3,1,4,2,1][original]:[0,3,0,4,0][original];
  const sections=[],base=plots&&!(row===0&&((x>0&&(block===8||block===13))||(x<0&&block===2)))?
    Math.min(zone==="old port"?5.8:zone==="business"?13.2:4.5,h*.33):Math.min(10,h*.24);
  function place(shape,low,high,width,depth,dx=0,dz=0){
    sections.push({shape,x:x+dx,z:z+dz,y:2.65+(low+high)/2,h:high-low,w:width,l:depth});
  }
  place("box",0,base,w,l);
  if(form===0){
    place("round",base,h,w*.88,l*.94);
    place("round",h,h+2,w*.63,l*.74);
  }else if(form===1){
    place("box",base,h*.65,w*.91,l*.91);
    place("box",h*.65,h*.88,w*.73,l*.81,-Math.sign(x)*w*.075);
    place("box",h*.88,h,w*.53,l*.64,-Math.sign(x)*w*.16);
  }else if(form===2){
    place("box",base,h,w*.82,l*.36,0,-l*.28);
    place("box",base,h*.81,w*.82,l*.36,0,l*.28);
    place("box",h*.64,h*.72,w*.42,l*.21);
  }else if(form===3){
    place("taper",base,h,w*.98,l*.97);
    place("round",h,h+2,w*.55,l*.55);
  }else{
    place("box",base,h,w*.64,l*.89,-Math.sign(x)*w*.13);
    place("box",base,h*.63,w*.28,l*.73,Math.sign(x)*w*.31);
  }
  if(regional){
    const ratio=zone==="old port"?.85:zone==="marina"?.73:1.17;
    for(const part of sections){
      const delta=(part.y-2.65)-part.h/2;
      if(delta<.01)continue;
      part.y=2.65+base+(delta-base)*ratio+part.h*ratio*.5;
      part.h*=ratio;
      if(zone==="marina"){part.w*=.88;part.l*=.91}
      if(zone==="business"&&delta>h*.58)part.w*=.84;
    }
  }
  if(signature&&zone==="marina"&&row%2===0){
    // Three receding oval terraces. Each high slab rests on the lower volume.
    const top=Math.max(...sections.map(p=>p.y+p.h/2))-2.65;
    sections.splice(1);
    for(let j=0;j<3;j++)place("round",base+(top-base)*j/3,base+(top-base)*(j+1)/3,
      w*(.94-.17*j),l*(.97-.14*j),Math.sign(x)*w*j*.048);
  }
  const landmark=regional?row===0&&((block===2&&x<0&&zone==="old port")||
    (block===8&&x>0&&zone==="business")||(block===13&&x>0&&zone==="marina")):
    zone==="business"&&row===1&&form===3;
  if(yards&&!landmark){
    // Preserve the street edge of the original podium for doors and thresholds.
    // Every upper volume sits on a slab and uses the same wall grid as its host.
    const cap=Math.max(...sections.map(p=>p.y+p.h/2))-2.65;
    const span=cap-base,side=Math.sign(x),pick=(row+block+(side>0?1:0))%3;
    if(zone==="old port"&&span>3){
      sections.splice(1);
      const depth=.38+.08*pick;
      place("box",base,base+.68*span,.96*w,l*depth,0,.5*l*(1-depth));
      place("box",base,cap,.86*w,l*(.94-depth),side*.05*w,-.5*l*(.94-depth)+l*(.5-depth-.06));
      if(pick===1)place("box",cap,cap+2.6,.53*w,l*.21,.04*w*side,-.28*l);
    }else if(zone==="business"&&span>18&&pick!==2){
      sections.splice(1);
      const low=base+.27*span,step=base+.73*span;
      place("box",base,low,.95*w,.94*l);
      place("box",low,step,.78*w,.78*l,side*.07*w,-.04*l);
      place(pick?"box":"round",step,cap,.54*w,.62*l,side*.14*w,-.09*l);
      place("box",cap,cap+Math.min(7,.09*span),.33*w,.29*l,side*.13*w,-.07*l);
    }else if(zone==="marina"&&span>6&&pick!==1){
      sections.splice(1);
      // Two wings and a rear bar leave an open terrace facing the sea.
      place("box",base,cap,.29*w,.94*l,side*.34*w);
      for(const j of [-1,1])place("box",base,base+span*(j<0?.51:.75),
        .65*w,.28*l,-side*.13*w,j*.33*l);
    }
  }
  if(regional==="blocks"&&!landmark){
    const side=Math.sign(x),seed=(block*7+row*3+(side>0?3:0))%5;
    const mass=Math.max(2.1,h-base),top=base+mass;
    sections.splice(1);
    if(zone==="old port"){
      // Two adjoining warehouses. Keep a roof lane on the common plinth.
      const seam=.33+.062*seed,back=base+mass*(.62+.065*seed);
      place("box",base,back,.96*w,l*(seam-.02),0,-l*(1-seam)*.5);
      place("box",base,top,.93*w,l*(.98-seam),side*w*.032,l*seam*.5);
      place("box",top,top+Math.min(3,mass*.19),.58*w,l*(.98-seam)*.71,0,l*seam*.5);
    }else if(zone==="business"){
      // A joined podium supports a shifted tower and a lower street wing.
      const deck=base+mass*(.13+.023*seed),cap=base+mass*(.64+.059*seed);
      place("box",base,deck,.98*w,.97*l);
      place("box",deck,cap,.64*w,.86*l,side*w*.15);
      place("box",deck,deck+.22*mass,.28*w,.65*l,-side*w*.321,-.083*l);
      place(seed===2?"round":"box",cap,top,.52*w,.6*l,side*w*.19,.05*l*(seed-2));
    }else{
      // The last waterfront blocks step down toward the open water.
      const lift=block>=16?.44+.09*(seed%3):.82+.04*seed;
      const crown=base+mass*lift;
      place("box",base,crown,.31*w,.94*l,side*w*.33);
      for(const j of [-1,1]){
        const terrace=base+mass*lift*(j<0?.38:.66);
        place("box",base,terrace,.62*w,.255*l,-side*w*.15,j*.339*l);
        place("box",terrace,terrace+.17*mass*lift,.32*w,.215*l,-side*w*.01,j*.339*l);
      }
    }
  }
  if((regional==="courts"||regional==="districts")&&!landmark){
    // Keep every threshold on the original slab. Model the voids as real
    // gaps between wings so bankProfile sees precisely these same spans.
    const side=Math.sign(x),rise=Math.max(2.1,h-base);
    const run=(block+2*row+(side>0?1:0))%4;
    const level=k=>base+k*rise;
    sections.splice(1);
    if(zone==="old port"){
      const n=row===0||run%2?3:2;
      for(let j=0;j<n;j++){
        const station=l*((j+.5)/n-.5);
        const crest=level(.55+.13*((block+j)%4));
        const width=w*(.93-.03*(j%2));
        place("box",base,crest,width,.99*l/n,0,station);
        // Narrow clerestories join the warehouse roofs along the quay.
        place("box",crest,crest+Math.min(2.5,.18*rise),w*.22,.91*l/n,side*.12*w,station);
      }
    }else if(zone==="business"){
      const step=.21+.035*run,deck=level(step),rear=side*.355*w;
      // Open centre. Two lower side wings tie the street bar to the rear tower.
      place("box",base,level(.87+.04*run),.26*w,.96*l,rear);
      place("box",base,deck,.19*w,.96*l,-side*.392*w);
      for(const k of [-1,1]){
        const high=level(k<0?.48+.045*run:.70-.061*run);
        place("box",base,high,.51*w,.245*l,-side*.036*w,k*.357*l);
      }
      place("box",level(.87+.04*run),level(1.03),w*.225,l*.67,rear,.04*l*(run-1));
    }else{
      const cap=level(.71+.074*run);
      place("box",base,cap,.236*w,.952*l,side*.358*w);
      for(const k of [-1,1]){
        const depth=k<0?.18+.018*run:.244-.011*run;
        const length=k<0?.69-.047*run:.49+.052*run;
        const station=k*(.477-.5*depth)*l;
        const wing=level(k<0?.57:.4);
        place("box",base,wing,length*w,depth*l,side*(.238-length*.5)*w,station);
        place("box",wing,wing+.11*rise,length*.66*w,depth*.89*l,side*(.235-length*.33)*w,station);
      }
    }
  }
  if(regional==="districts"&&!landmark){
    const use=districtUse(lot),side=Math.sign(x),code=(row+3*block+(x>0?1:4))%5;
    // The ground frontage remains in register with the door and kerb plan.
    sections.splice(1);
    if(lot.blockShape&&lot.districtCuts){
      const sign=code%2?1:-1;
      if(use==="tower"){
        const top=103+code*14+row*10;
        if((row+block)%2===0){
          place("round",base,top,w*.76,l*.77,.068*w*side);
          place("round",top,top+4.6,w*.57,l*.6,.068*w*side);
          place("round",top+4.6,top+9,w*.27,l*.28,.068*w*side);
        }else{
          place("box",base,top,w*.37,l*.71,.228*w*side,.118*l*sign);
          place("box",base,top*.73,w*.389,l*.52,-.161*w*side,-.16*l*sign);
          place("box",top,top+6.8,w*.21,l*.61,.239*w*side,.115*l*sign);
        }
      }else if(use==="warehouse"){
        const top=base+7.4+code*1.41+row*.67;
        place("box",base,top,w*.94,l*.93);
        for(const k of [-1,1])place("box",top,top+1.6+(k+1)*.51,w*.16,l*.78,k*w*.26);
      }else if(use==="court"){
        const top=base+12+row*4+code*4.3;
        const outer=code===1||code===4;
        place(outer?"round":"box",base,top,.49*w,.76*l,side*w*.232,sign*.08*l);
        place("box",base,base+.46*(top-base),.45*w,.32*l,-.241*side*w,-.315*sign*l);
        if(!outer)place("box",top,top+2.2,.31*w,.42*l,side*w*.267,sign*.13*l);
      }else{
        const top=base+5.8+1.73*row+code;
        place("box",base,top,.38*w,.92*l,.286*side*w);
        place(code%2?"round":"box",base,base+.74*(top-base),.53*w,.38*l,-.19*side*w,-.26*sign*l);
        if(code!==3)place("box",base,base+.55*(top-base),.38*w,.25*l,-.12*side*w,.317*sign*l);
      }
      return {form,sections,landmark};
    }
    if(lot.blockShape){
      // Keep the surveyed plinth. Above it, each wing bears on the plinth
      // or on the long span below. Open courts look towards the water.
      const hand=code%2?1:-1;
      if(use==="warehouse"){
        const roof=base+6+code*1.32+row*1.5;
        place("box",base,roof,w*.93,l*.96);
        place("box",roof,roof+2.1,w*.42,l*.84,.08*w*side);
        place("box",roof+2.1,roof+3.15,w*.11,l*.83,.177*w*side);
      }else if(use==="tower"){
        const peak=Math.min(211,109+16*code+row*12);
        place("box",base,peak,w*.47,l*.78,w*.16*side,.062*l*hand);
        place("box",base,peak*.68,w*.29,l*.47,-.233*w*side,-.18*l*hand);
      }else if(use==="court"){
        const height=base+14+code*4+row*3;
        place("box",base,height,.35*w,.93*l,.299*w*side);
        place("box",base,base+10+row*3,.57*w,.31*l,-.169*w*side,.294*l*hand);
        if(row%2===0)place("box",base,base+5,.57*w,.23*l,-.169*w*side,-.34*l*hand);
      }else{
        const roof=base+4.8+1.28*row+code*1.68;
        place("box",base,roof,.27*w,.94*l,.33*w*side);
        place("box",base,base+.62*(roof-base),.65*w,.25*l,-.133*w*side,.34*l*hand);
        if(code!==1)place("box",base,base+.85*(roof-base),.58*w,.24*l,-.101*w*side,-.34*l*hand);
      }
      return {form,sections,landmark};
    }
    if(use==="warehouse"){
      const n=row===0?3:2,depth=l/n;
      for(let j=0;j<n;j++){
        const at=-l*.5+depth*(j+.5),rise=base+3.6+1.65*((code+j)%4)+row*1.4;
        place("box",base,rise,.95*w,depth*.96,0,at);
        place("box",rise,rise+1.85,.59*w,depth*.64,.11*side*w,at-.15*depth);
        place("box",rise+1.85,rise+2.61,.37*w,depth*.21,.18*side*w,at-.33*depth);
      }
    }else if(use==="tower"){
      const high=Math.min(218,117+14*code+row*9),plinth=base+13+row*2;
      const off=w*side*(.026+.021*code);
      place("box",base,plinth,w*.94,l*.94);
      place("box",plinth,high*.65,w*.68,l*.79,off);
      place("box",high*.65,high*.9,w*.53,l*.67,off,w*.04);
      place("box",high*.9,high,w*.43,l*.38,off,l*.14);
      place("box",high*.9,high*.96,w*.43,l*.21,off,-l*.166);
    }else if(use==="court"){
      const shoulder=base+12+code*3+row*2.45;
      const tall=shoulder+6+3*row+2*code;
      place("box",base,tall,.32*w,.96*l,.32*side*w);
      for(const k of [-1,1]){
        const cap=shoulder+(k<0?3:-4);
        place("box",base,cap,.62*w,.245*l,-.15*side*w,.356*k*l);
        place("box",cap,cap+3.7,.43*w,.188*l,-.056*side*w,.356*k*l);
      }
      if(row>0&&code%2)place("box",base,base+6,.14*w,.467*l,-.39*side*w);
    }else{
      const rise=(3.3+.57*code+row*.45)*(block>=16?.71:1);
      for(let j=0;j<3;j++){
        const width=.95-j*.24;
        place("box",base+j*rise,base+(j+1)*rise,width*w,(.91-j*.09)*l,
          side*j*.113*w,(code%2?1:-1)*.034*j*l);
      }
    }
  }
  return {form,sections,landmark};
}
// Intersect the view ray from the window with a unit interior. Window cell
// IDs anchor the furnishing and light choices to the building during flight.
export const roomShader=`
  vec3 roomLight(vec2 cell,vec2 p,vec3 ray,vec2 key){
    float seed=fract(sin(dot(cell+floor(key),vec2(14.31,71.23)))*24935.);
    vec3 dir=vec3(ray.xy,max(abs(ray.z),.035));
    vec2 travel=(step(vec2(0.),dir.xy)-p)/(dir.xy+mix(vec2(-.0001),vec2(.0001),step(vec2(0.),dir.xy)));
    float back=(.52+.64*seed)/dir.z;
    if(inhabited)back*=buildingUse<.5?.81:buildingUse<1.5?1.49:1.07;
    float hit=min(back,min(travel.x,travel.y));
    vec3 q=vec3(p,0.)+dir*hit;
    float wall=step(back,min(travel.x,travel.y));
    float ceiling=smoothstep(.95,1.,q.y);
    float floorShade=.23+.77*smoothstep(.0,.38,q.y);
    float lamp=step(.68,seed);
    vec3 tone=mix(vec3(1.,.54,.23),vec3(.56,.78,1.),step(.89,seed));
    float blind=smoothstep(.55+.42*seed,.6+.42*seed,p.y)*step(.47,seed);
    float cabinet=step(.76,q.x)*step(q.y,.49)*wall;
    if(inhabited){
      float floorSeed=fract(sin(dot(key+cell.y,vec2(.17,.444)))*443.2);
      float office=1.-step(.48,abs(buildingUse-1.));
      lamp=step(mix(.56,.78,office),.63*seed+.37*floorSeed);
      float shade=office>.5?.17+.61*floorSeed:.43+.51*seed;
      blind=smoothstep(shade,shade+.048,p.y)*step(.28,seed);
      tone=mix(vec3(1.,.53,.24),vec3(.71,.84,1.),office*.83+.12*seed);
      float mullion=1.-smoothstep(.01,.043,abs(q.x-.5));
      cabinet=max(cabinet,.63*office*mullion*wall);
      if(closeGlass){
        float bay=fract(sin(dot(floor(key)+vec2(floor(cell.x/3.),cell.y),vec2(42.13,8.7)))*1761.);
        float occupancy=.54*floorSeed+.32*bay+.14*seed;
        lamp=step(mix(.53,.47,office),occupancy);
        float shadeTop=.29+.55*bay+.09*floorSeed;
        blind=smoothstep(shadeTop,shadeTop+.043,p.y)*step(.23,floorSeed);
        cabinet=max(cabinet,wall*step(q.y,.33)*step(.48,fract(q.x*3.+bay)));
        tone*=mix(vec3(.93,.94,1.1),vec3(1.08,1.,.84),floorSeed);
      }
    }
    return tone*(.07+lamp*.91)*mix(.37,.76,wall)*floorShade*(1.-cabinet*.68)*(1.-blind*.82)
      +lamp*ceiling*vec3(.42,.327,.218);
  }
`;
// Select a finish per parcel, independent of the section or the view ray.
export function finishId(zone,tone){
  if(!Number.isFinite(tone)||tone<0||tone>1)throw RangeError("Invalid finish");
  if(zone==="business")return tone<.74?2:1;
  if(zone==="old port")return tone<.78?0:1;
  return tone<.36?3:1;
}
export const facingShader=`
  uniform bool clad,modules,deepBays,frontFinish;
  varying float skin;
  vec3 finishWall(vec3 world,vec2 key,vec3 n,vec2 grid,out float rough){
    float u=dot(world.xz,vec2(n.z,-n.x));
    float brick=1.-step(.5,skin),metal=1.-step(.49,abs(skin-2.));
    float ceramic=step(2.5,skin);
    vec2 pitch=mix(vec2(2.65,1.22),vec2(.51,.241),brick);
    pitch=mix(pitch,vec2(.69,3.4),metal);
    vec2 tile=vec2(u,world.y)/pitch;
    if(modules){
      // Whole construction courses per bay keep joints registered at corners and over curves.
      vec2 repeat=mix(vec2(2.,3.),vec2(7.,14.),brick);
      repeat=mix(repeat,vec2(5.,1.),metal);
      repeat=mix(repeat,vec2(4.,4.),ceramic);
      tile=grid*repeat;
      u=grid.x*3.4;
    }
    tile.x+=.5*brick*mod(floor(tile.y),2.);
    float variation=fract(sin(dot(floor(tile)+key,vec2(8.93,17.13)))*1572.);
    vec2 joint=abs(fract(tile)-.5),fw=min(fwidth(tile),vec2(.5));
    vec2 seam=smoothstep(.47-fw,.5+fw,joint);
    float lod=1.-smoothstep(.24,.88,length(fw));
    float grout=max(seam.x,seam.y)*lod;
    float wash=(.63+.37*smoothstep(1.,14.,world.y))*(.9+.1*cos(u*1.53+sin(u*.91)));
    vec3 base=mix(vec3(.63,.53,.38),vec3(.42,.119,.061),brick);
    base=mix(base,vec3(.15,.242,.31),metal);
    base=mix(base,vec3(.79,.78,.65),ceramic);
    rough=mix(.81,.29,metal)-.24*ceramic+.06*(variation-.5)*lod;
    if(modules){
      vec2 q=fract(grid);
      float course=min(q.x,1.-q.x);
      float corner=1.-smoothstep(.015,.145,course);
      float runoff=exp(-21.*abs(course-.143))*(1.-smoothstep(.33,.94,q.y));
      float pores=fract(sin(dot(floor(tile*3.),vec2(9.48,52.3)))*537.);
      float salts=.19*(1.-smoothstep(2.7,8.4,world.y))*(.44+.56*pores);
      wash*=1.-(.245*corner+.31*runoff)*(.4+.6*lod)*(1.-.51*metal);
      base=mix(base,vec3(.62,.61,.53),salts);
      base*=1.+(.19*pores-.095)*lod;
      rough=clamp(rough+.17*runoff+.11*corner-.15*metal*(1.-grout),.12,.96);
    }
    return base*wash*(1.+.38*(variation-.5)*lod)*mix(1.,.46+.94*brick,grout);
  }
`;
// Match the two UV axes used by the box window material.
export function wallGrid(w,l,shape="box"){
  if(![w,l].every(x=>Number.isFinite(x)&&x>0))throw RangeError("Wall dimensions");
  const bays=span=>Math.max(1,Math.round(span/3.4));
  const front=bays(w),flank=bays(l);
  if(shape==="box")return {front,flank,arc:[],wrap:0};
  // Match the actual edges of CylinderGeometry. One integer wrap closes the seam.
  const steps=shape==="taper"?8:20;
  const arc=[0],r=shape==="taper"?.395:.5;
  for(let j=1;j<=steps;j++){
    const a=2*Math.PI*(j-1)/steps,b=2*Math.PI*j/steps;
    arc.push(arc[j-1]+r*Math.hypot(w*(Math.sin(b)-Math.sin(a)),l*(Math.cos(b)-Math.cos(a))));
  }
  const length=arc[steps],wrap=bays(length);
  return {front,flank,wrap,arc:arc.map(x=>x/length*wrap)};
}
// Locate the exact edge of the 20-sided facade at each registered pane.
// Box dimensions follow the horizontal tangent, vertical and outward normal.
export function marinaEntry(part){
  if(part.shape!=="box"||part.h<2.7||part.l<4.5)return {piers:[],rails:[],glass:[]};
  const {x,z,w,h,y}=part,base=y-h/2,side=Math.sign(x);
  const face=x-side*w*.5,door=Math.min(h-.39,2.57);
  const piers=[],rails=[],glass=[];
  // A sheltered double entrance on the quay side of the podium, 1.08 m
  // behind the fascia. Keep the sill within a step of the pavement.
  for(const sign of [-1,1]){
    rails.push([face-side*.62,base+.5*door,z+sign*1.54,1.31,door,.29]);
    glass.push([face-side*.13,base+.5*door,z+sign*.67,.16,door-.06,1.27]);
    piers.push([face-side*.24,base+1.14,z+sign*.17,.082,.64,.065]);
  }
  rails.push([face-side*.72,base+door+.15,z,1.57,.30,3.71]);
  piers.push([face-side*.18,base+.5*door,z,.11,door,.074]);
  return {piers,rails,glass};
}
export function roundReveals(part){
  const {w,l,h,x,y,z}=part,{arc,wrap}=wallGrid(w,l,"round");
  if(![h,x,y,z].every(Number.isFinite)||h<=0)throw RangeError("Invalid curved facade");
  const rails=[],piers=[],offsets=[];
  const steps=arc.length-1,tau=Math.PI*2;
  for(let k=0,i=0;k<wrap;k++){
    while(i<steps-1&&k>arc[i+1])i++;
    const a=i*tau/steps,b=(i+1)*tau/steps;
    const dx=w*.5*(Math.sin(b)-Math.sin(a)),dz=l*.5*(Math.cos(b)-Math.cos(a));
    const s=(k-arc[i])/(arc[i+1]-arc[i]);
    const yaw=Math.atan2(-dz,dx),nx=Math.sin(yaw),nz=Math.cos(yaw);
    const u=x+w*.5*Math.sin(a)+s*dx,v=z+l*.5*Math.cos(a)+s*dz;
    offsets.push([u,v]);
    piers.push([u+nx*.34,y,v+nz*.34,.19,h,.88,0,null,{yaw}]);
  }
  const floors=Math.max(1,Math.floor(h*.284)),pitch=h/floors;
  for(let i=0;i<steps;i++){
    const a=tau*i/steps,b=tau*(i+1)/steps;
    const dx=w*.5*(Math.sin(b)-Math.sin(a)),dz=l*.5*(Math.cos(b)-Math.cos(a));
    const yaw=Math.atan2(-dz,dx),nx=Math.sin(yaw),nz=Math.cos(yaw);
    const u=x+w*.5*Math.sin(a)+dx*.5,v=z+l*.5*Math.cos(a)+dz*.5;
    for(let j=0;j<floors;j++)rails.push([u+nx*.31,y-.5*h+pitch*(j+.19),v+nz*.31,
      Math.hypot(dx,dz)+.25,.21,.93,0,null,{yaw}]);
  }
  return {piers,rails,offsets};
}
export function plantRoom(lot,part){
  const {x,z,w,l,y,h}=part,base=y+h/2+.31;
  const plant=[],grilles=[];
  // Keep pitched roofs and landmark supports clear. Fit even the narrowest wings.
  if(lot.zone==="old port"||part.shape!=="box"||Math.min(w,l)<5)return {plant,grilles};
  const width=Math.min(3.6,w*.32),depth=Math.min(5,l*.39);
  const scale=lot.zone==="business"?1:.65;
  for(const side of [-1,1]){
    const cx=x+side*w*.24;
    plant.push([cx,base+.11,z,width+.36,.22,depth+.38],
      [cx,base+.22+scale,z,width,scale*2,depth]);
    for(let i=-2;i<=2;i++)grilles.push([cx,base+.26+2*scale,z+depth*i*.18,width*.82,.08,depth*.083]);
  }
  return {plant,grilles};
}
// Project real returns around nearby flat glazing. Curved walls retain their measured wrap.
// The glazing stays on the wall grid. Build depth outwards around it so
// neither the projection of a room nor the old collision envelope moves.
// Keep machinery on the supporting roof. No mast is placed on a landmark.
export function roofPlant(lot){
  const {sections,landmark}=skyline(lot,"districts");
  if(landmark||lot.row>2)return [];
  const items=[],side=Math.sign(lot.x),use=districtUse(lot);
  for(const p of sections.slice(1)){
    const {x,y,z,w,h,l}=p;
    if(p.shape!=="box"||w<9||l<8||h<3)continue;
    const roof=y+h/2;
    if(use==="warehouse"){
      if(w<.8*lot.w)continue;
      // Group vents on the uncovered shoulder of each shed.
      for(let j=-1;j<=1;j++){
        const u=x-side*w*.261,t=z+j*.238*l;
        items.push([u,roof+.64,t,1.05,1.28,1.09],[u,roof+1.37,t,1.43,.18,1.52]);
      }
    }else if(use==="court"||use==="tower"){
      if(l<14||w<13)continue;
      const u=x-side*w*.419,t=z+l*.34;
      items.push([u,roof+.71,t,1.64,1.42,2.87]);
      for(let j=0;j<4;j++)items.push([u,roof+1.52,t-.96+.64*j,1.71,.21,.31]);
    }else if(use==="terrace"){
      items.push([x-side*w*.428,roof+.22,z,.62,.44,.64*l]);
    }
  }
  return items;
}
export function roofServices(lot){
  const roofs=[],{sections,landmark}=skyline(lot,"districts");
  if(landmark||lot.row>2||lot.zone==="old port")return roofs;
  const p=sections.reduce((a,b)=>a.y+a.h/2>b.y+b.h/2?a:b);
  const {x,z,w,l}=p,top=p.y+p.h/2;
  if(w<5.8||l<5.5)return roofs;
  // Opposite the existing plant enclosure, clear of the perimeter flashing.
  const n=l>11?3:2;
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)*.5)*Math.min(2.15,(w-1.6)/n),run=z-.26*l;
    const width=Math.min(1.89,(w-1.9)/n),depth=Math.min(.23*l,2.14);
    roofs.push([u,top+.14,run,width,.28,depth],[u,top+.72,run,width*.86,.88,depth*.84],
      [u,top+1.22,run,width,.12,depth],[u,top+1.32,run,width*.58,.08,depth*.67]);
  }
  return roofs;
}
// Metal office fins wrap the two corners, deep brick piers and terrace
// returns cast real shadows. Keep staging on the existing whole-lot boundary.
export function cornerReturns(lot){
  const spans=[],side=Math.sign(lot.x);
  if(lot.row>1)return spans;
  for(const p of skyline(lot,"districts").sections){
    if(p.shape!=="box"||p.h<4.6||p.l<6||p.w<4.1)continue;
    const edge=p.x-side*p.w/2,zone=lot.zone;
    const thick=zone==="old port"?.61:zone==="marina"?.37:.155;
    const shade=zone==="marina"?1.27:zone==="business"?.52:.83;
    const depth=Math.min(shade,Math.abs(edge)-54.28);
    if(depth<.23)continue;
    for(const sign of [-1,1]){
      const end=p.z+sign*(p.l-thick)*.5;
      spans.push([edge-side*depth/2,p.y,end,depth,p.h,thick]);
      spans.push([edge+side*p.w*.23,p.y,end+sign*thick*.87,p.w*.46,p.h,thick]);
    }
    const count=wallGrid(p.w,p.l).flank;
    for(let j=1;j<count;j+=zone==="business"?2:3){
      const z=p.z+(j/count-.5)*p.l;
      spans.push([edge-side*depth*.32,p.y,z,.64*depth,p.h,thick*.68]);
    }
  }
  return spans;
}
// Deep head and sill reveals at the canal-facing rooms. Share the
// structural pitch with the window grid and stop outside the clear channel.
export function insetRooms(lot){
  const rows=[],side=Math.sign(lot.x);
  if(lot.row!==0)return rows;
  for(const p of skyline(lot,"districts").sections){
    if(p.shape!=="box"||p.h<4.4||p.l<7)continue;
    const count=Math.max(1,Math.floor(p.h*.284)),step=p.h/count;
    const edge=p.x-side*p.w*.5,flank=wallGrid(p.w,p.l).flank;
    const pitch=p.l/flank,span=lot.zone==="business"?3:2;
    for(let floor=0;floor<count;floor++)for(let i=0;i+span<=flank;i+=span){
      if((floor+i+lot.block)%3===0)continue;
      const depth=Math.min(Math.abs(edge)-54.2,lot.zone==="marina"?.83:lot.zone==="business"?.39:.55);
      if(depth<.12)continue;
      const bottom=p.y-p.h*.5+step*floor,z=p.z-p.l*.5+(i+span*.5)*pitch;
      const width=span*pitch-.19;
      rows.push([edge-side*depth*.5,bottom+step-.14,z,depth,.22,width],
        [edge-side*depth*.31,bottom+.19,z,depth*.62,.16,width]);
    }
  }
  return rows;
}
export function bayReturns(lot){
  const piers=[],balconies=[],metal=[];
  const side=Math.sign(lot.x);
  if(lot.row>1)return {piers,balconies,metal};
  for(const p of skyline(lot,"districts").sections){
    if(p.shape!=="box"||p.h<3.6||p.l<4.2)continue;
    const edge=p.x-side*.5*p.w,{flank}=wallGrid(p.w,p.l);
    const floors=Math.max(1,Math.floor(p.h*.284)),step=p.h/floors;
    const bottom=p.y-p.h*.5,pitch=p.l/flank;
    const depth=Math.min(Math.abs(edge)-54.15,lot.zone==="marina"?1.92:lot.zone==="business"?.77:1.04);
    if(depth<.35)continue;
    const local=(x,y,z,w,h,l)=>[edge-side*x,bottom+y,p.z+z,w,h,l];
    if(lot.zone==="old port"){
      for(let i=0;i<=flank;i+=2)piers.push(local(.49*depth,p.h/2,p.l*(i/flank-.5),depth,p.h,.37));
      for(let i=1;i<floors;i++)metal.push(local(.44*depth,i*step,0,depth*.92,.19,p.l));
    }else if(lot.zone==="business"){
      for(let j=1;j<floors;j+=2){
        metal.push(local(.5*depth,j*step-.08,0,depth,.16,p.l));
        metal.push(local(.95*depth,j*step+.04,0,.09,.24,p.l));
      }
    }else{
      for(let i=0;i<floors;i++){
        const y=i*step+.22,z=(lot.block+i)%2===0?-.18:.18;
        const len=Math.min(.59*p.l,3*pitch);
        balconies.push(local(.48*depth,y,z*p.l,depth,.23,len));
        metal.push(local(.96*depth,y+1.08,z*p.l,.07,.08,len));
        for(const dx of [-1,0,1])metal.push(local(.96*depth,y+.57,z*p.l+dx*len*.49,.07,.97,.07));
      }
    }
  }
  return {piers,balconies,metal};
}
export function revealSet(lot,regional="signature"){
  const fins=[],stone=[],guards=[],service=[];
  if(lot.row>1)return {fins,stone,guards,service};
  const side=Math.sign(lot.x);
  for(const {shape,x,y,z,w,h,l} of skyline(lot,regional).sections){
    if(shape!=="box")continue;
    const edge=x-side*w*.5,{front,flank}=wallGrid(w,l),floors=Math.max(1,Math.floor(h*.284));
    const bottom=y-h*.5,pitch=h/floors;
    if(lot.zone==="business"){
      for(let j=0;j<=flank;j++)fins.push([edge-side*.58,y,z+l*(j/flank-.5),1.03,h,.142]);
      for(let j=0;j<=front;j++)fins.push([x+w*(j/front-.5),y,z+l*.5+.46,.14,h,.86]);
    }
    for(let f=0;f<floors;f++){
      const level=bottom+pitch*f;
      if(lot.zone==="old port"){
        for(let j=0;j<flank;j++){
          const station=z+l*((j+.5)/flank-.5);
          stone.push([edge-side*.31,level+pitch*.184,station,.81,.19,l/flank*.84],
            [edge-side*.27,level+pitch*.828,station,.62,.26,l/flank*.89]);
        }
      }else if(lot.zone==="marina"&&f%3===1&&f<floors-1){
        const width=1.37+.68*lot.tone;
        for(const offset of [-.28,.18])guards.push([edge-side*width*.48,level+.66,z+l*offset,width*.86,1.31,.19]);
      }
      if(f&&f%6===0&&lot.zone==="business"){
        for(let j=0;j<4;j++)service.push([edge-side*.36,level+.27+j*.29,z,.75,.135,l]);
      }
    }
  }
  return {fins,stone,guards,service};
}
export function envelope(lot,measured=false,regional=false,modules=false){
  const posts=[],ledges=[],soffits=[],plant=[];
  const {sections}=skyline(lot,regional);
  const roofHeight=Math.max(...sections.map(p=>p.y+p.h/2));
  const side=Math.sign(lot.x);
  for(const part of sections){
    if(part.shape!=="box"||lot.row>1)continue;
    const {x,y,z,w,h,l}=part,edge=x-side*w*.5;
    const cols=Math.max(1,Math.floor(w*.296)),floors=Math.max(1,Math.floor(h*.284));
    const deep=lot.zone!=="business"&&lot.row===0;
    if(measured===true){
      const grid=wallGrid(w,l);
      for(const face of [-1,1]){
        for(let i=0;i<=grid.flank;i++)
          posts.push([x+face*(w*.5+.21),y,z+(i/grid.flank-.5)*l,.56,h,.29]);
        for(let i=0;i<=grid.front;i++)
          posts.push([x+(i/grid.front-.5)*w,y,z+face*(l*.5+.15),.29,h,.44]);
      }
    }else for(let i=0;i<=cols;i++){
      const q=i/cols-.5;
      posts.push([edge-side*.21,y,z+q*l,.56,h,.29]);
      if(lot.row===0)posts.push([x+q*w,y,z+l/2+.15,.29,h,.44]);
    }
    for(let i=1;i<=floors;i++){
      const v=y-h/2+i*h/floors;
      const balcony=deep&&i%3===1&&(!modules||i<floors);
      const ledge=balcony?(modules?1.37+.68*lot.tone:1.64):.64;
      ledges.push([edge-side*ledge*.43,v,z,ledge,.24,l+.41]);
      soffits.push([edge-side*ledge*.4,v-.184,z,.86*ledge,.13,l]);
      if(lot.row===0)ledges.push([x,v,z+l*.5+.27,w+.6,.26,.76]);
      if(modules&&ledge>1){
        // Continuous balustrade with uprights attached to the slab.
        const rail=edge-side*(ledge*.90);
        posts.push([rail,v+1.14,z,.11,.11,l]);
        const rails=wallGrid(w,l).flank;
        for(let j=0;j<=rails;j++)posts.push([rail,v+.59,z+l*(j/rails-.5),.086,1.09,.086]);
        for(const s of [-1,1])posts.push([edge-side*ledge*.45,v+1.14,z+s*l*.5,ledge*.9,.11,.11]);
      }else if(ledge>1)posts.push([edge-side*1.42,v+.81,z,.1,.12,l]);
    }
    if(y+h/2>=(regional?roofHeight-.04:lot.h+2.61)){
      if(modules){
        if(!skyline(lot,regional).landmark){
          const kit=plantRoom(lot,part);
          plant.push(...kit.plant);soffits.push(...kit.grilles);
        }
        continue;
      }
      const top=y+h*.5;
      plant.push([x,top+1.36,z,w*.33,2.34,l*.37]);
      for(let i=-1;i<=1;i++){
        plant.push([x+w*.265,top+.94,z+l*.19*i,2.42,1.49,l*.144]);
        soffits.push([x+w*.265,top+1.73,z+l*.19*i,2.02,.17,l*.11]);
      }
    }
  }
  return {posts,ledges,soffits,plant};
}
// Orthographic height strips for the first two rows on each bank.
// Build the caps directly on district support slabs. Preserve the three
// navigation marks and the open plots. Returned spans also feed the port map.
export function portCrests(lot){
  const {sections,landmark}=skyline(lot,"districts");
  if(landmark)return [];
  const parts=[],use=districtUse(lot);
  const top=p=>p.y+p.h/2;
  const plate=sections.reduce((a,b)=>top(a)>top(b)?a:b);
  const side=Math.sign(lot.x),code=(lot.block+3*lot.row+(side>0?2:0))%5;
  function add(p,w,h,l,x,z,shape="box"){
    const part={shape,x:p.x+x,y:top(p)+h/2,z:p.z+z,w,h,l};
    parts.push(part);return part;
  }
  if(use==="warehouse"){
    // Long daylight monitors with alternating sloped shoulders.
    for(const p of sections.filter(v=>v.w>.89*lot.w&&v.h>3&&v!==sections[0])){
      for(const k of [-1,1])add(p,.14*p.w,1.8+.34*code,.85*p.l,k*.398*p.w,.01*p.l);
      add(p,.11*p.w,4.6+.4*code,.12*p.l,-side*.39*p.w,.28*p.l);
    }
  }else if(use==="tower"){
    const core=add(plate,plate.w*.76,9+4.6*code,.71*plate.l,side*.096*plate.w,-.09*plate.l,code%2?"round":"box");
    add(core,.57*core.w,3.3+code*1.9,.5*core.l,0,.05*core.l,"round");
  }else if(use==="court"){
    const roof=add(plate,.84*plate.w,3.4+1.7*code,.57*plate.l,0,(code%2?1:-1)*.176*plate.l);
    add(roof,roof.w*.54,2.5+code*.69,.79*roof.l,side*roof.w*.15,0);
  }else{
    // Open pergolas frame the gaps between terraces.
    for(const p of sections.filter((v,i)=>i>=1&&i<=3)){
      const height=2.31+.26*code;
      for(const k of [-1,1])for(const j of [-1,1])
        add(p,.38,height,.38,k*p.w*.38,j*p.l*.34);
      parts.push({shape:"box",x:p.x,y:top(p)+height+.15,z:p.z,w:.87*p.w,h:.3,l:.77*p.l});
    }
  }
  return parts;
}
export function bankProfile(lots,blocks,half,regional=false,depth=2,crests=false){
  if(!Number.isInteger(depth)||depth<1||depth>5)throw RangeError("Invalid bank depth");
  const width=blocks*64,pixels=new Uint8Array(width*2*depth*4);
  for(const lot of lots){
    if(lot.row===undefined||lot.row>=depth)continue;
    const row=(lot.x<0?0:depth)+lot.row;
    for(const {x,y,z,h,l,w} of skyline(lot,regional).sections.concat(crests?portCrests(lot):[])){
      const start=Math.max(0,Math.ceil((-z-l*.5-292)*64/56));
      const end=Math.min(width,Math.ceil((-z+l*.5-292)*64/56));
      for(let u=start;u<end;u++){
        const at=(row*width+u)*4;
        const height=Math.min(255,Math.round((y+h*.5)*.78));
        if(pixels[at]>=height)continue;
        pixels[at]=height;
        pixels[at+1]=Math.round(lot.tone*255);
        pixels[at+2]=Math.round(Math.max(0,Math.abs(x)-w/2-half));
        pixels[at+3]=255;
      }
    }
  }
  return {width,pixels};
}
// Use the same stations as the rendered waterfront. Empty slots remain zero
// at bridges, lamp posts and gaps in the planting plan.
export function reflectedTrees(season=false,pockets=false){
  const map=new Float32Array(98*2*4);
  for(const side of [-1,1])for(const [x,z,h] of streetPlan(side).trees){
    const j=Math.round((-z-300)/10.1);
    const site=season?quaySeason(x,z,pockets):null;
    if(site&&!site.present)continue;
    map.set([x,z,(1.12*h+1.23)*(site?.scale??1),1+(site?.warmth??0)],4*(j+(side>0?98:0)));
  }
  return map;
}
export const quayReflection=`
  uniform bool neighbours,inhabited,closeGlass,streetCars;
  uniform int glassView;
  uniform vec4 traffic[46],launches[6];
  uniform sampler2D treeAtlas;
  uniform bool movingGlass,streetTrees,portActive,suiteLights,baySections;
  float streetHit(vec3 offset,vec3 radius,vec3 invRay){
    vec3 a=offset*invRay,b=radius*abs(invRay);
    vec3 lo=a-b,hi=a+b;
    float start=max(max(lo.x,lo.y),lo.z);
    return start>.05&&start<min(min(hi.x,hi.y),hi.z)?start:1e4;
  }
  // Analytic reflections of sill returns and moving roofs, fading into the bank atlas.
  vec3 shortRay(vec3 p,vec3 r,vec3 sky,vec2 local,float range){
    float fade=1.-smoothstep(92.,213.,range);
    if(fade<=0.)return sky;
    float hood=smoothstep(.74,.98,local.y)*smoothstep(.04,.46,r.y);
    vec3 value=mix(sky,vec3(.043,.059,.071),.81*hood);
    if(!movingGlass&&streetCars&&r.y<-.045&&p.y<47.){
      float t=(4.17-p.y)/r.y;
      vec2 hit=p.xz+t*r.xz;
      if(t>.02&&t<157.&&abs(abs(hit.x)-64.)<3.3){
        for(int j=0;j<46;j++){
          vec4 car=traffic[j];
          vec2 delta=abs(hit-car.xy);
          float weight=1.-smoothstep(.75,1.06,max(delta.x/1.02,delta.y/2.1));
          vec3 paint=car.z<.5?vec3(.49,.061,.027):car.z<1.5?vec3(.05,.102,.18):
            car.z<2.5?vec3(.64,.63,.56):vec3(.61,.37,.083);
          value=mix(value,paint,weight*(1.-smoothstep(72.,157.,t)));
        }
      }
    }
    if(movingGlass&&glassView!=3&&portActive&&abs(r.x)>.06&&r.y<.13&&p.y<68.){
      float bank=sign(p.x);
      float nearest=156.;
      vec3 invRay=mix(vec3(-1.),vec3(1.),step(vec3(0.),r))/max(abs(r),vec3(.000001));
      if(streetCars){
        float k=(bank*64.+1.89-p.x)/r.x;
        vec3 check=p+k*r;
        if(k>0.&&abs(check.y-3.54)<.82+abs(r.y/r.x)){
          for(int j=0;j<46;j++){
            vec4 car=traffic[j];
            if(bank*car.x<0.||abs(check.z-car.y)>2.16+abs(r.z/r.x))continue;
            vec3 centre=vec3(car.x,3.31,car.y);
            float body=streetHit(centre-p,vec3(1.,.46,2.1),invRay);
            float cabin=streetHit(centre-p+vec3(0.,.61,.12*bank),vec3(.835,.31,1.245),invRay);
            float hit=min(body,cabin);
            if(hit<nearest){
              vec3 ink=car.z<.5?vec3(.49,.061,.027):car.z<1.5?vec3(.05,.102,.18):
                car.z<2.5?vec3(.64,.63,.56):vec3(.61,.37,.083);
              value=cabin<body?vec3(.009,.019,.031):ink;nearest=hit;
            }
          }
        }
      }
      if(streetTrees){
        float t=(bank*56.95-p.x)/r.x;
        vec3 q=p+t*r;
        int slot=int(floor((-q.z-300.)/10.1+.5));
        if(t>.05&&t<nearest&&q.y<16.&&slot>=0&&slot<98){
          vec4 tree=texelFetch(treeAtlas,ivec2(slot,bank>0.?1:0),0);
          if(tree.w>.5){
            t=(tree.x-p.x)/r.x;q=p+r*t;
            vec2 canopy=(q.yz-vec2(2.69+.62*tree.z,tree.y))/tree.z;
            float silhouette=1.-smoothstep(.86,1.,length(canopy*vec2(2.4,3.1)));
            if(t>.05&&t<nearest&&silhouette>.02){
              vec3 tint=mix(vec3(.032,.107,.057),vec3(.165,.064,.021),clamp(tree.w-1.,0.,1.));
              value=mix(value,tint,.93*silhouette);nearest=t;
            }
          }
        }
      }
      for(int j=0;j<6;j++){
        vec4 launch=launches[j];
        vec3 centre=vec3(launch.x,launch.z,launch.y);
        float hull=streetHit(centre-p,vec3(1.575,.54,4.7),invRay);
        float cabin=streetHit(centre-p+vec3(0.,1.17,launch.w),vec3(1.315,.74,2.3),invRay);
        float cap=streetHit(centre-p+vec3(0.,2.,launch.w),vec3(1.385,.11,2.45),invRay);
        float hit=min(hull,min(cabin,cap));
        if(hit<nearest){
          nearest=hit;
          value=hit==hull?vec3(.76,.82,.72):hit==cabin?vec3(.011,.048,.087):vec3(.94,.51,.18);
        }
      }
      if(nearest<156.)value=mix(value,sky,smoothstep(101.,156.,nearest));
    }
    return mix(sky,value,fade);
  }
  varying float buildingUse;
  uniform sampler2D bankAtlas;
  uniform vec2 riverSize;
  vec3 districtRay(vec3 origin,vec3 ray,vec3 sky){
    if(origin.x*ray.x>=0.||abs(ray.x)<.075)return sky;
    float bank=sign(ray.x);
    int rows=inhabited?5:2;
    for(int i=0;i<5;i++){
      if(i>=rows)break;
      float stepX=riverSize.x+21.+float(i)*49.;
      float t=(bank*stepX-origin.x)/ray.x;
      vec3 hit=origin+ray*t;
      float u=(-hit.z-292.)/riverSize.y;
      if(u<=0.||u>=1.)continue;
      float row=(bank>0.?.5:0.)+(float(i)+.5)/float(rows*2);
      vec4 sampleLot=texture2D(bankAtlas,vec2(u,row));
      if(inhabited){
        // Intersect the actual front setback, then sample the corrected station.
        float setback=sampleLot.a>.5?sampleLot.b*255.:21.+49.*float(i);
        float corrected=(bank*(riverSize.x+setback)-origin.x)/ray.x;
        float at=(-origin.z-ray.z*corrected-292.)/riverSize.y;
        if(at<=0.||at>=1.||corrected<=.01)continue;
        sampleLot=texture2D(bankAtlas,vec2(at,row));
      }
      if(sampleLot.a<.5)continue;
      hit+=ray*(bank*(sampleLot.b*255.+riverSize.x-stepX)/ray.x);
      float yMax=sampleLot.r*255./.78;
      float head=1.-smoothstep(yMax-1.,yMax+.5,hit.y);
      if(head<=.0)continue;
      vec3 reflected=mix(vec3(.049,.078,.099),vec3(.235,.232,.217),sampleLot.g);
      float floors=smoothstep(.1,.29,abs(fract(hit.y*.284)-.5));
      reflected*=.54+.46*floors;
      if(inhabited){
        float pilaster=smoothstep(.35,.49,abs(fract(hit.z/3.4)-.5));
        reflected*=mix(vec3(.86,.94,1.04),vec3(1.38,.95,.64),sampleLot.g);
        reflected*=1.-.33*pilaster;
        reflected=mix(reflected,sky,clamp(.00061*t+.053*float(i),.0,.54));
      }
      float frameLimit=1.;
      if(suiteLights){
        float end=min(u,1.-u)*riverSize.y;
        frameLimit=smoothstep(0.,18.,end)*smoothstep(.075,.24,abs(ray.x));
      }
      return mix(sky,reflected,head*frameLimit*.92*exp(-t*.00074));
    }
    return sky;
  }
`;
export function crossing(index,z,half=54){
  if(!Number.isInteger(index)||index<0||!Number.isFinite(z)||half<15)throw RangeError("Bridge location");
  const frame=[],cables=[],foot=half-12,style=index%3;
  const beam=(x,y,u,v,at,depth)=>cables.push([(x+u)/2,(y+v)/2,at,Math.hypot(u-x,v-y),depth,depth,Math.atan2(v-y,u-x)]);
  for(const s of [-1,1]){
    frame.push([s*foot,2.3,z,4,9.4,4]);
    for(const face of [-1,1]){
      const at=z+face*4.93;
      if(style===0){
        for(let i=0;i<12;i++){
          const a=i/12,b=(i+1)/12;
          const lift=t=>7.15+10.85*(1-t*t);
          beam(s*foot*a,lift(a),s*foot*b,lift(b),at,.75);
          if(i&&i%2===0)beam(s*foot*a,7.1,s*foot*a,lift(a),at,.21);
        }
      }else if(style===1){
        frame.push([s*foot,18.2,at,1.85,22.4,1.5]);
        for(let i=1;i<=6;i++)beam(s*foot,28.8,s*foot*(1-i/7),7.18,at,.235);
      }else{
        beam(0,11.8,s*foot,11.8,at,.59);
        for(let i=0;i<7;i++)beam(s*foot*i/7,i%2?11.8:7.1,s*foot*(i+1)/7,i%2?7.1:11.8,at,.4);
      }
    }
  }
  return {frame,cables};
}
// Keep the building edge and its attached details in the same distance
// band. A cutoff through individual pieces can remove half a window grid.
export function facadeStations(rows,groups,key){
  const owners=new Map();
  for(const {lot,parts} of groups){
    const near=lot.z+.5*lot.l;
    for(const row of parts[key]||[])owners.set(row,near);
  }
  const stations=Float32Array.from(rows,row=>owners.get(row));
  if(!stations.every(Number.isFinite))throw Error("Unassigned facade part");
  return stations;
}
function wholeFronts(T,rows,groups,key,regional,mesh,original){
  if(regional!=="yards"&&regional!=="blocks"&&regional!=="courts"&&regional!=="districts")return null;
  const stations=facadeStations(rows,groups,key);
  // These batches share a uniform finish. Keep the original matrix slots
  // in their stable order and copy the selected runs into the same buffer.
  if(mesh.instanceColor)throw Error("Expected a single facade finish");
  // Stage one spare interval on each side of the snapped selection.
  // All parts of a building use one station and a common screen threshold.
  const coord=new T.InstancedBufferAttribute(new Float32Array(stations.length),1);
  const band={value:new T.Vector3()};
  if(regional==="blocks"||(regional==="courts"||regional==="districts")){
    mesh.geometry.setAttribute("frontStation",coord);
    mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
    mesh.material.onBeforeCompile=mesh.customDepthMaterial.onBeforeCompile=shader=>{
      shader.uniforms.frontLimits=band;
      shader.vertexShader="attribute float frontStation; uniform vec3 frontLimits; varying float supply;\n"+
        shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          supply=mix(1.,smoothstep(0.,31.,frontStation-frontLimits.x)*
            (1.-smoothstep(0.,18.,frontStation-frontLimits.y)),frontLimits.z);`);
      shader.fragmentShader="varying float supply;\n"+shader.fragmentShader.replace("#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
        float screenCut=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
        if(supply<=screenCut)discard;`);
    };
  }
  const apply=(z,reach,blend)=>{
    let count=0;
    for(let i=0;i<stations.length;i++){
      const at=stations[i];
      if(at<z-reach-(blend?9:0)||at>z+125+(blend?26:0))continue;
      coord.setX(count,at);
      for(let k=0;k<16;k++)mesh.instanceMatrix.array[count*16+k]=original[i*16+k];
      count++;
    }
    mesh.count=count;mesh.instanceMatrix.needsUpdate=true;coord.needsUpdate=true;
  };
  apply.transition=(z,reach,enable)=>{
    const blend=(regional==="blocks"||(regional==="courts"||regional==="districts"))&&!!enable;
    band.value.set(z-Math.min(1e6,reach),z+125,blend?1:0);
    return blend;
  };
  return apply;
}

export function harbour(T,{seed=73,half=54,blocks=18,districts=false}={}){
  const {lots,squares}=districts?districtPlan(seed,half,blocks):{lots:parcels(seed,half,blocks),squares:[]};
  const root=new T.Group(),buildings=new T.Group(),roads=new T.Group(),bridges=new T.Group();
  root.add(buildings,roads,bridges);
  const pose=new T.Object3D(),items=[],trim=[],streets=[],marks=[],deck=[],cable=[];
  function batch(parent,rows,color,metalness=.12,geometry=new T.BoxGeometry()){
    const material=new T.MeshStandardMaterial({color,roughness:.34,metalness});
    const mesh=new T.InstancedMesh(geometry,material,rows.length);
    rows.forEach(([x,y,z,w,h,d,r=0,tint,turn],i)=>{
      pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.set(0,turn?.yaw??0,r);pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
      if(tint)mesh.setColorAt(i,tint);
    });
    parent.add(mesh);return mesh;
  }
  const base=[];
  for(const side of [-1,1]){
    const z=-292-blocks*28;
    base.push([side*(half+141),.1,z,282,5,blocks*56]);
    for(let i=0;i<=5;i++)streets.push([side*(half+10+i*49),2.66,z,9,.06,blocks*56]);
    for(let i=0;i<=blocks;i++)streets.push([side*(half+134),2.67,-292-i*56,263,.08,11]);
    for(let i=0;i<blocks*7;i++)marks.push([side*(half+10),2.73,-294-i*8,.31,.06,4]);
  }
  for(const {x,z,w,l,h,tone} of lots){
    const tint=new T.Color().setHSL(.56+.083*tone,.23,.23+.4*tone);
    items.push([x,2.65+h*.5,z,w,h,l,0,tint]);
    trim.push([x,h+2.8,z,w+1,1,l+1],[x,h+4.8,z,w*.53,4,l*.48]);
    if(h>85)trim.push([x,h+13,z,1,19,1]);
  }
  if(squares.length){
    const walks=[],planters=[],seats=[];
    for(const {x,z} of squares){
      walks.push([x,2.71,z,36,.12,39]);
      for(const side of [-1,1]){
        planters.push([x+side*10,3,z,11,.62,28]);
        for(let j=-1;j<=1;j++)seats.push([x+side*3.3,3.13,z+10*j,1.2,.92,5]);
      }
    }
    batch(buildings,walks,0xc4ad91);batch(buildings,planters,0x516a39);batch(buildings,seats,0x926847);
  }
  const mass=batch(buildings,items,0xffffff,.32);
  const clad={value:false},neighbours={value:false};
  const {width,pixels}=bankProfile(lots,blocks,half);
  const profile=new T.DataTexture(pixels,width,4);
  profile.needsUpdate=true;
  const revised=new T.DataTexture(bankProfile(lots,blocks,half,true).pixels,width,4);
  revised.needsUpdate=true;
  const fullCity=new T.DataTexture(bankProfile(lots,blocks,half,true,5).pixels,width,10);
  fullCity.needsUpdate=true;
  const harbourMap=new T.DataTexture(bankProfile(lots,blocks,half,"signature",5).pixels,width,10);
  const frontageMap=new T.DataTexture(bankProfile(lots,blocks,half,"signature").pixels,width,4);
  const plotMap=districts?new T.DataTexture(bankProfile(lots,blocks,half,"plots",5).pixels,width,10):null;
  const plotQuay=districts?new T.DataTexture(bankProfile(lots,blocks,half,"plots").pixels,width,4):null;
  if(districts)plotMap.needsUpdate=plotQuay.needsUpdate=true;
  const yardMap=districts?new T.DataTexture(bankProfile(lots,blocks,half,"yards",5).pixels,width,10):null;
  const yardQuay=districts?new T.DataTexture(bankProfile(lots,blocks,half,"yards").pixels,width,4):null;
  if(districts)yardMap.needsUpdate=yardQuay.needsUpdate=true;
  const blockMap=districts?new T.DataTexture(bankProfile(lots,blocks,half,"blocks",5).pixels,width,10):null;
  const blockQuay=districts?new T.DataTexture(bankProfile(lots,blocks,half,"blocks").pixels,width,4):null;
  if(districts)blockMap.needsUpdate=blockQuay.needsUpdate=true;
  const courtMap=districts?new T.DataTexture(bankProfile(lots,blocks,half,"courts",5).pixels,width,10):null;
  const courtQuay=districts?new T.DataTexture(bankProfile(lots,blocks,half,"courts").pixels,width,4):null;
  if(districts)courtMap.needsUpdate=courtQuay.needsUpdate=true;
  const newBlocks=lots.map(lot=>({...lot,blockShape:true}));
  const crestProfile=(depth,parcels=lots,roof=true)=>{
    if(!districts)return null;
    const map=new T.DataTexture(bankProfile(parcels,blocks,half,"districts",depth,roof).pixels,width,depth*2);
    map.needsUpdate=true;return map;
  };
  const mixedLots=newBlocks.map(lot=>({...lot,districtCuts:true}));
  const mixedMaps=[false,true].flatMap(roof=>[2,5].map(depth=>crestProfile(depth,mixedLots,roof)));
  const streetMaps=[false,true].flatMap(roof=>[2,5].map(depth=>crestProfile(depth,newBlocks,roof)));
  const crownMap=crestProfile(5),crownQuay=crestProfile(2);
  const districtMap=districts?new T.DataTexture(bankProfile(lots,blocks,half,"districts",5).pixels,width,10):null;
  const districtQuay=districts?new T.DataTexture(bankProfile(lots,blocks,half,"districts").pixels,width,4):null;
  if(districts)districtMap.needsUpdate=districtQuay.needsUpdate=true;
  const beaconMap=new T.DataTexture(bankProfile(lots,blocks,half,"beacon",5).pixels,width,10);
  const quayMap=new T.DataTexture(bankProfile(lots,blocks,half,"beacon").pixels,width,4);
  beaconMap.needsUpdate=quayMap.needsUpdate=harbourMap.needsUpdate=frontageMap.needsUpdate=true;
  const glassView={value:0},closeGlass={value:false},streetCars={value:false};
  const movingGlass={value:false},streetTrees={value:false},portActive={value:false};
  const treeMaps=[reflectedTrees(),reflectedTrees(true),reflectedTrees(true,true)];
  const treeAtlas={value:new T.DataTexture(treeMaps[0],98,2,T.RGBAFormat,T.FloatType)};
  treeAtlas.value.needsUpdate=true;
  const launches={value:Array.from({length:6},()=>new T.Vector4())};
  const traffic={value:Array.from({length:46},()=>new T.Vector4())};
  const occupied={value:false},activeProfile={value:profile};
  mass.geometry.setAttribute("useCode",new T.InstancedBufferAttribute(new Float32Array(items.length),1));
  mass.geometry.setAttribute("finishType",new T.InstancedBufferAttribute(new Float32Array(items.length),1));
  const recessView={value:false},viewOffset={value:0};
  const facadeMetres={value:1.45},minPixels={value:1};
  const floorLife={value:false},roomGroups={value:false},wallFinish={value:false},bayDepth={value:false},returns={value:false};
  const baySections={value:false},suiteLights={value:false},skinWear={value:false},frontFinish={value:false},deepBays={value:false},modules={value:false},measured={value:false},arcRows=[new Float32Array(21)];
  const table={value:null};
  mass.geometry.setAttribute("wallCount",new T.InstancedBufferAttribute(new Float32Array(items.length*4),4));
  const lit={value:true},facade={value:false},rooms={value:false};
  mass.material.onBeforeCompile=shader=>{
    shader.uniforms.inhabited=occupied;shader.uniforms.modules=modules;shader.uniforms.useBays=measured;shader.uniforms.arcTable=table;
    shader.uniforms.suiteLights=suiteLights;shader.uniforms.baySections=baySections;
    shader.uniforms.recessView=recessView;shader.uniforms.viewOffset=viewOffset;
    shader.uniforms.facadeMetres=facadeMetres;shader.uniforms.minPixels=minPixels;
    shader.uniforms.floorLife=floorLife;shader.uniforms.roomGroups=roomGroups;shader.uniforms.wallFinish=wallFinish;shader.uniforms.bayDepth=bayDepth;shader.uniforms.cornerBays=returns;
    shader.uniforms.skinWear=skinWear;
    shader.uniforms.frontFinish=frontFinish;shader.uniforms.deepBays=deepBays;
    Object.assign(shader.uniforms,{glassView,closeGlass,streetCars,traffic,movingGlass,portActive,streetTrees,treeAtlas,launches});
    shader.uniforms.neighbours=neighbours;
    shader.uniforms.riverSize={value:[half,blocks*56]};
    shader.uniforms.bankAtlas=activeProfile;
    shader.uniforms.clad=clad;shader.uniforms.roomDepth=rooms;shader.uniforms.windowsOn=lit;shader.uniforms.facade=facade;
    shader.vertexShader="attribute float useCode;varying float buildingUse;uniform bool useBays;uniform highp sampler2D arcTable;attribute vec4 wallCount;attribute float finishType;varying float skin;varying vec2 roomUV;varying vec3 tower;varying vec2 blockKey;\n"+shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nbuildingUse=useCode;skin=finishType;roomUV=uv*max(vec2(1.),floor(vec2(length(instanceMatrix[0].xyz)*.296,length(instanceMatrix[1].xyz)*.284)));if(useBays){if(wallCount.z>0.){int column=int(round(uv.x*wallCount.z/3.));roomUV.x=texelFetch(arcTable,ivec2(column,int(wallCount.w)),0).r;}else roomUV.x=uv.x*(abs(normal.x)>.5?wallCount.y:wallCount.x);}tower=(instanceMatrix*vec4(position,1.)).xyz;blockKey=instanceMatrix[3].xz;");
    shader.fragmentShader="uniform bool floorLife,roomGroups,cornerBays,bayDepth;uniform bool recessView;uniform float viewOffset;uniform float facadeMetres,minPixels;uniform bool wallFinish;uniform bool skinWear;\n"+quayReflection+facingShader+roomShader+"varying vec2 roomUV;uniform bool roomDepth,windowsOn,facade;varying vec3 tower;varying vec2 blockKey;\n"+shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if(windowsOn&&roomDepth&&abs((normal*mat3(viewMatrix)).y)<.85){
        vec3 eye=normalize(vViewPosition)*mat3(viewMatrix);
        vec3 wn=normalize(normal*mat3(viewMatrix));
        vec3 sideAxis=normalize(cross(vec3(0.,1.,0.),wn));
        vec3 roomRay=vec3(-dot(eye,sideAxis),-eye.y,dot(eye,wn));
        vec2 local=fract(roomUV),border=min(local,1.-local);
        vec2 filterSize=min(vec2(.29),max(fwidth(roomUV),vec2(.007)));
        vec2 edge=smoothstep(vec2(.022,.065)-filterSize,vec2(.047,.10)+filterSize,border);
        float pane=edge.x*edge.y;
        float fade=1.-smoothstep(.16,.72,max(filterSize.x,filterSize.y)*2.4);
        vec3 r=reflect(-eye,wn);
        if(recessView){
          // Vary reflected direction by a small panel tilt. Keep local
          // coordinates and the grouped lights fixed to the physical bay.
          float pitch=.018*sin(dot(floor(blockKey),vec2(.62,.81))+floor(roomUV.x*.33));
          vec3 glazing=normalize(wn+sideAxis*(pitch+viewOffset)+vec3(0.,pitch*.47,0.));
          r=reflect(-eye,glazing);
        }
        float facing=max(dot(eye,wn),0.);
        float fresnel=.13+.78*pow(1.-min(facing,1.),4.);
        float glint=pow(max(0.,dot(r,normalize(vec3(.18,.25,-1.)))),130.);
        vec3 sky=mix(vec3(.89,.51,.32),vec3(.12,.34,.69),smoothstep(.0,.75,r.y));
        sky=mix(vec3(.064,.116,.158),sky,smoothstep(-.26,.1,r.y+.0018*tower.y));
        sky+=vec3(3.,1.76,.71)*glint;
        vec3 interior=roomLight(floor(roomUV),local,roomRay,blockKey);
        float finishRough=.64;
        if(clad){
          vec3 base=finishWall(tower,blockKey,wn,roomUV,finishRough);
          vec2 inset=skin<.5?vec2(.162,.18):skin<1.5?vec2(.095,.134):
            skin<2.5?vec2(.029,.067):vec2(.105,.15);
          vec2 opening=smoothstep(inset-filterSize,inset+filterSize,border);
          pane=opening.x*opening.y;
          if(deepBays){
            float distanceFade=1.-smoothstep(92.,261.,length(vViewPosition));
            vec2 recess=roomRay.xy/max(.22,facing)*(skin<.5?.091:skin<1.5?.06:.038);
            vec2 farEdge=min(local+recess,1.-local-recess);
            vec2 well=smoothstep(inset-filterSize,inset+filterSize,farEdge);
            float back=well.x*well.y;
            float serviceBand=step(5.,mod(floor(roomUV.y),6.))*step(.5,buildingUse)*(1.-step(1.5,buildingUse));
            float occlusion=pane*(1.-back)*distanceFade;
            base*=1.-occlusion*.58;
            pane*=mix(1.,back*(1.-.74*serviceBand),distanceFade);
            finishRough=clamp(finishRough+.18*occlusion,.11,.96);
          }
          diffuseColor.rgb=base;
          metalnessFactor=mix(skin>1.5&&skin<2.5?.67:.028,.19,pane);
          sky*=skin>1.5&&skin<2.5?vec3(.83,1.,1.13):vec3(1.07,.91,.77);
        }
        if(neighbours){
          vec2 cell=floor(roomUV);
          float blindKey=fract(sin(dot(cell+blockKey,vec2(76.2,14.8)))*1224.);
          if(closeGlass)blindKey=fract(sin(dot(vec2(floor(cell.x/3.),cell.y)+floor(blockKey),vec2(42.13,8.7)))*1761.);
          if(movingGlass){
            float groupSize=buildingUse<.5?2.:buildingUse<1.5?5.:3.;
            vec2 room=vec2(floor(cell.x/groupSize),cell.y);
            blindKey=fract(sin(dot(room+floor(blockKey),vec2(27.31,66.47)))*7945.);
            float occupiedRoom=step(buildingUse<.5?.63:buildingUse<1.5?.35:.54,blindKey);
            interior*=mix(vec3(.36,.48,.59),vec3(1.48,1.08,.79),occupiedRoom);
          }
          float slat=smoothstep(.52,.91,fract(8.*local.y+blindKey));
          float shades=smoothstep(.61,.64,blindKey)*smoothstep(.34,.38,local.y)*fade;
          vec3 drape=mix(vec3(.052,.061,.064),vec3(.252,.198,.13),slat);
          interior=mix(.68*interior,drape,shades);
          if(inhabited){
            float skyBand=smoothstep(-.09,.16,r.y);
            sky=mix(vec3(.07,.115,.145),sky,skyBand);
            sky=mix(sky,vec3(.96,.63,.36),.21*exp(-17.*abs(r.y)));
          }
          sky=districtRay(tower,r,sky);
          if(closeGlass)sky=shortRay(tower,r,sky,local,length(vViewPosition));
          fresnel=.32+.59*pow(1.-clamp(facing,0.,1.),3.);
          if(inhabited){
            float coating=buildingUse<.5?.119:buildingUse<1.5?.265:.174;
            fresnel=coating+(.89-coating)*pow(1.-clamp(facing,0.,1.),4.);
          }
          roughnessFactor=mix(roughnessFactor,.102+.084*blindKey,pane);
        }
        // Keep the measured grid. Select a construction system per parcel,
        // then carry it through bays, reflected sky, spandrels and service floors.
        if(clad&&frontFinish){
          float brick=1.-step(.5,skin);
          float office=step(.5,buildingUse)*(1.-step(1.5,buildingUse));
          float curtain=office*step(1.5,skin);
          float enamel=step(2.5,skin);
          float bayAge=.5+.5*sin(dot(blockKey,vec2(.091,.057)));
          vec3 sandstone=mix(vec3(.35,.19,.105),vec3(.64,.47,.32),bayAge);
          vec3 masonry=mix(sandstone,vec3(.48,.118,.046),brick);
          masonry=mix(masonry,vec3(.67,.66,.53),enamel);
          vec3 alloy=mix(vec3(.042,.098,.139),vec3(.14,.235,.34),bayAge);
          float dirt=(1.-smoothstep(2.,14.,tower.y))*(.12+.14*bayAge);
          vec3 wall=mix(masonry,alloy,curtain)*(1.-dirt);
          diffuseColor.rgb=mix(diffuseColor.rgb,wall,.64);
          float header=1.-smoothstep(.09-filterSize.y,.16+filterSize.y,border.y);
          float jamb=1.-smoothstep(.09-filterSize.x,.145+filterSize.x,border.x);
          float frame=max(header,jamb);
          float solid=clamp(.54*brick+.27*(1.-curtain)+.24*office*(1.-curtain),0.,.88);
          pane=mix(pane,pane*(1.-frame*.95),solid);
          pane=mix(pane,pane*(1.-.25*header),curtain);
          finishRough=mix(mix(.71,.89,brick),.32,curtain);
          metalnessFactor=mix(mix(.035,.76,curtain),.075,pane);
          fresnel=mix(fresnel,.4+.51*pow(1.-clamp(facing,0.,1.),4.),curtain);
          sky*=mix(vec3(1.04,.91,.81),vec3(.49,.88,1.32),curtain);
          interior*=mix(vec3(1.22,.97,.74),vec3(.47,.61,.74),curtain);
          roughnessFactor=mix(roughnessFactor,.084+.074*bayAge,pane*curtain);
          if(skinWear){
            // Resolve narrow joints and sill runoff in the measured bay grid.
            float localDetail=1.-smoothstep(.048,.32,max(filterSize.x,filterSize.y));
            float mullion=1.-smoothstep(.021,.056,border.x);
            float joint=1.-smoothstep(.018,.048,border.y);
            float ledge=1.-smoothstep(.0,.1,abs(local.y-.19));
            float runoff=pow(max(0.,sin(roomUV.x*12.566+bayAge*3.3)),8.);
            runoff*=smoothstep(.48,.96,local.y)*(.55+.45*sin(tower.y+blockKey.x));
            float stained=runoff*localDetail*(1.-curtain)+.23*dirt;
            float line=localDetail*max(mullion,joint);
            float headerWall=smoothstep(.55,.88,local.y)*header;
            vec3 concrete=mix(vec3(.23,.215,.18),vec3(.41,.39,.34),bayAge);
            vec3 clay=mix(vec3(.155,.053,.029),vec3(.36,.137,.067),bayAge);
            vec3 shell=mix(concrete,clay,max(brick,office*(1.-curtain)));
            vec3 trim=mix(vec3(.16,.185,.21),vec3(.055,.092,.128),bayAge);
            shell=mix(shell,trim,curtain);
            float contact=1.-smoothstep(2.65,8.4,tower.y);
            shell*=1.-.52*stained-.29*contact-.25*headerWall;
            diffuseColor.rgb=mix(diffuseColor.rgb,shell,.68);
            diffuseColor.rgb=mix(diffuseColor.rgb,trim,.72*line);
            float stepSlope=(.074*sign(local.x-.5)*mullion+.016*sin(roomUV.x*17.));
            float ridge=(.13*sign(local.y-.5)*joint+.075*ledge);
            vec3 bump=sideAxis*stepSlope+vec3(0.,ridge,0.);
            normal=normalize(normal+mat3(viewMatrix)*bump*localDetail*(1.-pane));
            float solidRough=mix(.69+.17*brick+.06*stained,.27+.08*bayAge,curtain);
            finishRough=mix(solidRough,.22+.13*bayAge,line);
            metalnessFactor=mix(mix(.025,.78,max(curtain,line)),.035,pane);
            roughnessFactor=mix(.176+.061*bayAge,.067+.047*bayAge,curtain);
            sky*=mix(vec3(.88,.81,.74),vec3(.68,.98,1.19),curtain);
          }
        }
        if(suiteLights&&deepBays){
          // Stable grouping across floors. A night office can span multiple
          // structural bays. Blinds and return walls remain inside each opening.
          vec2 cell=floor(roomUV);
          float office=step(.5,buildingUse)*(1.-step(1.5,buildingUse));
          float rowKey=fract(sin(dot(vec3(floor(blockKey),cell.y),vec3(.89,1.2,7.81)))*1943.);
          float width=mix(1.+floor(rowKey*2.8),2.+floor(rowKey*4.),office);
          float suite=floor((cell.x+floor(rowKey*2.))/width);
          float key=fract(sin(suite*21.78+cell.y*48.314+dot(floor(blockKey),vec2(.84,.13)))*671.);
          float use=step(.69-.21*office,key);
          float opened=mix(.14,.94,fract(1.71*key+rowKey));
          float shade=smoothstep(opened-filterSize.y,opened+filterSize.y,local.y);
          float widthInset=mix(.052,.22,rowKey)*(1.-.68*office);
          float depth=.12+.11*key;
          vec2 hit=local+roomRay.xy*depth/max(.22,facing);
          float jamb=smoothstep(widthInset-filterSize.x,widthInset+filterSize.x,min(hit.x,1.-hit.x));
          float reveal=smoothstep(.015-filterSize.y,.015+filterSize.y,min(hit.y,1.-hit.y));
          float nearFade=1.-smoothstep(92.,240.,length(vViewPosition));
          float gap=jamb*reveal,open=1.-.77*shade;
          float occlusion=mix(1.,.48+.52*gap,nearFade);
          pane*=occlusion;
          vec3 light=mix(vec3(1.31,.68,.27),vec3(.48,.69,1.01),step(.87,rowKey));
          float line=1.-smoothstep(.019,.095+filterSize.y,abs(hit.y-.73));
          vec3 glow=light*use*(.24+.73*line)*open;
          vec3 blinds=mix(vec3(.032,.041,.043),vec3(.15,.123,.103),key);
          interior=mix(interior,interior*(.32+.47*key)+glow,nearFade);
          interior=mix(interior,blinds,shade*.57*nearFade);
          sky*=mix(vec3(.86,.88,.94),vec3(1.04,1.03,.96),rowKey);
          fresnel=clamp(fresnel+.08*(key-.5)*nearFade,.08,.96);
          if(baySections){
            // The glass stays on the facade grid. Only interior rays travel
            // through the second reveal. A paired floor shares one light strip.
            float phase=fract(dot(floor(blockKey),vec2(.317,.193)));
            float pairId=floor((cell.y+floor(phase*2.))*.5);
            float rhythm=mix(2.,4.,office);
            float spanId=floor((cell.x+floor(phase*rhythm))/rhythm);
            float circuit=fract(sin(pairId*3.121+spanId*7.15+phase)*494.5);
            float recess=.045+.12*step(.58,circuit)+.061*office;
            vec2 rear=hit+roomRay.xy*recess/max(.22,facing);
            vec2 returnEdge=min(rear,1.-rear);
            vec2 well=smoothstep(vec2(.03)-filterSize,vec2(.074)+filterSize,returnEdge);
            float transom=1.-smoothstep(.017,.041+filterSize.y,abs(local.y-.73));
            float post=1.-smoothstep(.009,.026+filterSize.x,abs(local.x-.5));
            float slabShade=1.-smoothstep(.04,.29+filterSize.y,1.-local.y);
            float rail=max(transom*(.39+.55*office),post*(1.-.78*office));
            float detail=nearFade*(1.-smoothstep(.08,.24,max(filterSize.x,filterSize.y)));
            if(recessView){
              float industrial=1.-step(.5,buildingUse);
              float division=mix(.36,.65,phase)+.07*sin(spanId*1.73);
              float pillar=1.-smoothstep(.009,.025+filterSize.x,abs(local.x-division));
              float trans=1.-smoothstep(.018,.046+filterSize.y,abs(local.y-.69-.14*phase));
              rail=max(trans*(.18+.62*industrial),pillar*mix(.83,.32,office));
              float depth=.09+.16*circuit+.07*industrial;
              vec2 back=local+roomRay.xy*depth/max(.24,facing);
              float side=1.-smoothstep(-.075,.08,min(back.x,1.-back.x));
              float ceiling=smoothstep(.86,1.,back.y);
              float blind=smoothstep(.55,.67,circuit)*smoothstep(.29,.37,local.y-.32*phase);
              float service=step(6.,mod(cell.y+floor(phase*3.),7.))*office;
              vec3 trim=mix(vec3(.136,.082,.049),vec3(.075,.118,.147),office);
              vec3 passage=mix(interior,trim,side*.86);
              passage=mix(passage,vec3(.22,.183,.135),max(.72*ceiling,.87*blind));
              interior=mix(interior,passage*(1.-.81*service),detail);
              sky*=.89+.09*phase;
            }
            float windowLight=smoothstep(.49-.19*office,.63,circuit);
            vec3 lamp=mix(vec3(1.1,.66,.29),vec3(.62,.77,.93),office);
            vec3 litRoom=interior*(.29+.52*windowLight)+lamp*windowLight*open*(.14+.39*line);
            interior=mix(interior,mix(blinds*.47,litRoom,well.x*well.y),detail);
            pane*=1.-detail*rail*.92;
            diffuseColor.rgb*=1.-detail*(.34*slabShade+.17*rail);
            finishRough=mix(finishRough,.28,rail*detail);
            metalnessFactor=mix(metalnessFactor,.65,rail*detail);
            sky*=1.-detail*(.34*slabShade+.14*(1.-gap));
            // Roll off isolated solar peaks without flattening a lit room.
            sky=mix(sky,sky/(1.+.35*max(vec3(0.),sky-.76)),nearFade);
            fresnel=clamp(fresnel+.047*detail*(circuit-.48),.08,.91);
          }
        }
        if(wallFinish&&frontFinish&&clad){
          // Place the running bond between real slab lines. Each measured
          // floor contains a whole number of courses, including at its cap.
          float brick=1.-step(.5,skin),enamel=step(2.5,skin);
          float office=step(.5,buildingUse)*(1.-step(1.5,buildingUse));
          float run=dot(tower,sideAxis);
          float floorMetres=clamp(abs(dFdy(tower.y))/max(.0001,abs(dFdy(roomUV.y))),2.25,6.);
          float rows=floor(floorMetres/mix(.52,.095,brick)+.5);
          float vertical=local.y*rows;
          float horizontal=run/mix(facadeMetres,.285,brick)+.5*mod(floor(vertical),2.)*brick;
          vec2 joints=abs(fract(vec2(horizontal,vertical)+.5)-.5);
          vec2 size=vec2(fwidth(run)/mix(facadeMetres,.285,brick),filterSize.y*rows);
          float resolved=1.-smoothstep(.21,.85,max(size.x,size.y)*minPixels);
          vec2 mortar=1.-smoothstep(vec2(.011),vec2(.04)+size*.46,joints);
          float edge=resolved*max(mortar.x,mortar.y);
          float sillLine=smoothstep(.63,.99,local.y);
          float damp=pow(max(0.,sin(run*2.84+blockKey.y)+.19*sin(run*9.59)),4.);
          damp*=sillLine*clamp(1.-abs(local.x-.5)*1.9,0.,1.)*(1.-office);
          float flashing=1.-smoothstep(.014,.042+filterSize.y,abs(local.y-.15));
          float trim=max(flashing,1.-smoothstep(.02,.049+filterSize.x,border.x));
          float wall=(1.-pane)*(1.-.76*office);
          vec3 stock=mix(vec3(.35,.317,.269),vec3(.364,.115,.062),brick);
          stock=mix(stock,vec3(.41,.52,.565),enamel);
          diffuseColor.rgb=mix(diffuseColor.rgb,stock*(1.-.46*edge-.23*min(1.,damp)),wall*.74);
          float metal=trim*(1.-smoothstep(.045,.17,filterSize.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.098,.14,.16),metal*.78);
          finishRough=mix(mix(finishRough,.77+.13*brick,wall),.24,metal);
          metalnessFactor=mix(metalnessFactor,.81,metal);
        }
        if(bayDepth&&deepBays){
          float industrial=1.-step(.5,buildingUse);
          float apartments=step(1.5,buildingUse);
          float office=1.-industrial-apartments;
          float footprint=max(filterSize.x,filterSize.y)*minPixels;
          float visible=1.-smoothstep(.059,.32,footprint);
          float edge=1.-smoothstep(.028,.111+filterSize.x,border.x);
          float lintel=1.-smoothstep(.014,.29+filterSize.y,border.y);
          float reveal=clamp(.63*edge+.88*lintel,0.,1.)*visible;
          float keyTint=.89+.14*cos(dot(floor(blockKey),vec2(.11,.73)));
          vec3 pigment=industrial*vec3(.45,.155,.081)+apartments*vec3(.58,.52,.392)+office*vec3(.094,.17,.22);
          diffuseColor.rgb=mix(diffuseColor.rgb,pigment*keyTint,(1.-pane)*.59);
          diffuseColor.rgb*=1.-.47*reveal;
          finishRough=mix(finishRough,.86*industrial+.76*apartments+.35*office,.74*(1.-pane));
          roughnessFactor=mix(.32,roughnessFactor,visible);
          sky*=mix(vec3(.72,.85,.89),vec3(.99,.93,.82),apartments)*(1.-.41*reveal);
          fresnel*=1.-.35*(1.-visible);
          if(cornerBays){
            vec2 bay=floor(roomUV);
            float groupWidth=2.+mod(abs(floor(blockKey.x*.21)),3.);
            float row=floor(bay.y/(1.+industrial));
            float group=floor(bay.x/groupWidth);
            // Keep occupancy in the local wall grid as the eye moves.
            float occupiedRow=fract(sin(dot(vec2(row,group)+floor(blockKey),vec2(21.72,5.83)))*1275.2);
            float stile=mix(.036,.13,industrial)+.044*apartments;
            float frame=(1.-smoothstep(stile,stile+.055+filterSize.x,border.x))*visible;
            float hood=(1.-smoothstep(.09,.31+filterSize.y,border.y))*visible;
            float occlusion=max(frame,.69*hood);
            pane*=1.-.71*frame;
            diffuseColor.rgb=mix(diffuseColor.rgb,pigment*(.71+.16*keyTint),occlusion*.7);
            finishRough=mix(finishRough,.87-.59*office,occlusion);
            interior*=mix(vec3(.29,.35,.39),vec3(1.29,1.18,.98),smoothstep(.46,.67,occupiedRow));
            interior*=1.-occlusion*.72;
            sky*=1.-.54*occlusion;
            if(roomGroups){
              // Group shades by room, preserving the view-independent key.
              vec2 room=vec2(floor((bay.x+mod(row,2.))/groupWidth),row);
              float occupancyKey=fract(sin(dot(room+floor(blockKey),vec2(31.21,79.53)))*22317.);
              float head=.23+.63*occupancyKey;
              float shadeLine=smoothstep(head-.057,head+.057,local.y)*visible;
              float blind=shadeLine*(.52+.36*office);
              vec3 linen=mix(vec3(.083,.079,.073),vec3(.39,.31,.21),occupiedRow);
              interior=mix(interior,linen,blind);
              float slab=(1.-smoothstep(.06,.14+filterSize.y,border.y))*visible;
              pane*=1.-.87*slab;
              sky*=mix(vec3(.53,.68,.71),vec3(1.06,1.03,.92),occupancyKey)*(.94-.39*shadeLine);
              roughnessFactor=mix(roughnessFactor,.16+.27*shadeLine,visible);
              if(floorLife){
                // One service belt per stack. No eye or clock input to room lighting.
                float phase=mod(abs(floor(blockKey.x*.19+blockKey.y)),9.);
                float mechanical=1.-step(1.,mod(row+phase,10.+3.*apartments));
                float floorLight=fract(sin(dot(floor(blockKey)+vec2(row,phase),vec2(2.7,13.1)))*1482.4);
                float workday=smoothstep(.52,.67,.52*floorLight+.48*occupancyKey+.09*office-.08*apartments);
                float lit=workday*(1.-mechanical)*visible;
                vec3 ceiling=mix(vec3(.61,.31,.125),vec3(.44,.43,.34),office*.82);
                float bounce=mix(.36,1.,smoothstep(.04,.82,local.y))*(1.-.74*blind);
                interior*=mix(1.,mix(.61,.15,mechanical),visible);
                interior+=ceiling*lit*bounce*(1.-occlusion);
                sky*=1.-visible*.37*mechanical;
                roughnessFactor=mix(roughnessFactor,.54+.15*industrial,max(frame,mechanical*visible));
              }
            }
          }
          interior*=1.-.56*reveal;
        }
        vec3 sill=mix(vec3(.075,.092,.115),diffuseColor.rgb,.72);
        diffuseColor.rgb=mix(sill,vec3(.026,.064,.083),pane);
        roughnessFactor=mix(finishRough,neighbours?roughnessFactor:.148,pane);
        vec3 glassLight=sky*fresnel,roomFill=mix(vec3(.088,.077,.062),interior,fade)*(1.-fresnel);
        totalEmissiveRadiance+=pane*(glassView==1?roomFill:glassView==2?glassLight:glassLight+roomFill);
      }else if(windowsOn&&roomDepth){
        diffuseColor.rgb*=.77;
        if(wallFinish){
          vec2 line=abs(fract((tower.xz-blockKey)/vec2(3.6,1.2)+.5)-.5);
          float fade=1.-smoothstep(.16,.7,length(fwidth(tower.xz)));
          float gutter=(1.-smoothstep(.012,.076,min(line.x,line.y)))*fade;
          float damp=smoothstep(.12,.92,.5+.5*cos(tower.z*.47+blockKey.x));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.166,.166)*(.99-.28*gutter-.33*damp),.79);
          roughnessFactor=.77-.23*damp;
        }
      }else if(windowsOn&&facade){
        float key=fract(sin(dot(floor(blockKey+.5),vec2(13.14,61.3)))*3713.1);
        vec2 grid=vec2((tower.x+tower.z)*mix(.21,.418,key),tower.y*(.245+.096*key));
        vec2 uv=fract(grid);
        float room=fract(sin(dot(floor(grid),vec2(16.41,47.7)))*3957.);
        vec3 ray=normalize(vViewPosition);
        float side=pow(1.-max(0.,dot(normal,ray)),3.);
        float floorTint=fract(sin(floor(grid.y)*32.08+key)*7526.);
        vec2 border=min(uv,1.-uv);
        float visiblePane=smoothstep(.021,.095,border.x)*smoothstep(.049,.125,border.y);
        float pane=mix(visiblePane,.61,smoothstep(.35,1.07,length(fwidth(grid))));
        vec3 glass=mix(vec3(.045,.136,.212),vec3(.295,.344,.447),floorTint)*(.65+.7*key);
        diffuseColor.rgb=mix(diffuseColor.rgb*.6,glass,pane);
        float reflection=smoothstep(.06,.99,side+.0021*tower.y);
        totalEmissiveRadiance+=pane*reflection*mix(vec3(.23,.39,.56),vec3(.86,.51,.29),key);
        float openBlind=1.-smoothstep(.27+.59*room,.41+.59*room,uv.y+.08*ray.y);
        vec3 lamp=mix(vec3(1.1,.52,.19),vec3(.46,.81,1.),step(.81,key));
        totalEmissiveRadiance+=lamp*step(.84+.092*key,room)*pane*(.25+.71*openBlind);
      }else if(windowsOn){
        vec2 p=vec2((tower.x+tower.z)*.356,tower.y*.31);
        vec2 f=fract(p);
        float pane=step(.085,f.x)*step(.17,f.y)*step(f.y,.91);
        float light=fract(sin(dot(floor(p),vec2(17.35,64.23)))*925.47);
        totalEmissiveRadiance+=pane*step(.805,light)*vec3(.92,.44,.16)*(.5+light);
        diffuseColor.rgb*=mix(vec3(1.36),vec3(.23,.42,.64),pane);
        totalEmissiveRadiance+=vec3(.12,.17,.22)*pane*max(0.,normal.y+.5);
      }`).replace("#include <opaque_fragment>",`
        if(glassView==6)outgoingLight=diffuseColor.rgb;
        if(glassView==4)outgoingLight=vec3(roughnessFactor);
        if(glassView==5)outgoingLight=normalize(normal*mat3(viewMatrix))*.5+.5;
        #include <opaque_fragment>
      `);
  };
  batch(root,base,0x9b9b9d);const roof=batch(buildings,trim,0xb2bdca);
  const forms=new T.Group(),panes=[];buildings.add(forms);
  const originalLots=lots;
  if(districts)for(const key of [false,true,"signature","beacon","plots","yards","blocks","courts","districts","shaped","mixed"]){
    const regional=key==="shaped"||key==="mixed"?"districts":key;
    const lots=key==="mixed"?mixedLots:key==="shaped"?newBlocks:originalLots;
    const edition=new T.Group(),relief=new T.Group(),streetDetail=[],roofs=[],tiles=[];
    const roofRuns=[];
    forms.add(edition);edition.add(relief);
    let oldBands;
    const shapes={box:[],round:[],taper:[]},bands=[],caps=[],rims=[],masts=[];
    for(const lot of lots){
      const {form,sections,landmark}=skyline(lot,regional);
      if((regional==="beacon"||regional==="plots"||(regional==="yards"||regional==="blocks"||(regional==="courts"||regional==="districts")))&&landmark&&lot.zone==="business"){
        const {ribs,lantern}=signalGallery(sections[1]);
        batch(edition,ribs,0x985130,.57);
        const light=batch(edition,lantern,0xffbd69,.34);
        light.material.emissive.setHex(0xff9843);light.material.emissiveIntensity=.88;
      }
      if(regional==="signature"&&landmark&&lot.zone==="business"){
        const p=sections[1],y=p.y+.5*p.h;
        // A cantilevered signal gallery tied into the taller of the two towers.
        roofs.push([p.x,y+1.1,p.z,p.w*.7,2.2,p.l*.84],
          [p.x,y+7.1,p.z,3.6,12,3.6],[p.x,y+13.4,p.z,p.w*.94,.9,p.l*.84]);
      }
      const finish=new T.Color().setHSL([.55,.066,.59,.52,.103][form],.12+.18*lot.tone,.28+.33*lot.tone);
      for(const part of sections){
        const {shape,x,y,z,w,h,l}=part;
        shapes[shape].push([x,y,z,w,h,l,0,finish,finishId(lot.zone,lot.tone),["old port","business","marina"].indexOf(lot.zone)]);
        const top=y+h/2;
        if(shape==="box"){
          caps.push([x,top,z,w+.45,.62,l+.45]);
          if(lot.row===0&&form!==2)for(let j=4;j<h;j+=4.1)bands.push([x,y-h/2+j,z,w+1.8,.39,l+1.8]);
        }else if(shape==="round"&&lot.row<2){
          for(let j=3.5;j<h;j+=3.9)rims.push([x,y-h/2+j,z,w+2.5,.48,l+2.5]);
        }
      }
      if(regional){
        const p=sections.reduce((a,b)=>a.y+a.h/2>b.y+b.h/2?a:b);
        const {x,z,w,l}=p,top=p.y+p.h/2;
        if((regional==="courts"||regional==="districts")&&lot.row<3&&!landmark&&p.shape==="box"&&lot.zone!=="old port"){
          // Seat parapets, flashing and an occasional plant enclosure on the highest occupied slab.
          for(const k of [-1,1]){
            roofRuns.push([x+k*(w-.29)*.5,top+.24,z,.28,.48,l],
              [x,top+.24,z+k*(l-.29)*.5,w-.56,.48,.28]);
          }
          if(w>6&&l>7&&(lot.block+lot.row)%3===0){
            roofRuns.push([x,top+.76,z+.13*l,w*.46,1.52,l*.35],
              [x,top+1.59,z+.13*l,w*.51,.14,l*.38]);
          }
        }
        if(lot.zone==="old port"){
          // Paired pitched ridges made of two seated planes per roof.
          const angle=Math.atan2(2.2,w*.5);
          for(const side of [-1,1])tiles.push([x+side*w*.25,top+1.17,z,Math.hypot(w/2,2.2)+.19,.36,l+.28,-side*angle]);
          if(landmark)roofs.push([x,top+8,z,5.8,15,5.8],[x,top+17,z,7.5,4,7.5],[x,top+20,z,3.1,2.1,3.1]);
        }else if((regional==="beacon"||regional==="plots"||(regional==="yards"||regional==="blocks"||(regional==="courts"||regional==="districts")))&&landmark&&lot.zone==="business"){
          // Gallery already built directly over the load-bearing tower.
        }else if(landmark&&lot.zone==="business"){
          for(const side of [-1,1])roofs.push([x+side*w*.28,top+11,z,2,22,2.1]);
          roofs.push([x,top+20,z,w*.56,1.22,1.84]);
        }else if(landmark){
          roofs.push([x,top+5,z,3,10,3],[x,top+10,z,w*.71,1.2,l*.62],[x,top+14,z,1.2,8,1.2]);
        }
      }else if(landmark){
        const {x,z,h,w,l}=lot;
        masts.push([x,h+16,z,1.7,25,1.7],[x,h+7,z,w*.34,8,l*.34]);
      }
    }
    const profiles={box:new T.BoxGeometry(),round:new T.CylinderGeometry(.5,.5,1,20),taper:new T.CylinderGeometry(.29,.5,1,8)};
    for(const shape in profiles){
      if(shape!=="box"){
        const uv=profiles[shape].attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*3);
      }
      const section=batch(edition,shapes[shape],0xffffff,.32,profiles[shape]);
      section.geometry.setAttribute("useCode",new T.InstancedBufferAttribute(Float32Array.from(shapes[shape],r=>r[9]),1));
      const ids=Float32Array.from(shapes[shape],row=>row[8]);
      const counts=shapes[shape].flatMap(row=>{
        const g=wallGrid(row[3],row[5],shape);
        if(!g.arc.length)return [g.front,g.flank,0,0];
        const samples=new Float32Array(21);samples.set(g.arc);
        const index=arcRows.push(samples)-1;
        return [g.front,g.flank,g.arc.length-1,index];
      });
      section.geometry.setAttribute("wallCount",new T.InstancedBufferAttribute(new Float32Array(counts),4));
      section.geometry.setAttribute("finishType",new T.InstancedBufferAttribute(ids,1));
      section.material.dispose();section.material=mass.material;
    }
    for(const [fitting,physical] of [[false,false],[true,false],[true,true]]){
    const shells=lots.map(lot=>envelope(lot,fitting,regional,physical));
    for(const [name,tone,metal] of [["posts",0x475564,.59],["ledges",0xe2d7bc,.2],
      ["soffits",0x2b3845,.16],["plant",0x98a4a8,.4]]){
      if(fitting&&!physical&&name!=="posts")continue;
      const rows=shells.flatMap(f=>f[name]);
      if(!rows.length)continue;
      rows.sort((a,b)=>b[2]-a[2]);
      const inst=batch(relief,rows,tone,metal);
      inst.computeBoundingSphere();
      const original=inst.instanceMatrix.array.slice();
      let key;
      const whole=wholeFronts(T,rows,shells.map((parts,i)=>({parts,lot:lots[i]})),name,regional,inst,original);
      streetDetail.push((z,radius,options)=>{
        inst.visible=physical===modules.value&&(name!=="posts"||fitting===measured.value);
        if(!inst.visible)return;
        const fit=whole&&options.wholeFront;
        const centre=fit?Math.round(z/12)*12:Math.round(z/28)*28;
        const blend=whole&&whole.transition(z,radius,fit&&options.streetLinks);
        const stamp=centre+"/"+radius+"/"+!!fit+"/"+!!blend;
        if(stamp===key)return;
        key=stamp;
        if(fit)return whole(centre,radius,blend);
        const bound=radius===Infinity?Infinity:89;
        let first=0,end=rows.length;
        while(first<end&&rows[first][2]>centre+bound)first++;
        while(end>first&&rows[end-1][2]<centre-radius)end--;
        inst.count=end-first;
        if(inst.count){
          inst.instanceMatrix.array.set(original.subarray(first*16,end*16));
          inst.instanceMatrix.needsUpdate=true;
        }
      });
    }
    }
    if(regional==="signature"||(regional==="beacon"||regional==="plots"||(regional==="yards"||regional==="blocks"||(regional==="courts"||regional==="districts")))){
      const additions=lots.map(lot=>({...revealSet(lot,regional),...(regional==="districts"?{...bayReturns(lot),corners:cornerReturns(lot),insets:insetRooms(lot)}:{})}));
      for(const [key,colour,metal] of [["fins",0x89a9b5,.78],["stone",0xd4be9e,.05],
        ["guards",0xf3ebd7,.21],["service",0x3a4551,.41],["piers",0xa67358,.04],["balconies",0xe4d5b3,.12],["metal",0x455d67,.83],["corners",0x5e6261,.29],["insets",0x726e63,.24]]){
        const extension=["piers","balconies","metal","corners","insets"].includes(key);
        if(extension&&regional!=="districts")continue;
        const rows=additions.flatMap(a=>a[key]).sort((a,b)=>b[2]-a[2]);
        if(!rows.length)continue;
        const group=batch(relief,rows,colour,metal),origin=group.instanceMatrix.array.slice();
        if(extension)group.material.roughness=key==="metal"?.33:.83;
        group.computeBoundingSphere();let last="";
        const whole=wholeFronts(T,rows,additions.map((parts,i)=>({parts,lot:lots[i]})),key,regional,group,origin);
        streetDetail.push((z,radius,options)=>{
          group.visible=deepBays.value&&(!extension||bayDepth.value)&&(key!=="corners"||returns.value)&&(key!=="insets"||roomGroups.value);
          if(!group.visible)return;
          const fit=whole&&options.wholeFront;
          const centre=fit?Math.round(z/12)*12:Math.round(z/24)*24,reach=Math.min(255,radius);
          const blend=whole&&whole.transition(z,reach,fit&&options.streetLinks);
        const stamp=centre+"/"+reach+"/"+!!fit+"/"+!!blend;
          if(last===stamp)return;
          last=stamp;
          if(fit)return whole(centre,reach,blend);
          let a=0,b=rows.length;
          while(a<b&&rows[a][2]>centre+60)a++;
          while(b>a&&rows[b-1][2]<centre-reach)b--;
          group.count=b-a;group.instanceMatrix.array.set(origin.subarray(16*a,16*b));group.instanceMatrix.needsUpdate=true;
        });
      }
    }
    if((regional==="beacon"||regional==="plots"||(regional==="yards"||regional==="blocks"||(regional==="courts"||regional==="districts")))){
      const wraps=lots.filter(a=>a.row<=1).flatMap(lot=>skyline(lot,regional).sections
        .filter(p=>p.shape==="round"&&p.h>3).map(p=>({lot,parts:roundReveals(p)})));
      const entries=lots.filter(l=>l.row===0&&l.zone==="marina").flatMap(lot=>{
        const {sections}=skyline(lot,regional);
        return sections.some(p=>p.shape==="round")?[{lot,parts:marinaEntry(sections[0])}]:[];
      });
      for(const [field,tone,metal,roughness] of [["glass",0x1e3846,.54,.13],["piers",0x657c81,.77,.24],["rails",0xd4c4aa,.09,.72]]){
        const rows=wraps.concat(entries).flatMap(r=>r.parts[field]||[]).sort((a,b)=>b[2]-a[2]);
        if(!rows.length)continue;
        const mesh=batch(relief,rows,tone,metal);
        mesh.material.roughness=roughness;
        const initial=mesh.instanceMatrix.array.slice();
        mesh.computeBoundingSphere();
        let key="";
        const whole=wholeFronts(T,rows,wraps.concat(entries),field,regional,mesh,initial);
        streetDetail.push((z,radius,options)=>{
          const fit=whole&&options.wholeFront;
          const centre=fit?Math.round(z/12)*12:Math.round(z/18)*18,reach=Math.min(radius,231);
          mesh.visible=!!(options.wraps&&deepBays.value);
          const blend=whole&&whole.transition(z,reach,fit&&options.streetLinks);
        const stamp=centre+"/"+reach+"/"+!!fit+"/"+!!blend;
          if(!mesh.visible||key===stamp)return;
          key=stamp;
          if(fit)return whole(centre,reach,blend);
          let a=0,b=rows.length;
          while(a<b&&rows[a][2]>centre+64)a++;
          while(b>a&&rows[b-1][2]<centre-reach)b--;
          mesh.count=b-a;
          if(mesh.count){
            mesh.instanceMatrix.array.set(initial.subarray(16*a,16*b));
            mesh.instanceMatrix.needsUpdate=true;
          }
        });
      }
    }
    oldBands=batch(edition,bands,0xe1d6bd);batch(edition,caps,0x9ba6ac);
    batch(edition,rims,0xe0d6c4,.2,new T.CylinderGeometry(.5,.5,1,20));
    if(masts.length)batch(edition,masts,0xb7cdd3,.61);
    if(roofs.length)batch(edition,roofs,0xe8dac1,.49);
    if(tiles.length)batch(edition,tiles,0x985840);
    const parapet=roofRuns.length?batch(edition,roofRuns,0x67717a,.56):null;
    const equipment=regional==="districts"?batch(edition,lots.flatMap(roofServices),0x77858c,.54):null;
    if(equipment){equipment.castShadow=equipment.receiveShadow=true;equipment.material.roughness=.62}
    const crests=new T.Group();
    if(regional==="districts"){
      const parts=lots.flatMap(lot=>portCrests(lot).map(p=>({...p,zone:lot.zone})));
      for(const shape of ["box","round"]){
        const rows=parts.filter(p=>p.shape===shape).map(({x,y,z,w,h,l,zone})=>
          [x,y,z,w,h,l,0,new T.Color(zone==="old port"?0x974f38:zone==="business"?0x4d7786:0xdfcb99)]);
        if(!rows.length)continue;
        const mesh=batch(crests,rows,0xffffff,.31,shape==="box"?new T.BoxGeometry():new T.CylinderGeometry(.5,.5,1,20));
        // Corrugated screens and inset service glazing on the roof volumes.
        // Use local metres so adjacent crowns do not share one floor line.
        mesh.material.customProgramCacheKey=()=>"folkex-roof-screens-1";
        mesh.material.onBeforeCompile=shader=>{
          shader.uniforms.cornerBays=returns;
          shader.vertexShader="varying vec3 screenSite; varying vec2 screenRoof;\n"+shader.vertexShader.replace(
            "#include <begin_vertex>",`#include <begin_vertex>
            screenSite=(instanceMatrix*vec4(position,1.)).xyz;
            screenRoof=vec2((position.y+.5)*length(instanceMatrix[1].xyz),abs(normal.y));`);
          shader.fragmentShader="uniform bool cornerBays; varying vec3 screenSite; varying vec2 screenRoof;\n"+shader.fragmentShader.replace(
            "#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
            if(cornerBays){
              vec2 cell=vec2(.33*(screenSite.x+screenSite.z),screenRoof.x*.34);
              vec2 pixel=max(fwidth(cell),vec2(.001));
              vec2 frame=abs(fract(cell)-.5);
              vec2 lines=1.-smoothstep(vec2(.31,.21),vec2(.45,.39)+pixel*.37,frame);
              float clear=1.-smoothstep(.23,.69,max(pixel.x,pixel.y));
              float panel=lines.x*lines.y*clear*(1.-screenRoof.y);
              float slat=.5+.5*sin(screenRoof.x*13.);
              float metal=slat*(1.-smoothstep(.038,.11,pixel.y))*(1.-screenRoof.y);
              diffuseColor.rgb*=.93+.42*metal;
              diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.056,.122,.15),panel*.84);
              roughnessFactor=mix(.54-.19*metal,.21,panel);
            }`);
        };
        mesh.castShadow=mesh.receiveShadow=true;
      }
      edition.add(crests);
    }
    const plant=regional==="districts"?batch(edition,lots.flatMap(roofPlant),0x65706e,.34):null;
    if(plant){plant.castShadow=plant.receiveShadow=true;plant.material.roughness=.72}
    panes.push({regional:key,edition,relief,oldBands,streetDetail,parapet,equipment,crests,plant});
  }
  const atlas=new T.DataTexture(Float32Array.from(arcRows.flatMap(a=>[...a])),21,arcRows.length,T.RedFormat,T.FloatType);
  table.value=atlas;atlas.needsUpdate=true;
  const asphalt=batch(roads,streets,0x26394c),grain={value:false};
  batch(roads,marks,0xffdd82);
  asphalt.material.onBeforeCompile=shader=>{
    shader.uniforms.streetStone=grain;
    shader.vertexShader="varying vec2 streetPoint;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\nstreetPoint=(instanceMatrix*vec4(position,1.)).xz;");
    shader.fragmentShader="varying vec2 streetPoint;uniform bool streetStone;\n"+shader.fragmentShader.replace(
      "#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      if(streetStone){
        float chip=fract(sin(dot(floor(streetPoint*3.),vec2(4.17,9.17)))*1294.);
        float laneWear=1.-smoothstep(.13,.54,abs(abs(mod(abs(streetPoint.x)-62.,4.)-2.)-.89));
        float aggregate=(chip-.5)*(1.-smoothstep(.21,.62,length(fwidth(streetPoint))));
        diffuseColor.rgb=vec3(.084,.081,.078)*(.86-.3*laneWear+.51*aggregate);
        roughnessFactor=.89-.29*laneWear+.14*aggregate;
      }`);
  };
  for(let i=2;i<=blocks;i+=6){
    const z=-292-56*i;
    deck.push([0,6,z,2*half+22,2,11]);
    for(const side of [-1,1]){
      const x=side*(half-12);
      deck.push([x,12,z,4,32,3]);
      for(let j=1;j<=8;j++){
        const dx=side*j*4;
        cable.push([x-dx*.5,17,z,Math.hypot(dx,20),.34,.34,Math.atan2(20,dx)]);
      }
    }
  }
  const standard=new T.Group(),local=new T.Group();
  bridges.add(standard,local);
  batch(standard,deck,0xdc6942);batch(standard,cable,0xfff1db);
  const decks=deck.filter(r=>r[0]===0),designs=decks.map((r,i)=>crossing(i,r[2],half));
  batch(local,decks,0xbb6643);
  batch(local,designs.flatMap(b=>b.frame),0x934531);
  batch(local,designs.flatMap(b=>b.cables),0xe5cea6,.53);
  return {root,lots,squares,inspect(mode=0,offset=0){
    viewOffset.value=offset;
    // Mode 3 holds the room groups fixed while suppressing just the local proxies.
    if(![0,1,2,3,4,5,6].includes(mode))throw RangeError("Glazing mode");
    glassView.value=mode;
  },update(e,z=0,radius=Infinity,time=0){
    closeGlass.value=!!(e.closeGlass&&e.interiors&&e.glints&&e.rooms);
    streetCars.value=!!(e.life&&e.roads);
    movingGlass.value=!!(e.movingGlass&&closeGlass.value);
    const atlas=treeMaps[e.shoreSeason?(e.shorePockets?2:1):0];
    if(treeAtlas.value.image.data!==atlas){
      treeAtlas.value.image.data=atlas;treeAtlas.value.needsUpdate=true;
    }
    portActive.value=!!e.life;streetTrees.value=!!(e.quays&&e.streets&&e.city);
    if(movingGlass.value&&portActive.value)launches.value.forEach((p,i)=>{
      const [x,y,z,dir]=lane(time,i,true);p.set(x,z,y+.19*Math.sin(2.1*time+i),dir);
    });
    if(closeGlass.value&&streetCars.value)traffic.value.forEach((p,i)=>{
      const [x,,station]=lane(time,i);p.set(x,station,i%4,1);
    });
    measured.value=!!(districts&&e.bays&&e.shapes);
    modules.value=!!(e.facades&&measured.value&&e.cladding);
    deepBays.value=!!(modules.value&&e.depthBays&&e.reveals);
    const varied=!!(districts&&e.quarters&&e.shapes);
    occupied.value=!!(varied&&e.interiors&&e.rooms&&e.glints);
    const editionKey=varied&&e.districtForm?(e.beacon?(e.parcels?(e.yards?(e.skyBlocks?(e.courtyards?(e.districtRise?(e.blockShape?(e.districtCuts?"mixed":"shaped"):"districts"):"courts"):"blocks"):"yards"):"plots"):"beacon"):"signature"):varied;
    activeProfile.value=editionKey==="mixed"?mixedMaps[(e.portCrests?2:0)+(occupied.value?1:0)]:
      editionKey==="shaped"?streetMaps[(e.portCrests?2:0)+(occupied.value?1:0)]:
      editionKey==="districts"?(e.portCrests?(occupied.value?crownMap:crownQuay):(occupied.value?districtMap:districtQuay)):editionKey==="courts"?(occupied.value?courtMap:courtQuay):editionKey==="blocks"?(occupied.value?blockMap:blockQuay):editionKey==="yards"?(occupied.value?yardMap:yardQuay):editionKey==="plots"?(occupied.value?plotMap:plotQuay):
      editionKey==="beacon"?(occupied.value?beaconMap:quayMap):
      editionKey==="signature"?(occupied.value?harbourMap:frontageMap):
      occupied.value?fullCity:varied?revised:profile;
    standard.visible=!varied;local.visible=varied;
    recessView.value=!!e.recessView;
    facadeMetres.value=e.surfaceProfile?.facadeMetres??1.45;
    minPixels.value=e.surfaceProfile?.detailPixels??1;
    wallFinish.value=!!e.wallFinish;bayDepth.value=!!e.bayDepth;returns.value=!!e.cornerBays;roomGroups.value=!!(e.cornerBays&&e.roomGroups);floorLife.value=!!(roomGroups.value&&e.floorLife);
    for(const {edition,regional,relief,oldBands,streetDetail,parapet,equipment,crests,plant} of panes){
      if(plant)plant.visible=!!e.portWork;
      crests.visible=!!e.portCrests;
      if(equipment)equipment.visible=!!e.quayFinish;
      if(parapet)parapet.visible=wallFinish.value;
      edition.visible=regional===editionKey;
      if(!edition.visible)continue;
      if(e.reveals)for(const stage of streetDetail)stage(e.frontSample??z,radius,e);
      relief.visible=!!e.reveals;oldBands.visible=!relief.visible;
    }
    baySections.value=!!(e.baySections&&e.suiteLights);
    grain.value=!!e.quays;
    clad.value=!!e.cladding&&districts;frontFinish.value=!!e.frontFinish;skinWear.value=!!e.skinWear;suiteLights.value=!!e.suiteLights;
    neighbours.value=!!e.glints&&districts;
    rooms.value=!!e.rooms&&districts;
    forms.visible=districts&&!!e.shapes;mass.visible=roof.visible=!forms.visible;
    buildings.visible=!!e.city;roads.visible=!!e.roads;bridges.visible=!!e.bridges;lit.value=!!e.windows;facade.value=!!e.life;
  },dispose(){for(const map of [...streetMaps,...mixedMaps])map?.dispose();treeAtlas.value.dispose();crownMap?.dispose();crownQuay?.dispose();districtMap?.dispose();districtQuay?.dispose();courtMap?.dispose();courtQuay?.dispose();blockMap?.dispose();blockQuay?.dispose();yardMap?.dispose();yardQuay?.dispose();plotMap?.dispose();plotQuay?.dispose();beaconMap.dispose();quayMap.dispose();frontageMap.dispose();harbourMap.dispose();fullCity.dispose();revised.dispose();atlas.dispose();profile.dispose();root.removeFromParent();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.customDepthMaterial?.dispose();o.geometry?.dispose();o.material?.dispose()})}};
}

// Ray march the visible bank against its own opaque depth. Off-screen rays see sky.
export function channelWater(T,renderer,w,h){
  const grids=[],flat=new T.PlaneGeometry(5400,7000);
  const target=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(w,h)});
  const u={contact:{value:false},wakes:{value:Array.from({length:6},()=>new T.Vector3())},
    t:{value:0},colour:{value:target.texture},depthMap:{value:target.depthTexture},
    channelReturn:{value:false},bankCurrent:{value:false},crossSwell:{value:false},waveFetch:{value:false},fetchWaves:{value:false},surf:{value:false},ripples:{value:false},ssr:{value:false},clip:{value:new T.Vector2()}};
  const plane=new T.Mesh(flat,new T.ShaderMaterial({uniforms:u,
    vertexShader:swell+coastalSea+`varying vec3 wp;void main(){
      wp=(modelMatrix*vec4(position,1.)).xyz;
      if(surf)wp.y+=shorelineSea(wp.xz).x;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
    fragmentShader:swell+coastalSea+crest+`varying vec3 wp;
      uniform sampler2D depthMap,colour;uniform bool ripples,ssr,contact,waveFetch,crossSwell,bankCurrent,channelReturn;
      uniform vec3 wakes[6];
      uniform vec2 clip;uniform mat4 projectionMatrix;
      void main(){
        vec3 v=normalize(wp-cameraPosition);
        float a=sin(dot(wp.xz,vec2(.18,.56))+t*2.)+.29*sin(wp.z*3.4-t*3.);
        float b=sin(dot(wp.xz,vec2(.66,1.4))-t*1.4)+.42*sin(wp.x*2.+wp.z*5.+t);
        vec3 n=normalize(vec3(.031*b,1.,.072*a)*float(ripples)+vec3(0.,.001,0.));
        vec3 swellBand=vec3(0.);
        if(surf){
          swellBand=shorelineSea(wp.xz);
          vec2 chop=wp.xz+.23*vec2(a,b);
          if(fetchWaves){
            float footprint=max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
            float breeze=1.-smoothstep(.38,2.7,footprint);
            float fine=1.-smoothstep(.09,.61,footprint);
            vec2 q=mat2(.86,-.51,.51,.86)*wp.xz;
            vec2 drift=wavePacket(q*vec2(.39,.24)-vec2(.27,.41)*t);
            vec2 knots=wavePacket(wp.xz*vec2(.69,.91)+vec2(.32,-.28)*t+drift);
            vec2 flecks=wavePacket(mat2(.61,.79,-.79,.61)*q*vec2(1.74,2.4)-vec2(.62,.34)*t+knots);
            vec3 cap=train(chop+2.3*drift,vec2(-.67,.81),3.07,.014)+
              train(chop-1.7*knots,vec2(.65,.72),2.24,.008);
            cap.yz+=drift*.061+knots*.122+fine*.183*flecks;
            swellBand+=cap*breeze*(.54+.46*shelterFactor(wp.xz));
            n=normalize(vec3(-swellBand.y,.99,-swellBand.z));
          }else{
            swellBand+=train(chop,vec2(-.83,.69),2.6,.021);
            swellBand+=train(chop,vec2(.1,1.),1.75,.011);
            n=normalize(vec3(n.x*.83-swellBand.y*.76,1.,n.z*.75-swellBand.z*.74));
          }
        }
        float wash=0.,wall=0.;
        if(contact){
          float side=abs(wp.x);
          float pier=abs(mod(-wp.z-404.+168.,336.)-168.);
          float pile=abs(abs(mod(-wp.z-319.+115.5,231.)-115.5)-11.8);
          float bank=(1.-smoothstep(.1,3.6,abs(side-53.65)));
          float footing=1.-smoothstep(2.9,5.3,max(abs(side-42.),pier));
          float post=1.-smoothstep(.36,1.34,length(vec2(side-43.08,pile)));
          wall=max(max(bank,footing),post)*smoothstep(290.,317.,-wp.z)*(1.-smoothstep(1260.,1310.,-wp.z));
          if(abs(wp.x)<54.)for(int j=0;j<6;j++){
            vec2 p=wp.xz-wakes[j].xy;
            float rear=p.y*wakes[j].z;
            float trail=smoothstep(1.8,5.,rear)*(1.-smoothstep(9.,32.,rear));
            float line=1.-smoothstep(.07,1.3,abs(abs(p.x)-.98-.23*rear));
            if(fetchWaves){
              float ring=cos(2.8*rear-1.4*t+4.3*swellBand.x);
              float churn=(1.-smoothstep(.38,1.71+rear*.063,abs(p.x)))*(1.-smoothstep(6.,19.,rear));
              wash+=trail*(line*(.68+.31*ring)+churn*(.44+.29*sin(6.*p.x+ring)));
            }else wash+=trail*line*(.67+.33*cos(2.*rear+wp.x*5.));
          }
          n=normalize(n+vec3(a,0.,b)*(.06*wall+.093*wash));
        }
        if(waveFetch){
          float localWind=.44+.56*shelterFactor(wp.xz);
          float resolvedWind=1.-smoothstep(.31,1.62,max(length(dFdx(wp.xz)),length(dFdy(wp.xz))));
          vec3 fetchBand=crossSea(wp.xz,wall+wash);
          n=normalize(n+vec3(-fetchBand.y,0.,-fetchBand.z)*localWind*resolvedWind);
        }
        float churn=0.;
        if(crossSwell){
          // Keep long gravity waves legible past the short-wave cutoff.
          vec2 at=wp.xz;
          vec2 eddy=vec2(sin(.058*at.x+.024*at.y+.23*t),cos(.017*at.x-.034*at.y-.14*t));
          vec2 warp=at+eddy*5.21;
          float cover=1.-smoothstep(.19,1.23,max(length(dFdx(at)),length(dFdy(at))));
          float onshore=clamp(.73*wall+.62*wash,0.,1.);
          vec3 rollers=train(warp,vec2(-.24,.97),33.2,.31)+train(at+eddy.yx*2.67,vec2(.71,.55),17.1,.12);
          vec3 capillary=train(warp+.16*t,vec2(.93,-.31),2.31,.018)+train(warp.yx,vec2(-.63,.72),1.07,.008);
          vec2 tilt=rollers.yz*(1.-.76*onshore)+cover*capillary.yz*(.43+onshore);
          churn=clamp(.21*onshore+.76*cover*length(capillary.yz)+.14*abs(rollers.x),0.,.43);
          if(bankCurrent){
            float pier=abs(mod(at.y+404.+168.,336.)-168.);
            float berth=(1.-smoothstep(1.,19.,pier))*smoothstep(26.,52.,abs(at.x));
            float drift=sin(.64*at.y-.45*abs(at.x)+.74*t+eddy.y);
            float shelter=clamp(.59*berth+.81*onshore,0.,1.);
            tilt+=vec2(drift,cos(.59*at.y+.81*drift-.23*t))*shelter*.12*cover;
            churn+=.32*shelter;
          }
          n=normalize(vec3(n.x*.71-tilt.x,1.,n.z*.68-tilt.y));
        }
        vec3 r=reflect(v,n);
        vec3 sky=mix(vec3(.34,.52,.8),vec3(1.2,.65,.32),pow(max(0.,dot(r,normalize(vec3(.18,.25,-1.)))),8.));
        if(waveFetch){
          float longBank=smoothstep(274.,346.,-wp.z)*(1.-smoothstep(1240.,1340.,-wp.z));
          sky=mix(sky,vec3(.21,.25,.27),longBank*(.19+.42*wall)*(1.-smoothstep(.19,.77,r.y)));
        }
        vec3 reflected=sky;
        if(ssr){
          vec3 start=(viewMatrix*vec4(wp,1.)).xyz,dir=mat3(viewMatrix)*r;
          // Nearest depth and explicit base-level colour avoid implicit
          // derivatives inside the divergent reflection search.
          ivec2 extent=textureSize(depthMap,0);
          for(int i=1;i<=30;i++){
            float fi=float(i);
            vec3 p=start+dir*(fi*1.1+fi*fi*.38);
            vec4 q=projectionMatrix*vec4(p,1.);
            if(channelReturn&&q.w<=.001)break;
            vec2 uv=.5+.5*q.xy/q.w;
            float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
            if(edge<=0.||q.w<=0.)break;
            ivec2 cell=clamp(ivec2(uv*vec2(extent)),ivec2(0),extent-1);
            float z=channelReturn?texelFetch(depthMap,cell,0).x:texture2D(depthMap,uv).x;
            float hit=-p.z-clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
            if(hit>=0.&&hit<4.+fi*.86&&z<.99999){
              float blend=smoothstep(.0,fetchWaves?.133:.085,edge);
              if(fetchWaves)blend*=1.-smoothstep(.58,1.,hit/(4.+fi*.86));
              if(waveFetch)blend*=smoothstep(.003,.087,edge)*(1.-.37*wall-.17*wash);
              blend*=1.-churn;
              if(channelReturn){
                // The nearest ray can graze a roof or a bridge. Reject
                // unsupported depth at a silhouette and soften long hits.
                ivec2 nearCell=clamp(cell,ivec2(1),extent-2);
                vec2 side=vec2(texelFetch(depthMap,nearCell+ivec2(-1,0),0).x,
                               texelFetch(depthMap,nearCell+ivec2(1,0),0).x);
                vec2 up=vec2(texelFetch(depthMap,nearCell+ivec2(0,-1),0).x,
                             texelFetch(depthMap,nearCell+ivec2(0,1),0).x);
                vec4 neighbours=vec4(side,up);
                vec4 relative=abs(neighbours-vec4(z))/max(1.-z,.00001);
                float support=dot(1.-smoothstep(vec4(.04),vec4(.28),relative),vec4(.25));
                float foot=smoothstep(0.,.16+.047*fi,hit);
                float falloff=1.-smoothstep(17.,30.,fi);
                blend*=foot*falloff*support*support;
                vec2 axis=vec2(.36,.68)/vec2(extent);
                vec3 plate=.5*textureLod(colour,uv,0.).rgb+
                  .25*(textureLod(colour,uv+axis,0.).rgb+textureLod(colour,uv-axis,0.).rgb);
                reflected=mix(sky,plate,clamp(blend,0.,1.));
              }else reflected=mix(sky,texture2D(colour,uv).rgb,blend);
              break;
            }
          }
        }
        float glint=pow(max(0.,dot(r,normalize(vec3(.18,.25,-1.)))),300.);
        vec3 water=mix(vec3(.023,.145,.19),reflected,.21+.65*pow(1.-max(.0,-dot(v,n)),3.));
        if(surf){
          float fresnel=.025+.975*pow(1.-clamp(dot(-v,n),0.,1.),5.);
          vec3 scatter=mix(vec3(.012,.064,.098),vec3(.028,.191,.202),smoothstep(-.45,.51,swellBand.x));
          water=mix(scatter,reflected,.16+.84*fresnel);
          water=mix(water,vec3(.77,.865,.89),foam(wp,swellBand));
          if(fetchWaves){
            vec3 h=normalize(normalize(vec3(.18,.25,-1.))-v);
            vec2 spread=(n.xz-h.xz)*vec2(10.8,6.4);
            glint=.58*exp(-dot(spread,spread))+.21*glint;
            if(crossSwell){
              float path=smoothstep(.90,.995,dot(normalize(-v.xz),normalize(vec2(.18,-1.))));
              glint*=mix(.56,1.04,path)*(1.-.35*churn);
            }
          }else glint=glint*.49+.19*pow(max(0.,dot(r,normalize(vec3(.18,.25,-1.)))),92.);
        }
        if(contact){
          if(bankCurrent)water*=1.-.28*churn;
          water*=1.-.38*wall;
          water=mix(water,vec3(.79,.87,.92),clamp(.47*wash+.12*wall*(1.+a*.54),0.,.8));
          glint*=1.-.67*clamp(wash+wall,0.,1.);
        }
        gl_FragColor=vec4(water+glint*vec3(2.,1.2,.53),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));
  plane.rotation.x=-Math.PI/2;plane.position.z=-1200;
  return {plane,prepare(scene,camera,time,e,quality=2,scale=1){
    const width=Math.round(w*scale),height=Math.round(h*scale);
    if(e.reflections&&target.width!==width)target.setSize(width,height);
    u.channelReturn.value=!!e.channelReturn;
    u.bankCurrent.value=!!(e.bankCurrent&&e.crossSwell);
    u.crossSwell.value=!!(e.crossSwell&&e.waveFetch&&e.surf&&e.waves);
    u.waveFetch.value=!!(e.waveFetch&&e.surf&&e.waves);
    u.fetchWaves.value=!!(e.fetchWaves&&e.surf);
    u.contact.value=!!(e.contact&&e.life&&e.city);
    if(u.contact.value)u.wakes.value.forEach((p,i)=>{
      const [x,,z,dir]=lane(time,i,true);p.set(x,z,dir);
    });
    u.clip.value.set(camera.near,camera.far);u.t.value=time;
    u.surf.value=!!e.surf;
    plane.geometry=e.surf?(grids[quality]??=surfGrid(T,quality)):flat;
    plane.position.z=e.surf?Math.round(camera.position.z/2)*2-110:-1200;
    u.ripples.value=!!e.waves;u.ssr.value=!!e.reflections;
    if(!u.ssr.value)return;
    const prev=renderer.getRenderTarget(),visible=plane.visible;
    try{plane.visible=false;renderer.setRenderTarget(target);renderer.render(scene,camera)}
    finally{renderer.setRenderTarget(prev);plane.visible=visible}
  },dispose(){plane.removeFromParent();flat.dispose();grids.forEach(g=>g.dispose());plane.material.dispose();target.dispose()}};
}
