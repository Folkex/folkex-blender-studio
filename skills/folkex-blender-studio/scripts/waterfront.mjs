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
export function waterfront(T,lots){
  const root=new T.Group(),shore=new T.Group(),roads=new T.Group(),boats=new T.Group();
  root.add(shore,roads,boats);
  const obj=new T.Object3D(),actors=[];
  function batch(parent,list,color,glow=false,geo=new T.BoxGeometry()){
    const surface=glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.38,metalness:.24});
    const mesh=new T.InstancedMesh(geo,surface,list.length);
    list.forEach(([x,y,z,w,h,l,r=0,tint],i)=>{
      obj.position.set(x,y,z);obj.scale.set(w,h,l);obj.rotation.set(0,r,0);obj.updateMatrix();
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
  batch(oldTrim,awnings,0xfda74e,true);batch(shore,poles,0x3e4049);batch(shore,lamps,0xffd27d,true);
  batch(shore,trees,0xffffff,false,new T.IcosahedronGeometry(1,1));
  batch(shore,stems,0x916548);batch(shore,berths,0xc0986a);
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
