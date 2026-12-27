// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {airSettings,airflowField,opticalField} from "./airflow.mjs";
// Optional, seekable WebGL 2 pass. Sample a rigid aircraft from the original animation clock.
const tau=2*Math.PI;
export function shutterTimes(time,{fps=24,angle=180,samples=5}={}){
  if(!Number.isFinite(time)||!Number.isFinite(fps)||fps<=0||!Number.isFinite(angle)||
     angle<0||angle>360||![1,3,5,7].includes(samples))
    throw new RangeError("Use a finite clock, positive fps, 0 to 360 degrees and 1, 3, 5 or 7 taps");
  // Evaluate the centre last so callers see the exact requested pose on return.
  const result=[],dt=angle/(360*fps*samples);
  if(dt)for(let i=(samples-1)/2;i>=1;i--)result.push(time-i*dt,time+i*dt);
  result.push(time);
  return result;
}

export function cameraRipple(time,load=0,strength=1){
  if(![time,load,strength].every(Number.isFinite)||load<0||load>1||strength<0||strength>2)
    throw new RangeError("Check the camera clock, load and shake strength");
  const t=tau*time,a=(.54+.46*load)*strength;
  return [
    a*(.00185*Math.sin(3.72*t+.71)+.00084*Math.sin(7.31*t)+.00047*Math.cos(9.17*t)),
    a*(.00147*Math.sin(2.51*t)+.00077*Math.cos(5.75*t)+.00036*Math.sin(8.87*t)),
    a*(.0028*Math.sin(1.61*t+.61)+.00143*Math.cos(4.65*t)+.00061*Math.sin(7.29*t))
  ];
}

const noise=`
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float fogNoise(vec2 p){
  vec2 q=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),
             mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);
}`;

// Camera-facing strips are rebuilt from past poses in world space. Depth testing clips
// ribbons against the wing and the rest of the scene. Evaluate the wake before reflection.
function wake(T,wing,side){
  const n=48, geom=new T.PlaneGeometry(1,1,1,n),pos=geom.attributes.position;
  const material=new T.ShaderMaterial({
    uniforms:{clock:{value:0},seed:{value:side*(wing?37:11)},opacityScale:{value:1},isTip:{value:wing}},
    transparent:true,depthTest:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying vec2 strip;
      void main(){
        strip=vec2(uv.x*2.-1.,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:noise+`
      uniform float clock,seed,opacityScale;
      uniform bool isTip;
      varying vec2 strip;
      void main(){
        float a=strip.y, x=strip.x;
        vec2 p=vec2(2.6*x+seed,a*12.-clock*6.9);
        float billow=fogNoise(p)+.47*fogNoise(2.63*p+seed)+.22*fogNoise(p*5.18);
        float bend=(fogNoise(vec2(seed,a*8.-clock*4.2))-.5)*.44;
        float radius=x+(bend+.29*(billow-.81))*smoothstep(0.,.35,a);
        float shell=exp(-radius*radius*4.35);
        float core=exp(-radius*radius*24.)*(1.-smoothstep(0.,.5,a));
        float edge=1.-smoothstep(.73,.999,abs(x));
        float fade=smoothstep(isTip?.002:.041,isTip?.042:.145,a)*(1.-smoothstep(.15,.98,a));
        float density=clamp(.15+billow*.83,0.,1.2);
        float alpha=opacityScale*fade*edge*density*(.80*shell+.29*core);
        vec3 daylight=mix(vec3(.56,.71,.91),vec3(1.,.95,.86),.53+.32*radius+.23*billow);
        gl_FragColor=vec4(daylight,clamp(alpha,0.,.86));
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geom,material);
  mesh.frustumCulled=false;
  mesh.userData.folkexSkip=true;
  mesh.renderOrder=5;
  const points=Array.from({length:n+1},()=>new T.Vector3());
  const v=new T.Vector3(),lateral=new T.Vector3();
  function update(clock,camera,poses,local,load,level){
    mesh.visible=level>0;
    if(!mesh.visible)return;
    const strength=.44+.56*load;
    material.uniforms.opacityScale.value=level*(wing?.87*strength:.66*(.6+.4*strength));
    material.uniforms.clock.value=clock;
    for(let j=0;j<=n;j++){
      const a=j/n, p=points[j].copy(local).applyMatrix4(poses[j]);
      const spin=clock*6.4-a*18.+side;
      p.y-=a*(wing?.49:.23);
      p.y+=a*(.087*Math.sin(spin)+.027*Math.cos(2.3*spin));
      p.x+=side*a*((wing?-.31:.37)+.16*Math.cos(spin));
    }
    for(let j=0;j<=n;j++){
      const a=j/n,p=points[j],width=wing?.046+.64*a:.098+1.28*a;
      lateral.subVectors(points[Math.min(n,j+1)],points[Math.max(0,j-1)])
        .cross(v.subVectors(camera.position,p)).normalize().multiplyScalar(width);
      pos.setXYZ(2*j,p.x-lateral.x,p.y-lateral.y,p.z-lateral.z);
      pos.setXYZ(2*j+1,p.x+lateral.x,p.y+lateral.y,p.z+lateral.z);
    }
    pos.needsUpdate=true;
  }
  return {mesh,update,dispose(){mesh.removeFromParent();geom.dispose();material.dispose();}};
}

// Use the projected nozzle axis and apparent radius. Distort only the air behind each exit.
const composite=noise+`
uniform float clock,power;
`+opticalField+`
uniform sampler2D images[TAPS];
uniform vec4 starts[2],ends[2];
uniform vec2 resolution;
varying vec2 screen;
vec2 refractJet(vec2 pixel,vec4 start,vec4 end,float seed){
  vec2 delta=end.xy-start.xy;
  float lengthPx=length(delta);
  if(start.w<.5||lengthPx<.01)return vec2(0.);
  vec2 along=delta/lengthPx, across=vec2(-along.y,along.x);
  vec2 d=pixel-start.xy;
  float u=dot(d,along)/lengthPx;
  if(u<=0.||u>=1.)return vec2(0.);
  float radius=mix(start.z,end.z,u);
  float x=dot(d,across)/radius;
  if(abs(x)>=1.)return vec2(0.);
  float mask=smoothstep(.97,1.46,length(d)/max(1.,start.z))*smoothstep(.02,.23,u)*(1.-smoothstep(.49,1.,u))*(1.-smoothstep(.3,1.,abs(x)));
  vec2 p=vec2(x*3.6+seed,u*10.8-clock*8.6);
  p.x+=.53*sin(3.5*p.y+.52*p.x)+.42*fogNoise(p+seed);
  vec2 warp=vec2(fogNoise(p),fogNoise(p+18.32))-.5;
  warp+=.61*(vec2(fogNoise(p*2.41+3.),fogNoise(p*2.67))-.5);
  warp+=.24*(vec2(fogNoise(p*4.53),fogNoise(p*4.91+3.2))-.5);
  return mask*power*min(12.,start.z*.18)*(across*warp.x+along*warp.y);
}
void main(){
  vec2 uv=screen;
  if(power>0.){
    vec2 p=screen*resolution;
    vec2 w=useAir?thermalGradient(p):refractJet(p,starts[0],ends[0],17.)+refractJet(p,starts[1],ends[1],57.);
    // One expanding plume can overlap the opposite rim in a banked rear view. Guard both.
    for(int j=0;j<2;j++)if(starts[j].w>.5){
      float dist=length(p-starts[j].xy)/max(1.,starts[j].z);
      w*=smoothstep(1.07,1.46,dist);
    }
    uv=clamp(uv+w/resolution,.5/resolution,1.-.5/resolution);
  }
  vec3 linear=vec3(0.);
  // Framebuffer colors are already display mapped. Average in display-linear light.
  #if TAPS > 0
    linear+=sRGBTransferEOTF(texture2D(images[0],uv)).rgb;
  #endif
  #if TAPS > 1
    linear+=sRGBTransferEOTF(texture2D(images[1],uv)).rgb;
  #endif
  #if TAPS > 2
    linear+=sRGBTransferEOTF(texture2D(images[2],uv)).rgb;
  #endif
  #if TAPS > 3
    linear+=sRGBTransferEOTF(texture2D(images[3],uv)).rgb;
  #endif
  #if TAPS > 4
    linear+=sRGBTransferEOTF(texture2D(images[4],uv)).rgb;
  #endif
  #if TAPS > 5
    linear+=sRGBTransferEOTF(texture2D(images[5],uv)).rgb;
  #endif
  #if TAPS > 6
    linear+=sRGBTransferEOTF(texture2D(images[6],uv)).rgb;
  #endif
  gl_FragColor=sRGBTransferOETF(vec4(linear/float(TAPS),1.));
}`;

export function flightEffects(T,{renderer,scene,camera,poseAt,nozzles,tips,trailSeconds=.16}){
  if(!renderer?.isWebGLRenderer||!scene?.isScene||!camera?.isPerspectiveCamera||
     typeof poseAt!=="function"||!Number.isFinite(trailSeconds)||trailSeconds<=0||
     ![nozzles,tips].every(p=>Array.isArray(p)&&p.length===2&&
       p.every(v=>v?.isVector3&&[v.x,v.y,v.z].every(Number.isFinite))))
    throw new TypeError("Provide the renderer, perspective camera, pose sampler and two pairs of local anchors");
  const ribbons=[wake(T,false,-1),wake(T,false,1),wake(T,true,-1),wake(T,true,1)];
  const anchors=[...nozzles,...tips],traces=Array.from({length:49},()=>new T.Matrix4());
  const group=new T.Group();
  group.visible=false;group.userData.folkexSkip=true;
  group.add(...ribbons.map(r=>r.mesh));scene.add(group);
  const field=airflowField(T,group,nozzles,tips,poseAt);
  const images=[],quad=new T.Scene(),view=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const size=new T.Vector2(),starts=nozzles.map(()=>new T.Vector4()),ends=nozzles.map(()=>new T.Vector4());
  let closed=false;
  const uniforms={...field.uniforms,resolution:{value:size},starts:{value:starts},ends:{value:ends},
    clock:{value:0},power:{value:0},images:{value:images}};
  const mat=new T.ShaderMaterial({defines:{TAPS:1},uniforms,depthWrite:false,depthTest:false,toneMapped:false,
    vertexShader:`varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:composite});
  const plane=new T.PlaneGeometry(2,2);
  quad.add(new T.Mesh(plane,mat));
  function ensure(count){
    const dims=renderer.getDrawingBufferSize(new T.Vector2());
    if(!dims.equals(size)||images.length!==count){
      images.forEach(t=>t.dispose());images.length=0;size.copy(dims);
      for(let i=0;i<count;i++){
        const texture=new T.FramebufferTexture(size.x,size.y);
        texture.minFilter=texture.magFilter=T.LinearFilter;
        images.push(texture);
      }
      mat.defines.TAPS=count;mat.needsUpdate=true;
    }
  }
  function point(dest,local,reach,radius){
    const v=local.clone();v.z+=reach;
    v.applyMatrix4(traces[0]).applyMatrix4(camera.matrixWorldInverse);
    const z=-v.z;
    v.applyMatrix4(camera.projectionMatrix);
    dest.set((.5+.5*v.x)*size.x,(.5+.5*v.y)*size.y,
      .5*size.y*camera.projectionMatrix.elements[5]*radius/Math.max(z,.1),z>camera.near?1:0);
  }
  function render(time,place,{fps=24,angle=180,samples=5,shake=1,heat=1,vapor=1,airflow=null}={}){
    if(closed||renderer.getRenderTarget()!==null||renderer.outputColorSpace!==T.SRGBColorSpace||
        ![shake,heat,vapor].every(x=>Number.isFinite(x)&&x>=0&&x<=2))
      throw new Error("Use a live sRGB canvas and effect weights from 0 to 2");
    const air=airflow===null?null:airSettings(airflow);
    const times=shutterTimes(time,{fps,angle,samples}),post=times.length>1||heat>0;
    if(post)ensure(times.length);
    try{
      for(const [i,t] of times.entries()){
        const load=place(t),[pitch,yaw,roll]=cameraRipple(t,load,shake);
        camera.rotateX(pitch);camera.rotateY(yaw);camera.rotateZ(roll);
        camera.updateMatrixWorld();
        group.visible=vapor>0;
        field.update(air,t,camera,vapor);
        for(const r of ribbons)r.mesh.visible=!air&&vapor>0;
        if(vapor>0&&!air){
          for(let j=0;j<traces.length;j++)poseAt(t-trailSeconds*j/(traces.length-1),traces[j]);
          ribbons.forEach((r,k)=>r.update(t,camera,traces,anchors[k],load,vapor));
        }else if(heat>0)poseAt(t,traces[0]);
        renderer.render(scene,camera);
        if(post)renderer.copyFramebufferToTexture(images[i]);
      }
      if(post){
        uniforms.clock.value=time;uniforms.power.value=heat;
        if(air&&heat>0)field.thermal(air,time,camera,size);
        if(heat>0)for(let k=0;k<2;k++){
          point(starts[k],nozzles[k],0,.72);
          point(ends[k],nozzles[k],8.5,1.27);
          starts[k].w*=ends[k].w;
        }
        renderer.render(quad,view);
      }
    }finally{group.visible=false;}
  }
  return {render,dispose(){
    if(closed)return;
    closed=true;field.dispose();group.removeFromParent();ribbons.forEach(r=>r.dispose());
    images.forEach(t=>t.dispose());plane.dispose();mat.dispose();
  }};
}
