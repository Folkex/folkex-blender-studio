// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// An analytic HDR sky and ground bounce lobe for the specular environment.
export function irradiance(y,cosine){
  const sky=Math.max(0,y),sun=Math.pow(Math.max(0,cosine),360)*17;
  const high=[.18,.44,.98],low=[.89,.84,.7];
  return low.map((v,i)=>Math.max(0,y>=0?v+(high[i]-v)*Math.sqrt(sky)+sun*[1,.79,.52][i]:
    [.095,.12,.117][i]+.31*(1+y)**6));
}
function horizon(T,direction){
  const width=256,height=128,rgba=new Uint16Array(width*height*4);
  const ray=new T.Vector3();
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const v=Math.PI*((j+.5)/height-.5),u=2*Math.PI*((i+.5)/width-.5);
    ray.set(Math.cos(v)*Math.cos(u),Math.sin(v),Math.cos(v)*Math.sin(u));
    const c=irradiance(ray.y,ray.dot(direction));
    rgba.set([...c,1].map(T.DataUtils.toHalfFloat),4*(i+j*width));
  }
  const map=new T.DataTexture(rgba,width,height,T.RGBAFormat,T.HalfFloatType);
  map.mapping=T.EquirectangularReflectionMapping;
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
  return map;
}
// Quantize the two coordinates that actually move the shadow in the light plane.
export function anchorSun(T,axis,radius,size){
  if(!axis.lengthSq()||radius<=0||size<1)throw RangeError("Shadow volume");
  const dir=axis.clone().normalize(),step=2*radius/size;
  const right=new T.Vector3(0,1,0);
  if(Math.abs(dir.y)>.995)right.set(1,0,0);
  right.cross(dir).normalize();
  const up=dir.clone().cross(right).normalize();
  const snap=x=>Math.round(x/step)*step;
  return (out,p)=>out.copy(dir).multiplyScalar(p.dot(dir))
    .addScaledVector(right,snap(p.dot(right))).addScaledVector(up,snap(p.dot(up)));
}
// Fit a dedicated moving key light to a local volume around the vehicle.
export function alpineLight(T,renderer,world,sun,fill,roots,{radius=119,size=1536,singlePass=false}={}){
  const start=sun.position.clone(),dir=start.clone().normalize(),sky=horizon(T,dir);
  const anchor=anchorSun(T,dir,radius,size);
  const old={sun:sun.color.clone(),hemisphere:fill.color.clone(),ground:fill.groundColor.clone(),env:world.environment,gain:world.environmentIntensity,fill:fill.intensity,power:sun.intensity,
    enabled:renderer.shadowMap.enabled,target:sun.target,cast:sun.castShadow,shadow:sun.shadow};
  const target=new T.Object3D(),shadow=sun.shadow.clone(),actors=[];
  for(const root of roots)root.traverse(o=>{
    if(!o.isMesh||o.material.transparent)return;
    actors.push([o,o.castShadow,o.receiveShadow]);
  });
  shadow.mapSize.set(size,size);
  // One host update may feed both a reflection target and the opaque pass.
  if(singlePass)shadow.autoUpdate=false;
  Object.assign(shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:.5,far:radius*5});
  shadow.camera.updateProjectionMatrix();shadow.bias=-.00016;shadow.normalBias=.105;shadow.radius=1.7;
  world.add(target);
  function update(p,on=true,stable=false){
    if(on&&stable){
      sun.color.set(0xffe4c4);fill.color.set(0xbad8ff);fill.groundColor.set(0x777f83);
    }else{
      sun.color.copy(old.sun);fill.color.copy(old.hemisphere);fill.groundColor.copy(old.ground);
    }
    for(const [o,c,r] of actors){o.castShadow=on||c;o.receiveShadow=on||r}
    fill.intensity=on ? .68:old.fill;sun.intensity=on?3.65:old.power;
    world.environment=on?sky:old.env;world.environmentIntensity=on ? .68:old.gain;
    renderer.shadowMap.enabled=on||old.enabled;
    sun.castShadow=on||old.cast;sun.shadow=on?shadow:old.shadow;sun.target=on?target:old.target;
    if(on){
      if(singlePass)shadow.needsUpdate=true;
      const step=2*radius/size;
      if(stable)anchor(target.position,p);
      else target.position.copy(p).multiplyScalar(1/step).round().multiplyScalar(step);
      sun.position.copy(target.position).addScaledVector(dir,radius*2.45);
    }else sun.position.copy(start);
  }
  return {update,dispose(){update(start,false);target.removeFromParent();sky.dispose();shadow.dispose()}};
}
