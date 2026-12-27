// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Short, near-field wake for an editable metric chase shot. No engine or flight dynamics.
const tau=2*Math.PI;
const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
const defaults={temperature:4,humidity:.964,pressure:100000,exhaust:780,exitSpeed:315,
  crosswind:9,headwind:1.4,turbulence:1,mass:8700,core:.192};
export function airSettings(options={}){
  const a={...defaults,...options};
  const bounds={temperature:[-10,35],humidity:[0,1],pressure:[70000,108000],
    exhaust:[-10,1400],exitSpeed:[50,700],crosswind:[-25,25],headwind:[-20,20],
    turbulence:[0,2],mass:[500,30000],core:[.08,.5]};
  for(const [key,value] of Object.entries(a)){
    const limit=bounds[key];
    if(!limit||!Object.hasOwn(bounds,key)||!Number.isFinite(value)||value<limit[0]||value>limit[1])
      throw new RangeError("Check the airflow option "+key);
  }
  if(a.exhaust<a.temperature)throw new RangeError("Exhaust cannot be colder than ambient");
  a.kelvin=a.temperature+273.15;
  a.density=a.pressure/(287.05*a.kelvin);
  return Object.freeze(a);
}

// Saturation pressure over liquid in Pa. The air parcel expands before droplets form.
export function saturation(celsius){
  return 611.2*Math.exp(17.67*celsius/(243.5+celsius));
}
export function vortexState(a,speed,span,bank,age,gust=0){
  const v=Math.max(20,speed),rho=a.density;
  const load=clamp(1/Math.cos(bank)+.044*gust, .74,1.42);
  const gamma=a.mass*9.81*load/(rho*v*span*.82);
  const diffusivity=.014+.011*a.turbulence;
  const core=Math.sqrt(a.core**2+4*diffusivity*age);
  // Pressure at the axis of a regularized vortex, from radial pressure balance.
  const drop=Math.min(.09*a.pressure,.5*rho*(gamma/(tau*core))**2);
  const ratio=1-drop/a.pressure;
  const temperature=a.kelvin*ratio**(2/7);
  const vapor=a.humidity*saturation(a.temperature)*ratio;
  const excess=vapor-saturation(temperature-273.15);
  const liquid=Math.max(0,excess)/(461.5*temperature);
  return {gamma,core,drop,temperature,liquid,load};
}

// A deterministic gust field. The travelling wave vectors are perpendicular to their
// velocity components. Air parcels at nearby positions experience correlated motion.
export function windAt(a,x,y,z,t,out={}){
  const u=x-a.crosswind*t,w=z-a.headwind*t,k=a.turbulence;
  const broad=Math.sin(.048*w+.031*y+.74*t);
  const roll=Math.sin(.152*w-.084*u+1.62*t);
  const fine=Math.cos(.51*w+.37*y-2.85*t);
  const curl=Math.sin(.89*u-.48*y+3.7*t);
  out.x=a.crosswind+k*(3.2*broad+1.28*fine+.58*curl);
  out.y=k*(2.32*roll+1.22*Math.sin(.24*u+.32*w-.9*t)+1.0754*curl);
  out.z=a.headwind+k*(1.45*Math.cos(.08*u+1.57*t)-.68*Math.cos(.51*y-2.25*t));
  return out;
}

// A widening jet entrains cooler air. Relative density at constant pressure drives
// the projected refractive field. The amplification for display is artistic.
export function plumeState(a,distance){
  const r0=.435, radius=r0+(.084+.016*a.turbulence)*distance;
  const fraction=r0/radius;
  const temperature=a.kelvin+(a.exhaust-a.temperature)*fraction;
  const density=a.density*a.kelvin/temperature;
  const age=distance*(1+.5*(radius/r0-1))/a.exitSpeed;
  return {radius,temperature,age,density,contrast:(a.density-density)*.000226};
}

// Integrate a depleted, spinning vortex core from the pose at shedding. The recent
// history is rebuilt on every seek. No dependency on previous display frames.
const STEPS=64, JET=18;
function station(){
  return {x:0,y:0,z:0,width:0,water:0,spin:0,tx:0,ty:0,tz:0};
}
export function traceWake(T,traces,tips,t,seconds,a){
  const paths=tips.map(()=>Array.from({length:traces.length},station));
  const velocity=new T.Vector3(),p=new T.Vector3(),wind={},probe={};
  const sideAxis=new T.Vector3(),up=new T.Vector3();
  const span=tips[0].distanceTo(tips[1]);
  if(traces.length<2||seconds<=0||span<.1)throw new RangeError("Check wake length and wing span");
  const dt=seconds/(traces.length-1);
  for(let j=0;j<traces.length;j++){
    const matrix=traces[j],age=j*dt,born=t-age;
    const pre=traces[Math.max(0,j-1)].elements,post=traces[Math.min(traces.length-1,j+1)].elements;
    velocity.set(pre[12]-post[12],pre[13]-post[13],pre[14]-post[14])
      .multiplyScalar(1/(dt*((j===0||j===traces.length-1)?1:2)));
    sideAxis.setFromMatrixColumn(matrix,0).normalize();
    up.setFromMatrixColumn(matrix,1).normalize();
    const bank=Math.atan2(sideAxis.y,up.y);
    for(let k=0;k<2;k++){
      const s=k?1:-1,item=paths[k][j];
      p.copy(tips[k]).applyMatrix4(matrix);
      windAt(a,p.x,p.y,p.z,born,wind);
      const v=Math.hypot(velocity.x-wind.x,velocity.y-wind.y,velocity.z-wind.z);
      const state=vortexState(a,v,span,bank,age,wind.y);
      // Midpoint advection with pair-induced descent and a short roll-up zone.
      windAt(a,p.x+wind.x*age*.5,p.y+wind.y*age*.5,p.z+wind.z*age*.5,born+.5*age,probe);
      const down=state.gamma/(tau*span*.82);
      p.x+=probe.x*age;p.y+=probe.y*age;p.z+=probe.z*age;
      p.addScaledVector(up,-down*age).addScaledVector(sideAxis,-s*.31*(1-Math.exp(-age*18)));
      const spin=s*state.gamma/(tau*2*state.core**2);
      const swirl=spin*age+.23*probe.y;
      // Integrate condensation onset and subsequent evaporation along each parcel.
      let water=0;
      for(let i=1;i<=5;i++){
        const local=vortexState(a,v,span,bank,age*(i-.5)/5,wind.y).liquid;
        water+=(local-water)*(1-Math.exp(-age/5/(local>water?.008:.027)));
      }
      item.x=p.x;item.y=p.y;item.z=p.z;
      item.width=state.core*(.48+.65*(1-Math.exp(-age*22))+age*3.7);
      item.water=(1-Math.exp(-water*4320))*Math.exp(-4.1*age);
      item.spin=swirl;
      item.tx=sideAxis.x*Math.cos(swirl)+up.x*Math.sin(swirl);
      item.ty=sideAxis.y*Math.cos(swirl)+up.y*Math.sin(swirl);
      item.tz=sideAxis.z*Math.cos(swirl)+up.z*Math.sin(swirl);
    }
  }
  return paths;
}

function filament(T,strand){
  const g=new T.PlaneGeometry(1,1,1,STEPS),pos=g.attributes.position;
  const state=new T.BufferAttribute(new Float32Array(pos.count*2),2);
  g.setAttribute("mist",state);
  const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,forceSinglePass:true,
    depthWrite:false,depthTest:true,uniforms:{clock:{value:0},turbulence:{value:0}},
    vertexShader:`
      attribute vec2 mist;
      varying vec4 band;
      void main(){
        band=vec4(uv.x*2.-1.,1.-uv.y,mist);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec4 band;
      uniform float clock,turbulence;
      float cloud(vec2 p){
        vec2 ij=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        vec4 h=dot(ij,vec2(73.,19.))+vec4(0.,73.,19.,92.);
        vec4 r=fract(sin(h)*1445.23);
        return mix(mix(r.x,r.y,f.x),mix(r.z,r.w,f.x),f.y);
      }
      void main(){
        float a=band.y, phase=band.w;
        float w=sin(phase*.61-7.*clock+23.*a)+.48*sin(57.*a+phase*.73+clock*11.);
        vec2 sampleAt=vec2(band.x*2.1+phase*.17,a*12.-clock*6.2);
        float puff=cloud(sampleAt)+.52*cloud(2.47*sampleAt+3.)+.28*cloud(5.01*sampleAt+9.)-.9;
        float wriggle=(.053*w+.28*puff)*smoothstep(.0,.32,a);
        float x=band.x-wriggle*turbulence;
        float falloff=exp(-4.65*x*x)*(1.-smoothstep(.69,.995,abs(band.x)));
        float breakup=clamp(1.+(.105*w+puff*1.25)*turbulence,.03,1.56);
        float density=band.z*falloff*breakup*(1.-smoothstep(.26,.86,a));
        vec3 light=mix(vec3(.57,.73,.94),vec3(1.,.96,.91),.57+.26*x+.11*cos(phase));
        gl_FragColor=vec4(light,1.-exp(-max(0.,density)));
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(g,material);
  mesh.frustumCulled=false;mesh.renderOrder=5;mesh.userData.folkexSkip=true;
  const points=Array.from({length:STEPS+1},()=>new T.Vector3());
  const edge=new T.Vector3(),view=new T.Vector3();
  function update(path,camera,t,level,turbulence){
    material.uniforms.clock.value=t;material.uniforms.turbulence.value=turbulence;
    for(let i=0;i<=STEPS;i++){
      const h=path[i],r=strand*h.width*.63*Math.min(1,i/12);
      points[i].set(h.x+h.tx*r,h.y+h.ty*r,h.z+h.tz*r);
    }
    for(let i=0;i<=STEPS;i++){
      const h=path[i],p=points[i],width=h.width*(strand?.39:1.6);
      edge.subVectors(points[Math.min(STEPS,i+1)],points[Math.max(0,i-1)])
        .cross(view.subVectors(camera.position,p)).normalize().multiplyScalar(width);
      pos.setXYZ(2*i,p.x-edge.x,p.y-edge.y,p.z-edge.z);
      pos.setXYZ(2*i+1,p.x+edge.x,p.y+edge.y,p.z+edge.z);
      const density=level*h.water*(strand?.67:1.39);
      state.setXY(2*i,density,h.spin);state.setXY(2*i+1,density,h.spin);
    }
    pos.needsUpdate=state.needsUpdate=true;
  }
  return {mesh,update,dispose(){mesh.removeFromParent();g.dispose();material.dispose();}};
}

// Integrate the projected gradients of successive Gaussian density slices. Coordinates
// are measured in pixels relative to the current perspective camera, not fixed UVs.
export const opticalField=`
uniform bool useAir;
uniform vec4 slices[36];
uniform float eddies;
vec2 columnGradient(vec2 pixel,int offset,float seed){
  vec2 total=vec2(0.);
  vec2 axis=slices[offset+14].xy-slices[offset].xy;
  vec2 along=axis/max(length(axis),1.);
  vec2 side=vec2(-along.y,along.x);
  vec2 q=pixel-slices[offset].xy;
  float extent=max(1.,slices[offset].z);
  vec2 uv=vec2(dot(q,side),dot(q,along))/extent;
  vec2 phase=uv*vec2(1.86,.95)+vec2(seed,-clock*6.7);
  vec2 curl=vec2(fogNoise(phase),fogNoise(phase*1.31+37.))-.5;
  vec2 fine=vec2(fogNoise(phase*3.27+curl*1.56),fogNoise(phase*3.12+43.))-.5;
  vec2 shear=curl+.62*fine;
  for(int i=0;i<18;i++){
    vec4 b=slices[offset+i];
    vec2 p=(pixel-b.xy)/max(1.,b.z);
    if(dot(p,p)>6.25||b.w<=0.)continue;
    float u=float(i)/17.;
    vec2 delta=p+(.32+.47*u)*eddies*(shear.x*side+shear.y*along);
    float rr=dot(delta,delta);
    vec2 gradient=-2.*delta*exp(-rr);
    gradient+=eddies*exp(-.77*rr)*(1.48*fine+.78*curl);
    total+=b.w*gradient;
  }
  return total;
}
vec2 thermalGradient(vec2 pixel){
  vec2 d=columnGradient(pixel,0,13.)+columnGradient(pixel,18,73.);
  return d*(power/(1.+length(d)*.052));
}
`;

export function airflowField(T,group,nozzles,tips,poseAt){
  const ribbons=[-1,0,1,-1,0,1].map(i=>filament(T,i));
  group.add(...ribbons.map(r=>r.mesh));
  const path=Array.from({length:STEPS+1},()=>new T.Matrix4());
  const slices=Array.from({length:2*JET},()=>new T.Vector4());
  const uniforms={slices:{value:slices},useAir:{value:false},eddies:{value:0}};
  const origin=new T.Vector3(),axis=new T.Vector3(),travel=new T.Vector3();
  const matrix=new T.Matrix4(),past=new T.Matrix4(),wind={};
  function update(a,t,camera,level){
    uniforms.useAir.value=!!a;
    ribbons.forEach(r=>r.mesh.visible=!!a&&level>0);
    if(!a)return;
    uniforms.eddies.value=a.turbulence;
    if(!level)return;
    const seconds=.225;
    for(let i=0;i<=STEPS;i++)poseAt(t-seconds*i/STEPS,path[i]);
    const paths=traceWake(T,path,tips,t,seconds,a);
    ribbons.forEach((r,k)=>r.update(paths[k<3?0:1],camera,t,level,a.turbulence));
  }
  function thermal(a,t,camera,size){
    const ds=12/JET, focal=.5*size.y*camera.projectionMatrix.elements[5];
    for(let i=0;i<JET;i++){
      const d=(i+.5)*ds,s=plumeState(a,d);
      poseAt(t-s.age,matrix);poseAt(t-s.age-.002,past);
      axis.setFromMatrixColumn(matrix,2).normalize();
      travel.setFromMatrixPosition(matrix).sub(origin.setFromMatrixPosition(past)).multiplyScalar(500);
      for(let k=0;k<2;k++){
        origin.copy(nozzles[k]).applyMatrix4(matrix);
        windAt(a,origin.x,origin.y,origin.z,t-s.age*.5,wind);
        const entrained=.54*(1-.435/s.radius);
        origin.addScaledVector(travel,(1-entrained)*s.age).addScaledVector(axis,d);
        origin.x+=wind.x*entrained*s.age;
        origin.y+=wind.y*entrained*s.age+4.905*(1-s.density/a.density)*s.age*s.age;
        origin.z+=wind.z*entrained*s.age;
        origin.applyMatrix4(camera.matrixWorldInverse);
        const z=-origin.z;
        origin.applyMatrix4(camera.projectionMatrix);
        const taper=clamp((JET-i-.5)/4);
        // The display gain makes small angular deflections legible at 720p.
        const amplitude=z>camera.near?focal*ds*s.contrast*taper*5.85/s.radius:0;
        slices[k*JET+i].set((.5+.5*origin.x)*size.x,(.5+.5*origin.y)*size.y,
          focal*s.radius/Math.max(.2,z),amplitude);
      }
    }
  }
  return {uniforms,update,thermal,dispose(){ribbons.forEach(r=>r.dispose());}};
}
