// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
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
  if(lots[0]?.zone){
    const trunks=[],crowns=[],curbs=[],dark=[],lit=[],awnings=[],shops=[],plinth=[],bollards=[],beams=[],lanes=[];
    for(const s of [-1,1]){
      const plan=streetPlan(s);
      curbs.push([s*54.95,2.54,-796,1.82,.61,1008],[s*59.12,2.72,-796,.38,.33,1008]);
      for(const [x,z] of plan.rails){
        dark.push([x,3.92,z,.09,.13,10.2],[x,3.43,z,.08,.09,10.2]);
        for(let k=0;k<4;k++)bollards.push([x,3.41,z-4.7+k*2.52,.14,1.35,.14]);
      }
      for(const [x,z,h] of plan.trees){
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
    batch(walk,shops,0x254151);batch(walk,trunks,0x544133);
    batch(walk,crowns,0xffffff,false,new T.IcosahedronGeometry(1,0));
    batch(span,beams,0x963a27);batch(span,lanes,0xe9d4af);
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
  return {root,update(t,e){
    walk.visible=!!(e.streets&&lots[0]?.zone);basic.visible=!walk.visible;
    span.visible=walk.visible&&!!e.bridges;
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
