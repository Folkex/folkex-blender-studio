// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A compact, stackless hierarchy for one rigid airframe. Stored in local coordinates.
export function hierarchy(T,root){
  root.updateMatrixWorld(true);
  const inv=root.matrixWorld.clone().invert(),faces=[];
  let parts=0;
  root.traverse(o=>{
    if(!o.isMesh||o.material.transparent)return;
    const mat=o.material,geo=o.geometry,position=geo.attributes.position;
    const transform=inv.clone().multiply(o.matrixWorld);
    const emitted=mat.isShaderMaterial&&geo.type==="CircleGeometry";
    if(!emitted&&!mat.color)throw new Error("Missing airframe reflectance");
    const color=emitted?[-1,0,0]:mat.color.toArray();
    const points=Array.from({length:position.count},(_,i)=>
      new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(transform));
    const at=i=>points[geo.index?geo.index.getX(i):i];
    if(!emitted)parts++;
    for(let i=0;i<(geo.index?.count??position.count);i+=3){
      const a=at(i),b=at(i+1),c=at(i+2);
      const ab=b.clone().sub(a),ac=c.clone().sub(a);
      if(ab.clone().cross(ac).lengthSq()<1e-16)continue;
      faces.push({a,b,c,ab,ac,color,center:a.clone().add(b).add(c).multiplyScalar(1/3)});
    }
  });
  if(!faces.length)throw new Error("Empty aircraft");
  const raw=[];
  function split(list){
    const box=new T.Box3(),mid=new T.Box3();
    for(const f of list){
      box.expandByPoint(f.a).expandByPoint(f.b).expandByPoint(f.c);
      mid.expandByPoint(f.center);
    }
    box.expandByScalar(.0002);
    const p=raw.length,leaf=list.length<=6;
    raw.push(...box.min.toArray(),0,...box.max.toArray(),leaf?list.length:0);
    if(leaf){
      for(const f of list)raw.push(...f.a.toArray(),f.color[0],...f.ab.toArray(),
        f.color[1],...f.ac.toArray(),f.color[2]);
    }else{
      const d=mid.getSize(new T.Vector3());
      const axis=d.x>=d.y&&d.x>=d.z?"x":d.y>=d.z?"y":"z";
      list.sort((a,b)=>a.center[axis]-b.center[axis]);
      const k=list.length>>1;
      split(list.slice(0,k));split(list.slice(k));
    }
    raw[p+3]=raw.length/4;
  }
  split(faces);
  const rows=Math.ceil(raw.length/4096);
  const buffer=new Float32Array(rows*4096);buffer.set(raw);
  const tree=new T.DataTexture(buffer,1024,rows,T.RGBAFormat,T.FloatType);
  tree.needsUpdate=true;
  return {tree,parts,triangles:faces.length};
}

const query=`
uniform highp sampler2D uTree,uGround;
uniform mat4 uBody,textureMatrix;
vec4 word(int address){return texelFetch(uTree,ivec2(address&1023,address>>10),0);}
bool castJet(vec3 o,vec3 d,out vec3 n,out vec3 paint,out vec3 positionHit){
  vec3 inv=1./(d+vec3(1.e-9));
  float best=84.;
  int pos=0,end=int(word(0).w);
  for(int j=0;j<640;j++){
    if(pos>=end)break;
    vec4 lo=word(pos),hi=word(pos+1);
    vec3 a=(lo.xyz-o)*inv,b=(hi.xyz-o)*inv,nearT=min(a,b),farT=max(a,b);
    float start=max(max(nearT.x,nearT.y),max(.001,nearT.z));
    float stop=min(min(farT.x,farT.y),min(best,farT.z));
    if(stop<start){pos=int(lo.w);continue;}
    pos+=2;
    for(int i=0;i<6;i++){
      if(i>=int(hi.w))break;
      vec4 p=word(pos),ab=word(pos+1),ac=word(pos+2);
      pos+=3;
      vec3 q=cross(d,ac.xyz);
      float det=dot(ab.xyz,q);
      if(abs(det)<1.e-9)continue;
      vec3 rel=o-p.xyz;
      float u=dot(rel,q)/det;
      if(u<0.||u>1.)continue;
      vec3 r=cross(rel,ab.xyz);
      float v=dot(d,r)/det;
      if(v<0.||u+v>1.)continue;
      float t=dot(ac.xyz,r)/det;
      if(t<.001||t>=best)continue;
      best=t;
      n=normalize(cross(ab.xyz,ac.xyz))*sign(det);
      paint=vec3(p.w,ab.w,ac.w);
    }
  }
  positionHit=o+best*d;
  return best<84.;
}
float aboveHill(vec3 pt){
  vec2 uv=(pt.xz+vec2(2560.,3800.))/5120.;
  if(min(uv.x,uv.y)<.0||max(uv.x,uv.y)>1.)return 10000.;
  return pt.y-texture2D(uGround,uv).r;
}
float castHill(vec3 org,vec3 d){
  float last=.0,stepLen=9.;
  for(int i=0;i<54;i++){
    float nextT=last+stepLen;
    if(aboveHill(org+d*nextT)<0.){
      for(int j=0;j<5;j++){
        float t=.5*(last+nextT);
        if(aboveHill(org+d*t)<0.)nextT=t;else last=t;
      }
      return nextT;
    }
    last=nextT;stepLen=min(stepLen*1.116,125.);
  }
  return 8200.;
}
`;
const reflectScene=`
  vec3 jetO=(uBody*vec4(vWorld,1.)).xyz;
  mat3 orient=mat3(uBody);
  vec3 rayN=normalize(mix(vec3(0.,1.,0.),n,.275*resolved+.015));
  vec3 ray=reflect(-v,rayN);
  ray.y=max(ray.y,.006);
  ray=normalize(ray);
  float distanceHit=castHill(vec3(p.x,max(.05,vWorld.y),p.y),ray);
  vec3 hit=vWorld+ray*distanceHit;
  // Reproject the ray hit into the current mirrored material pass for radiance.
  vec4 lookup=textureMatrix*vec4(hit.x,-hit.z,hit.y,1.);
  vec2 centre=clamp(lookup.xy/max(.001,lookup.w),.012,.988);
  vec2 axis=width*vec2(.048,.106)*(.56+.44*(1.-ndv));
  vec3 refl=texture2D(tDiffuse,centre).rgb*.32;
  for(int i=0;i<8;i++){
    float phi=.785398163*float(i);
    refl+=.085*texture2D(tDiffuse,centre+axis*vec2(cos(phi),sin(phi))).rgb;
  }
  vec3 normalHit,paint,contact;
  if(length(jetO)<78.){
    vec3 toSun=orient*uSun;
    if(castJet(jetO,toSun,normalHit,paint,contact))value.a=0.;
    vec3 rd=orient*ray;
    if(castJet(jetO,rd,normalHit,paint,contact)&&length(contact-jetO)<distanceHit){
      vec3 wn=normalHit*orient;
      vec3 tint=mix(vec3(.10,.20,.27),value.rgb,smoothstep(-1.,.85,wn.y));
      vec3 lit=paint*(tint+max(dot(normalHit,toSun),0.)*vec3(2.85,1.53,.85)*value.a);
      if(paint.x<0.){
        float rad=length(vec2(abs(contact.x)-.96,contact.y))/.457;
        lit=vec3(1.,.42,.125)*pow(max(0.,1.-rad),.79)*5.1+vec3(.47,.07,.012);
      }
      refl=lit+.012*refl;
    }
  }
`;

export function rayWater(T,sea,ship,surface){
  const m=sea.material,source=m.fragmentShader;
  const a=source.indexOf("vec2 uv=projected.xy"),b=source.indexOf("float path=depth",a);
  if(a<0||b<=a||!m.uniforms.uGather)throw new Error("Install valley radiance before ray water");
  const data=Uint8Array.from(atob(surface),c=>c.charCodeAt(0));
  if(data.length!==4*512*512)throw new Error("Check ray surface");
  const ground=new T.DataTexture(new Float32Array(data.buffer),512,512,T.RedFormat,T.FloatType);
  ground.minFilter=ground.magFilter=T.LinearFilter;ground.needsUpdate=true;
  const {tree,triangles,parts}=hierarchy(T,ship);
  const body=new T.Matrix4();
  Object.assign(m.uniforms,{uTree:{value:tree},uGround:{value:ground},uBody:{value:body}});
  m.fragmentShader=query+source.slice(0,a)+reflectScene+source.slice(b);
  m.needsUpdate=true;
  const capture=sea.onBeforeRender;
  sea.onBeforeRender=function(...args){
    body.copy(ship.matrixWorld).invert();
    const was=ship.visible;
    ship.visible=false;
    try{capture.apply(this,args)}finally{ship.visible=was}
  };
  return {triangles,parts};
}
