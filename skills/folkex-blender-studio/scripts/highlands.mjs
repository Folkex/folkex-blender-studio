// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A cross-section of bedrock and scree along a protected flight corridor, in metres.
export function field(seed=85){
  if(!Number.isSafeInteger(seed))throw new TypeError("Expected integer seed");
  const hash=(a,b)=>{
    let x=Math.imul(a+seed,374761393)^Math.imul(b,668265263);
    x=Math.imul(x^(x>>>13),1274126177);return ((x^(x>>>16))>>>0)/4294967296;
  };
  const smooth=v=>v*v*(3-2*v),mix=(a,b,t)=>a+(b-a)*t;
  return (x,z)=>{
    const a=Math.floor(x),b=Math.floor(z),u=smooth(x-a),v=smooth(z-b);
    return mix(mix(hash(a,b),hash(a+1,b),u),mix(hash(a,b+1),hash(a+1,b+1),u),v);
  };
}
export function relief(seed=85){
  const n=field(seed);
  return (d,k,side)=>{
    const s=side*230,z=d+s*8;
    const edge=24+12*n(d/78,s)+33*n(d/187,s+5)**2+4*n(d/16,s+2);
    const u=k**1.62*1030,x=u+edge;
    const warped=z+46*n(x/68,z/96)+7*n(x/23,z/31);
    let ridge=0;
    for(let i=0,scale=198;i<6;i++,scale*=.47){
      const r=1-Math.abs(2*n(x/scale,warped/scale)-1);
      ridge+=r*r*scale*.78;
    }
    const cut=n(z/105,side*64);
    const run=u*(.28+.24*cut)+(.37+cut)*ridge*(1-Math.exp(-u/130));
    const bench=(1-Math.exp(-u/22))*(1.8*Math.sin(run*.38)+3.6*Math.sin(run*.14));
    const h=-3+run+bench+Math.min(1,u/25)*(n(x*.36,z*.34)-.55)*3.8;
    return [side*x,h,n(u/45,z/52)];
  };
}
// Change only the index buffer. Adjacent bands always share a complete row.
export function bands(at,level){
  const scale={low:.44,medium:.68,high:1,ultra:1.45}[level];
  if(!scale||!Number.isFinite(at))throw RangeError("Invalid terrain view");
  const near=200*Math.floor(at/200);
  return [near-400,near+200+300*scale,near+200+760*scale,near+3200];
}
function strips(T,g,w,h){
  const original=g.index,indices=new T.BufferAttribute(new Uint32Array(original.count),1).setUsage(T.DynamicDrawUsage);
  let prior="";
  return (station,tier,enabled)=>{
    if(!enabled){g.setIndex(original);g.setDrawRange(0,Infinity);prior="";return}
    const bounds=bands(station,tier),key=bounds.join(",");
    if(key===prior)return;
    prior=key;
    let n=0;
    for(let y=0;y<h;){
      const z=y*5-160;
      if(z<bounds[0]){y++;continue}
      if(z>=bounds[3])break;
      const next=Math.min(h,y+(z<bounds[1]?1:z<bounds[2]?3:8));
      for(let x=0;x<w;x++){
        const a=y*(w+1)+x,b=next*(w+1)+x;
        const buf=indices.array;
        buf[n++]=a;buf[n++]=b;buf[n++]=a+1;buf[n++]=b;buf[n++]=b+1;buf[n++]=a+1;
      }
      y=next;
    }
    indices.clearUpdateRanges();indices.addUpdateRange(0,n);indices.needsUpdate=true;
    g.setIndex(indices);g.setDrawRange(0,n);
  };
}
// Exposed seams climb in steps along a jointed escarpment. Horizontal offsets
// stay outside the protected bed. The edge is unchanged at k = 0.
export function escarpment(seed=85){
  const rock=relief(seed),f=field(seed+41),sat=v=>Math.min(1,Math.max(0,v));
  return (d,k,side)=>{
    const [x,y,t]=rock(d,k,side),u=1030*k**1.62;
    const ridge=f(d/260,side+43),joint=f(d/37,side-5),rift=f(d/12,side);
    const start=11+ridge*23+joint*29,wall=.5+.5*Math.sin(d*.007+side*1.85);
    const exposure=sat((wall+ridge*.82-.43)*1.7);
    const toe=(u-start+rift*4)/(16+8*joint);
    const step=sat(toe),crest=sat((toe-1.4)/1.3);
    const face=(23+82*joint+66*ridge)*exposure*step;
    const h=y+face*Math.exp(-Math.max(0,u-135)/240)+
      crest*(f(d/99,u/104)*150+42*f(d/26,u/37))*Math.min(1,u/80);
    const shelf=exposure*step*(1-crest)*(8+6*rift+3*Math.sin(h*.13));
    return [side*(Math.abs(x)-Math.min(u*.69,shelf)),h,t];
  };
}
// Reshape only the visual bank. Keep the toe, route and original host sampler untouched.
export function spurSection(d,x,h){
  if(h<=6)return [x,h];
  const s=Math.sign(x),r=Math.abs(x);
  const ramp=t=>{const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u)};
  const pulse=(t,w)=>Math.exp(-((t/w)**2));
  const along=d+(.33*r+62)*s+31*Math.sin(.013*d+s);
  const cut=Math.max(pulse(along-232,111),pulse(along-932,157),
    pulse(along-1780,198),pulse(along-2550,139),pulse(along-3320,119));
  const relief=ramp((h-6)/52),back=ramp((r-310)/275);
  const fold=.5+.5*Math.sin(along*.017+1.8*s+.47*Math.sin(r*.053));
  const face=.84+.31*fold-.87*cut;
  const shoulder=28+.18*r+17*fold;
  const open=Math.max(8,Math.min(h*face,shoulder+.26*h*fold)+.08*h);
  const near=h*face*(1-cut)+open*cut;
  const crown=h*.91+74*Math.sin(along*.024+s*1.1)+125*fold;
  const crest=near*(1-back)+Math.max(60,crown)*back;
  return [s*(r+relief*(1-back)*(14+cut*119+12*fold)),h+(crest-h)*relief];
}
// Lower a saddle between two offset ridges. Heights refer to the river datum.
// The protected toe has no horizontal or vertical displacement.
export function ridgeline({height=238,setback=355,protectedWidth=32,seed=607}={}){
  if(![height,setback,protectedWidth].every(x=>Number.isFinite(x)&&x>0)||
     setback<protectedWidth+60)throw RangeError("Invalid ridge envelope");
  const noise=field(seed),ramp=t=>{const v=Math.min(1,Math.max(0,t));return v*v*(3-2*v)};
  return (d,x,y)=>{
    const r=Math.abs(x),side=Math.sign(x);
    if(y<=18||r<=protectedWidth)return [x,y];
    const station=d+side*(.36*r+91)+55*(noise(d/210,side)-.5);
    const spine=noise(station/234,side+19),notch=noise(station/77,r/128);
    const fin=1-Math.abs(2*noise(station/135,side+41)-1);
    const w=ramp((y-18)/46)*ramp((r-protectedWidth)/42);
    const u=r/setback;
    const shoulder=.14+.27*spine+.16*notch+.085*fin*fin;
    const rise=Math.exp(-(((u-1.03-.15*spine)/.31)**2));
    const rim=Math.exp(-(((u-2.06+.19*notch)/.39)**2));
    const back=noise((d-.27*r*side)/298,side+5);
    const crest=height*(shoulder+rise*(.09+.46*spine+.33*fin**3)+rim*(.38+.71*back+.31*notch));
    const relief=crest*(1-Math.exp(-y/crest))+.047*y;
    const offset=w*setback*(.036+.23*(1-spine)**2+.045*notch);
    return [side*(r+offset),y+(relief-y)*w];
  };
}
export function highlands(T,bend,{seed=85,scarps=false,profile=false,skyline=null}={}){
  const sample=scarps?escarpment(seed):relief(seed),noise=field(seed+2),root=new T.Group(),points=[],stones=[];
  const stone=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.87});
  const w=104,h=920,updates=[];
  for(const side of [-1,1]){
    const geo=new T.PlaneGeometry(1,1,w,h),v=geo.attributes.position;
    const colors=new Float32Array(v.count*3),rock=new T.Color(),tree=new T.Color(0x42643c),snow=new T.Color(0xe5eef5);
    for(let i=0;i<v.count;i++){
      const row=Math.floor(i/(w+1)),col=i%(w+1);
      const d=-160+row*5+(noise(i,side)-.5)*2.4;
      const raw=sample(d,col/w,side);
      const base=profile?spurSection(d,raw[0],raw[1]):raw;
      const [x,y]=skyline?skyline(d,base[0],base[1]):base;
      v.setXYZ(i,bend(d)+x,y,-d);
    }
    geo.computeVertexNormals();
    if(scarps)stone.flatShading=true;
    const norm=geo.attributes.normal;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),d=-v.getZ(i),up=Math.abs(norm.getY(i));
      const a=noise(x*.07,d*.07),b=noise(x*.012,d*.012),q=noise(x*2,d*2);
      const slope=Math.min(1,Math.max(0,(up-.35)*2.5));
      const ice=Math.min(1,Math.max(0,(y-112-83*(1-slope)+64*(b-.5)+18*q)/18));
      rock.set(0x817873).lerp(tree,slope*(1-ice)*(.5+.47*a))
        .lerp(snow,ice).multiplyScalar((.62+.5*a+.28*q)*(.65+.35*up));
      rock.toArray(colors,i*3);
      if(up>.58&&y>1.4&&y<118&&q<.43+b*.34&&a>.21)points.push([x,y,d,3+b*8+q*5,up]);
      if(y>-.5&&y<6&&q<.46)stones.push([x,y,d,a,q]);
    }
    geo.setAttribute("color",new T.BufferAttribute(colors,3));
    root.add(new T.Mesh(geo,stone));updates.push(strips(T,geo,w,h));
  }
  const bank=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),
    new T.MeshStandardMaterial({color:0x756e65,flatShading:true}),stones.length);
  const temp=new T.Object3D();
  stones.forEach(([x,y,d,a,q],i)=>{
    temp.position.set(x,y-.34,-d);temp.scale.set(1.2+a*3,.55+q*4,1+a*2.2);
    temp.rotation.set(a,q*7,a*.5);temp.updateMatrix();bank.setMatrixAt(i,temp.matrix);
  });
  root.add(bank);
  return {root,points,update(d,tier,active){for(const f of updates)f(d,tier,active)},dispose(){
    root.removeFromParent();root.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose()});
    stone.dispose();bank.material.dispose();
  }};
}

// A seamless packed relief tile. Red and green are slopes, blue is height,
// alpha marks mineral veins. Reuse the same samples for surface weathering.
export function mineralTile(n=256){
  if(!Number.isInteger(n)||n<16||n>1024)throw RangeError("Invalid rock resolution");
  const index=(x,y)=>(y+n)%n*n+(x+n)%n;
  const h=new Float32Array(n*n),pixels=new Uint8Array(n*n*4),f=field(673);
  const tile=(u,v,r)=>((1-u)*f(u*r,v*r)+u*f((u-1)*r,v*r))*(1-v)
    +v*((1-u)*f(u*r,(v-1)*r)+u*f((u-1)*r,(v-1)*r));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=x/n,v=y/n,w=tile(u,v,5);
    let z=.24*w;
    for(let i=0;i<5;i++)z+=Math.abs(2*tile(u,v,6<<i)-1)*.43*.72**i;
    const cut=Math.exp(-70*Math.abs(tile(u,v,7)+.13*w-.52));
    h[index(x,y)]=Math.max(0,Math.min(1,z-.24*cut));
    pixels[index(x,y)*4+3]=255*cut;
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=index(x,y);
    const slope=v=>Math.min(255,Math.max(0,128+v*329));
    pixels[i*4]=slope(h[index(x-1,y)]-h[index(x+1,y)]);
    pixels[i*4+1]=slope(h[index(x,y-1)]-h[index(x,y+1)]);
    pixels[i*4+2]=255*h[i];
  }
  return pixels;
}
export function mineralFinish(T,material){
  const map=new T.DataTexture(mineralTile(),256,256);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
  map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
  const control={value:false},deposits={value:false},prior=material.onBeforeCompile;
  material.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    shader.uniforms.bedrock={value:map};shader.uniforms.bedrockOn=control;shader.uniforms.deposits=deposits;
    shader.vertexShader="varying vec3 rockPos;\n"+shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nrockPos=(modelMatrix*vec4(position,1.)).xyz;");
    shader.fragmentShader=`varying vec3 rockPos;
      uniform sampler2D bedrock;
      uniform bool bedrockOn,deposits;
      vec4 minerals(vec2 p){
        return texture2D(bedrock,p*.021)*.69+texture2D(bedrock,p*.125)*.31;
      }
    `+shader.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      if(bedrockOn){
        vec3 wn=normalize(normal*mat3(viewMatrix));
        vec3 w=pow(abs(wn),vec3(4.));w/=dot(w,vec3(1.));
        vec4 a=minerals(rockPos.zy),b=minerals(rockPos.xz),c=minerals(rockPos.xy);
        vec4 tile=a*w.x+b*w.y+c*w.z;
        vec3 slope=vec3(0.,a.g-.5,a.r-.5)*w.x+vec3(b.r-.5,0.,b.g-.5)*w.y+vec3(c.r-.5,c.g-.5,0.)*w.z;
        float amount=1.-smoothstep(120.,630.,length(vViewPosition));
        normal=normalize(normal+mat3(viewMatrix)*(slope-wn*dot(wn,slope))*.87*amount);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.91,.96,1.)*(.29+1.26*tile.b)*(1.-.76*tile.a),.45+.55*amount);
        roughnessFactor=clamp(.55+.41*tile.b+.18*tile.a,.45,.98);
      }
      if(deposits){
        vec3 nw=normalize(normal*mat3(viewMatrix));
        float up=max(nw.y,0.);
        vec2 uv=vec2(rockPos.x+rockPos.z*.83,rockPos.y+.21*rockPos.x);
        float q=texture2D(bedrock,uv/78.).b;
        float chips=texture2D(bedrock,uv/12.).b;
        float ledge=smoothstep(.29,.86,up+.14*(chips-.5));
        float wet=1.-smoothstep(.6,5.+q*4.,rockPos.y);
        float frost=ledge*smoothstep(90.,142.,rockPos.y+66.*(q-.5));
        float moss=ledge*(1.-smoothstep(38.,100.,rockPos.y))*smoothstep(.18,.58,q+.21*chips);
        float cut=pow(1.-abs(2.*q-1.),4.)*(1.-ledge);
        diffuseColor.rgb*=.65+.32*chips-.34*cut;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.137,.038)*(.36+chips),moss*.8);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.79,.88)*(.68+.54*chips),frost);
        diffuseColor.rgb*=1.-.51*wet;
        roughnessFactor=mix(mix(roughnessFactor,.94,frost),.22+.15*chips,wet);
      }
    `);
  };
  material.needsUpdate=true;
  return {update(on,cover){control.value=!!on;deposits.value=!!cover},dispose(){material.onBeforeCompile=prior;material.needsUpdate=true;map.dispose()}};
}

// Place a buried pivot on a triangle of the render mesh, including its row jitter.
export function scatterSite(a,b,c,u,v){
  const x=Math.sqrt(Math.max(0,Math.min(1,u))),w=Math.max(0,Math.min(1,v));
  return a.map((q,i)=>(1-x)*q+x*((1-w)*b[i]+w*c[i]));
}
// Flat exfoliation, jointed granite and broken crystalline boulders.
export function rockPoint(x,y,z,kind){
  if(![0,1,2,3].includes(kind))throw RangeError("Rock family");
  const p=x*3.6+z*1.38+kind*8,layer=y+.14*x-.17*z;
  const split=Math.exp(-14*Math.abs(Math.sin(layer*5.3+.28*Math.sin(p))));
  const seam=Math.abs(Math.sin(p+.36*Math.cos(z*5)+y*.65));
  const vein=.5+.5*Math.sin(14*layer+Math.sin(p*.64));
  const edge=1-.17*split-.115*seam+.12*Math.sin(z*6.7+x*3.4+kind);
  const power=[.79,.63,.49,.66][kind],cut=q=>Math.sign(q)*Math.pow(Math.abs(q),power);
  const shape=[cut(x)*edge+.15*y,cut(y)*edge*(kind===1?.75:1)+.17*z,cut(z)*edge];
  const shade=(.55+.27*vein+.22*seam)*(1-.63*split)*(.52+.45*(y+1));
  return {shape,shade};
}
export function talusMesh(T,kind){
  const g=new T.IcosahedronGeometry(1,kind===0?0:kind===3?3:2),v=g.attributes.position,colors=[];
  for(let i=0;i<v.count;i++){
    const {shape,shade}=rockPoint(v.getX(i),v.getY(i),v.getZ(i),kind);
    v.setXYZ(i,...shape);
    const snow=kind===3?Math.max(0,Math.min(1,4*(shape[1]+.13*shape[0]-.22))):0;
    const k=shade*(kind===3?.134:1);
    colors.push(k+.71*snow,k*.92+.77*snow,k*.86+.87*snow);
  }
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  g.computeBoundingSphere();return g;
}
// Preserve the exact support point on the bank triangle. Burial is measured vertically.
// Sorted fines collect on the strand. The source joint controls slab orientation and aspect.
export function depositSite(h,d,side,primary,r,q,t){
  const {joint,tilt}=rockUnit(d,side);
  const worn=Math.max(0,Math.min(1,(2.5-h)/2.7));
  const kind=primary?(joint>.31?2:1):0;
  const size=r*(primary?.78+.41*q:(.32+.67*t)*(1-.58*worn));
  const height=size*(primary?(kind===1?.56:.93):.45-.15*worn);
  return {kind,scale:[size*(.81+.6*q),height,size*(kind===1?1.56:.84+.35*t)],
    burial:height*(.16+.13*worn),rotation:[tilt+.23*(q-.5),joint*.82+side*.41+t*.91,side*tilt]};
}
// Vertical ray through the actual triangle soup. Negative distance means penetration.
// Pass world-space vertices from a single transformed, non-indexed near rock.
export function soleDistance(v,x,y,z){
  let low=Infinity;
  for(let i=0;i<v.length;i+=9){
    const bx=v[i+3]-v[i],bz=v[i+5]-v[i+2],cx=v[i+6]-v[i],cz=v[i+8]-v[i+2];
    const det=bx*cz-bz*cx;
    if(Math.abs(det)<1e-12)continue;
    const dx=x-v[i],dz=z-v[i+2],u=(dx*cz-dz*cx)/det,w=(dz*bx-dx*bz)/det;
    if(u>=-1e-7&&w>=-1e-7&&u+w<=1.0000001)
      low=Math.min(low,v[i+1]*(1-u-w)+u*v[i+4]+w*v[i+7]-y);
  }
  return low;
}
// Sort fragments by elevation and distance across a widening runout.
// Keep the ground anchor immutable. All dimensions are in metres.
export function rockFan(d,side,h,q,primary=true){
  if(![-1,1].includes(side)||![d,h,q].every(Number.isFinite))throw RangeError("Invalid talus site");
  const toe=Math.max(0,Math.min(1,1-h/16));
  const station=d+side*(.27*h+13*Math.sin(d*.011))+6*Math.sin(.052*d+side);
  const width=.29+.53*toe;
  const joint=rockUnit(station,side).joint;
  const channel=Math.max(0,1-Math.abs(joint)/width);
  const run=channel*(.52+.48*Math.cos(.034*station+side)**2);
  const water=Math.max(0,1-Math.abs(h-.28)/1.95);
  const stack=primary&&q>.62?water*run:0;
  const size=primary?.32+run*(1.68-.67*toe)+.34*(1-toe)*q:.49+toe*(.45+1.21*run);
  return {size,height:size*(primary?.66+.54*run:.56)+stack*1.8,run,stack};
}
export function scree(T,valley,seed=519,bend=null,fanBanks=false){
  const noise=field(seed),shards=new T.Group(),groups=new Map();
  const sorted=new Map(),support={blocks:0,gaps:0,minimum:Infinity,maximum:0,maxError:0};
  const fan=fanBanks?support.fan={tested:0,unsupported:0,stacks:0,minOffset:Infinity}:null;
  const feet=support.feet={slabs:0,tested:0,overhangs:0,unsupported:0,min:Infinity,max:-Infinity,stations:[]};
  const banks=valley.root.children.slice(0,2),old=valley.root.children[2];
  const material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.84});
  const damp={value:false},strand={value:false},washLine={value:false};
  material.onBeforeCompile=shader=>{
    shader.uniforms.washLine=washLine;shader.uniforms.damp=damp;shader.uniforms.strand=strand;
    shader.vertexShader="varying vec3 blockWorld;\n"+shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nblockWorld=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;");
    shader.fragmentShader="varying vec3 blockWorld; uniform bool damp,strand,washLine;\n"+shader.fragmentShader.replace(
      "#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      if(damp){
        float h=blockWorld.y+.32*sin(dot(blockWorld,vec3(2.1,4.,.37)));
        float wet=1.-smoothstep(.07,2.95,h);
        if(strand){
          float edge=.14*sin(blockWorld.x*4.+blockWorld.z*1.3)+.09*sin(blockWorld.z*8.1);
          if(washLine)edge+=.32*sin(blockWorld.z*.19)+.23*cos(blockWorld.x*.93+blockWorld.z*.4);
          wet=1.-smoothstep(.03,1.76,blockWorld.y+edge);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.21,.16),.42*(1.-smoothstep(.2,1.4,blockWorld.y)));
        }
        float seam=abs(sin(h*4.6+sin(blockWorld.z*1.2)));
        diffuseColor.rgb*=vec3(.56,.58,.61)*(.52+.48*seam)*(1.-.53*wet);
        roughnessFactor=mix(.87,.17,wet);
      }`);
  };
  const variants=[0,1,2].map(j=>{
    const g=new T.IcosahedronGeometry(1,j===0?0:1),p=g.attributes.position,colors=[];
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),grain=noise(x*7+z*3,j*10+y*4);
      const size=.72+.49*grain;
      p.setXYZ(i,x*size+.13*y,Math.min(.64,y*size)+x*.12,z*size);
      const light=(.66+.38*grain)*(.68+.29*y);
      colors.push(light,light*.97,light*.93);
    }
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
  });
  const chipped=[0,1,2].map(i=>talusMesh(T,i));
  banks.forEach(({geometry:g},side)=>{
    const pos=g.attributes.position,ix=g.index.array;
    const at=i=>[pos.getX(i),pos.getY(i),pos.getZ(i)];
    for(let k=0;k<ix.length;k+=3){
      const y=pos.getY(ix[k]);if(y<-.6||y>18)continue;
      const z=pos.getZ(ix[k]),cluster=noise(z/34,side*9+3);
      if(noise(k,side)>.065+cluster*.29)continue;
      const a=at(ix[k]),b=at(ix[k+1]),c=at(ix[k+2]);
      const r=noise(k+1,side),count=r>.64?5:2;
      for(let j=0;j<count;j++){
        const q=noise(k+13,j+4),t=noise(k+j,side+10);
        const [x,h,zz]=scatterSite(a,b,c,q,t);
        if(h<-.52||h>19)continue;
        const scale=j?(.12+.95*q):(.95+4.2*cluster*r);
        const shape=j?0:1+side,key=Math.floor(-zz/180)*3+shape;
        if(!groups.has(key))groups.set(key,{shape,station:-zz,rocks:[]});
        groups.get(key).rocks.push([x,h,zz,scale,q,t]);
        const spec=depositSite(h,-zz,side?1:-1,!j,scale,q,t);
        const bin=Math.floor(-zz/60),id=bin*3+spec.kind;
        if(!sorted.has(id))sorted.set(id,{shape:spec.kind,station:bin*60+30+12*(spec.kind-1),rocks:[]});
        let site;
        if(bend){
          const verts=[a,b,c].map(([bx,by,bz],u)=>{
            const d=-bz,o=bend(d),up=Math.abs(g.attributes.normal.getY(ix[k+u]));
            const [rx,ry]=bedSection(d,bx-o,by,up);
            return [rx+o,ry,bz];
          });
          site={verts,root:scatterSite(...verts,q,t),side:side?1:-1};
        }
        sorted.get(id).rocks.push([x,h,zz,scale,q,t,spec,site]);
      }
    }
  });
  const pose=new T.Object3D(),color=new T.Color();
  for(const batch of [...groups.values(),...sorted.values()]){
    const mesh=batch.mesh=new T.InstancedMesh(variants[batch.shape],material,batch.rocks.length);
    if(bend&&batch.rocks[0][6])batch.buried=new Float32Array(16*batch.rocks.length);
    if(fan&&batch.buried)batch.fan=new Float32Array(batch.buried.length);
    batch.rocks.forEach(([x,y,z,r,q,t,spec,site],i)=>{
      pose.position.set(x,y-r*.1,z);pose.scale.set(r*(.75+.56*q),r*(.45+.7*t),r*(.7+.85*t));
      pose.rotation.set(.49*q,6.28*t,-.46+.82*q);
      if(spec){
        pose.position.y=y-spec.burial;pose.scale.set(...spec.scale);pose.rotation.set(...spec.rotation);
      }
      pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);
      if(spec){
        const distance=y-mesh.instanceMatrix.array[16*i+13];
        support.blocks++;
        support.minimum=Math.min(support.minimum,distance);
        support.maximum=Math.max(support.maximum,distance);
        support.maxError=Math.max(support.maxError,Math.abs(distance-spec.burial));
        if(distance<0)support.gaps++;
        if(site){
          const {root,verts,side}=site,{joint,tilt}=rockUnit(-root[2],side);
          const collect=Math.max(0,1-Math.abs(joint))*(1-Math.min(1,Math.abs(root[1]-1)/5));
          pose.position.set(...root);
          pose.position.y-=spec.burial*(1.13+.92*collect+.28*q);
          pose.scale.x*=spec.kind?1+.31*joint:1+1.7*collect;
          pose.scale.y*=spec.kind?1-.29*q:.68;
          pose.scale.z*=spec.kind?1.16-.32*t:1+collect;
          pose.rotation.y+=joint*.42;pose.rotation.z+=tilt-.19*q;
          pose.updateMatrix();pose.matrix.toArray(batch.buried,i*16);
          if(spec.kind){
            const v=chipped[spec.kind].attributes.position.clone();
            const matrix=new T.Matrix4().fromArray(batch.buried,i*16);
            v.applyMatrix4(matrix);
            const probes=[root,...verts.map(a=>{
              const fraction=Math.min(.54,.48*spec.scale[1]/Math.max(.01,Math.hypot(a[0]-root[0],a[2]-root[2])));
              return a.map((p,k)=>root[k]+(p-root[k])*fraction);
            })];
            const signed=probes.map(p=>soleDistance(v.array,...p)).filter(Number.isFinite);
            feet.slabs++;feet.tested+=signed.length;
            feet.overhangs+=signed.filter(h=>h>.001).length;
            if(!signed.some(h=>h<=.001))feet.unsupported++;
            feet.min=Math.min(feet.min,...signed);feet.max=Math.max(feet.max,...signed);
            feet.stations.push([-root[2],Math.min(...signed),Math.max(...signed)]);
          }
          if(batch.fan){
            const form=rockFan(-root[2],side,root[1],q,!!spec.kind);
            const offset=Math.abs(root[0]-bend(-root[2]));
            pose.scale.x*=form.size;pose.scale.y*=form.height;
            pose.scale.z*=form.size*(1+.27*form.run);
            // Bound both LODs using the radius around the instance origin.
            // The bend derivative stays below .39 m per metre on this route.
            const extent=2.6*Math.max(...pose.scale.toArray());
            const limit=Math.min(1,Math.max(.01,(offset-22)/extent));
            pose.scale.multiplyScalar(limit);
            pose.position.y=root[1]-spec.burial*form.height*limit;
            pose.updateMatrix();pose.matrix.toArray(batch.fan,i*16);
            if(form.stack>.14)fan.stacks++;
            if(spec.kind){
              for(const geo of [variants[spec.kind],chipped[spec.kind]]){
                const v=geo.attributes.position.clone().applyMatrix4(pose.matrix);
                if(soleDistance(v.array,...root)>.001)fan.unsupported++;
                fan.tested++;
                for(let j=0;j<v.count;j++){
                  const u=Math.abs(v.getX(j)-bend(-v.getZ(j)));
                  fan.minOffset=Math.min(fan.minOffset,u);
                }
              }
            }
          }
        }
      }
      mesh.setColorAt(i,color.setHSL(.055+.05*q,.08+t*.14,.23+.27*q));
    });
    if(batch.buried)batch.initial=mesh.instanceMatrix.array.slice();
    shards.add(mesh);
  }
  // Coalesce visible bands by family and detail without changing their independent switch points.
  // Keep the replay stateless by keying both the active bands and their mesh selection.
  const pools=[];
  for(const shape of [0,1,2]){
    const rows=[...sorted.values()].filter(b=>b.shape===shape);
    const max=rows.reduce((sum,b)=>sum+b.mesh.count,0);
    for(const geometry of [variants[shape],chipped[shape]]){
      const mesh=new T.InstancedMesh(geometry,material,max);
      mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(max*3),3);
      mesh.visible=false;mesh.count=0;shards.add(mesh);
      pools.push({rows,mesh,stamp:""});
    }
  }
  let fanning=false;
  function combine(active){
    for(const pool of pools){
      const {rows,mesh}=pool;
      mesh.visible=false;
      if(!active)continue;
      const live=rows.filter(b=>b.mesh.visible&&b.mesh.geometry===mesh.geometry);
      if(!live.length)continue;
      mesh.visible=true;
      const key=Number(fanning)+":"+Number(washLine.value)+":"+live.map(b=>b.station).join(",");
      if(pool.stamp!==key){
        pool.stamp=key;
        let offset=0;
        for(const b of live){
          mesh.instanceMatrix.array.set(b.mesh.instanceMatrix.array,offset*16);
          mesh.instanceColor.array.set(b.mesh.instanceColor.array,offset*3);
          offset+=b.mesh.count;
        }
        mesh.count=offset;
        for(const a of [mesh.instanceMatrix,mesh.instanceColor]){
          a.clearUpdateRanges();a.addUpdateRange(0,offset*a.itemSize);a.needsUpdate=true;
        }
        mesh.computeBoundingSphere();
      }
      for(const b of live)b.mesh.visible=false;
    }
  }
  return {root:shards,material,support,update(d,on,cover,detail=false,reach=385,sortedBank=false,limits=null,footprints=false,fans=false){
    const seated=!!(footprints&&bend&&sortedBank);
    const scatter=!!(seated&&fan&&fans);
    if(washLine.value!==seated||fanning!==scatter){
      fanning=scatter;
      washLine.value=seated;
      for(const b of sorted.values()){
        b.mesh.instanceMatrix.array.set(fanning?b.fan:seated?b.buried:b.initial);
        b.mesh.instanceMatrix.needsUpdate=true;b.mesh.boundingSphere=null;
      }
    }
    strand.value=!!sortedBank;
    damp.value=!!cover;shards.visible=!!on;old.visible=!on;
    for(const batches of [groups,sorted])for(const {mesh,station,shape} of batches.values()){
      if((batches===sorted)!==!!sortedBank){mesh.visible=false;continue}
      mesh.visible=limits&&sortedBank?station>d-160&&station<d+(shape?limits[0]:limits[1]):
        station>d-220&&station<d+(shape?810:415);
      const g=(detail&&station<d+reach&&station>d-Math.min(220,reach)?chipped:variants)[shape];
      if(mesh.geometry!==g){mesh.geometry=g;mesh.boundingSphere=null}
    }
    combine(!!(limits&&on&&sortedBank));
  },dispose(){old.visible=true;shards.removeFromParent();for(const {mesh} of pools)mesh.dispose();for(const map of [groups,sorted])for(const b of map.values())b.mesh.dispose();
    [...variants,...chipped].forEach(g=>g.dispose());material.dispose()}};
}

// Cross-valley silhouettes for an approach along -Z. The innermost foot stays
// clear of the playable road, including when the route bends.
export function winterFold(seed=342){
  const f=field(seed);
  return (d,u,side)=>{
    const v=d+side*421,crease=f(v/57,side),broad=f(v/115,side+7);
    const crest=55+93*broad+45*crease;
    const folded=d+11*Math.sin(u*3.9+v*.016)+7*f(v/36,u*4);
    const ridge=Math.abs(f(folded/25,side+u*.43)-.52);
    const jagged=16*ridge+8*f(folded/6,u*2);
    const depth=29+39*crease+u*(62+54*broad)+31*ridge*Math.sin(u*2.3);
    const y=-9+Math.pow(u,1.12)*crest*(.52+.44*f(v/28,side+u*.43))+jagged*u+
      (1-Math.exp(-u*7))*(19*ridge+4*Math.sin(u*27+v*.04));
    return [side*depth,y,-d];
  };
}
// Freeze-thaw sheeting breaks the windward edge. Snow remains above a local sloping cap.
export function windStone(x,y,z){
  const ledge=.26*Math.floor(y*4+.5);
  const fault=Math.abs(Math.sin(4*x-2.5*z+1.9*y));
  const level=.62*y+.38*ledge+.17*x-.066*z;
  const snow=Math.min(1,Math.max(0,(level-.38+.21*z-.12*fault)*8));
  const k=.68+.18*fault;
  return {pos:[x*k+.12*ledge,level*1.15,z*(.88-.16*fault)],snow};
}
// A second skyline, behind the host crest. Channel relief and cover derive
// from one station field. The two slopes never need a screen-space mask.
export function rearRange(T,center,climate){
  const setup={
    snow:[-135,1020,172,160,290,.35],
    valley:[-180,4080,413,335,410,1],
    coast:[-420,2540,594,275,230,1.46]
  }[climate];
  if(!setup)throw RangeError("Unknown range climate");
  const [start,end,offset,rise,rows,scale]=setup,root=new T.Group();
  const wet=climate==="coast",snow=climate==="snow",noise=field(203);
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide,flatShading:true});
  const cols=14;
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(1,1,cols,rows),p=g.attributes.position;
    const rgb=[],rock=new T.Color(),ice=new T.Color(0xe2ebed);
    for(let i=0;i<p.count;i++){
      const row=Math.floor(i/(cols+1)),u=i%(cols+1)/cols;
      const d=start+(end-start)*row/rows;
      const station=d/scale+side*158;
      const wave=station+Math.sin(station*.017+side)*38;
      const fold=noise(wave/154,side+u*.33),tooth=noise(station/31,u*.85+4);
      const depth=offset*(.74+.78*u+.13*fold+.057*tooth);
      const h=rise*(.39+.81*fold+(wet?.13:.35)*tooth);
      const {channel,rib}=drainage(d,depth*side,h*u,scale);
      const shelf=Math.min(1,(rows-row)/10,row/10);
      const arc=Math.min(1,u*1.43,4.25*(1-u));
      const cover=Math.max(0,Math.min(1,channel*1.44+.48*u-.61*rib));
      const y=-26+shelf*arc*(h+rise*(.18*rib-.21*channel)*(wet?.38:1));
      p.setXYZ(i,center(d)+side*(depth+channel*scale*18),y,-d);
      rock.set(wet?0x697368:0x706a66).multiplyScalar(.64+.42*tooth-.24*channel);
      if(!wet)rock.lerp(ice,cover*Math.min(1,Math.max(0,(y/rise-(snow?.1:.44))*3.8)));
      rgb.push(rock.r,rock.g,rock.b);
    }
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    g.computeVertexNormals();g.computeBoundingSphere();
    root.add(new T.Mesh(g,mat));
  }
  return {root,dispose(){root.removeFromParent();for(const m of root.children)m.geometry.dispose();mat.dispose()}};
}
// Refine the cross slope in world coordinates. A branching catchment
// exposes steep rock, while the sheltered side of its fork retains snow.
export function snowCatchment(T,source,center,scale=1){
  if(!Number.isFinite(scale)||scale<=0)throw RangeError("Positive mountain scale required");
  const {widthSegments:cols,heightSegments:rows}=source.parameters;
  const steps=cols*3,g=new T.PlaneGeometry(1,1,steps,rows);
  const a=source.attributes.position,v=g.attributes.position,rgb=new T.BufferAttribute(new Float32Array(v.count*3),3);
  const winding=field(218),masks=[],clamp=x=>Math.max(0,Math.min(1,x));
  for(let i=0;i<v.count;i++){
    const j=i%(steps+1)/3,row=Math.floor(i/(steps+1));
    const lo=row*(cols+1)+Math.floor(j),hi=row*(cols+1)+Math.ceil(j),weight=j%1;
    const sample=(attr,k)=>attr.array[3*lo+k]*(1-weight)+attr.array[3*hi+k]*weight;
    const coord=k=>sample(a,k);
    const x=coord(0),y=coord(1),d=-coord(2),h=y/scale,r=(x-center(d))/scale;
    const u=d/scale+.21*r+6*Math.sin(.093*h+.022*r)+winding(h/17,r/26)*5;
    const fork=Math.abs(Math.sin(.082*u));
    const fall=Math.abs(Math.sin(.14*(u-.62*h+7)));
    const channel=clamp(1-fork*3.5),arm=clamp(1-4.2*fall)*clamp(1.27-fork*1.45);
    const flow=Math.max(channel,arm*.82),edge=clamp((h-18)/36)*clamp(Math.min(j,cols-j));
    const flake=winding(u/6,h/4);
    v.setXYZ(i,x+Math.sign(r)*scale*edge*(3.6*flow-1.8*flake),y+scale*edge*(3.8*flake-8.6*flow),-d);
    masks.push([edge,flow,flake]);
    for(let k=0;k<3;k++)rgb.array[3*i+k]=sample(source.attributes.color,k);
  }
  g.computeVertexNormals();
  const n=g.attributes.normal;
  for(let i=0;i<v.count;i++){
    const [gain,flow,flake]=masks[i],up=Math.abs(n.getY(i));
    const depth=clamp(2.7*(up-.49)+flow*.82+.38*(flake-.45));
    const light=.68+.28*up+.15*flake-.18*flow;
    for(let k=0;k<3;k++){
      const pigment=light*(.12+.031*k+.82*depth);
      rgb.array[3*i+k]+=.86*gain*(pigment-rgb.array[3*i+k]);
    }
  }
  g.setAttribute("color",rgb);g.computeBoundingSphere();
  return g;
}
export function winterRange(T,center,heightAt,seed=342){
  const f=field(seed+3),peak=winterFold(seed),root=new T.Group(),folds=[];
  const cliff=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false});
  cliff.onBeforeCompile=sh=>{
    sh.vertexShader="varying float rangeDepth;\n"+sh.vertexShader.replace("#include <project_vertex>",
      "#include <project_vertex>\nrangeDepth=length(mvPosition.xyz);");
    sh.fragmentShader="varying float rangeDepth;\n"+sh.fragmentShader.replace("#include <color_fragment>",
      `#include <color_fragment>
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.805,.716),smoothstep(54.,585.,rangeDepth)*.94);`);
  };
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(1,1,20,350),p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      const d=-100+Math.floor(i/21)*3,u=(i%21)/20;
      const [x,y,z]=peak(d,u,side);
      p.setXYZ(i,center(d)+x*(1-Math.max(0,(d-795)/150)),y,z);
    }
    g.computeVertexNormals();
    const n=g.attributes.normal,colors=[];
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j),z=p.getZ(j),up=Math.abs(n.getY(j));
      const q=f(x/6+y/14,z/6);
      const snow=Math.min(1,Math.max(0,(up+.42*q+.0016*y-.68)*4.3));
      const light=(.58+.35*n.getZ(j)+.26*up)*(.71+.55*q);
      colors.push((.14+.78*snow)*light,(.18+.74*snow)*light,(.23+.7*snow)*light);
    }
    g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    const face=new T.Mesh(g,cliff),etched=g.clone();
    const a=etched.attributes.position,b=etched.attributes.color;
    for(let i=0;i<a.count;i++){
      const d=-a.getZ(i),x=a.getX(i)-center(d),y=a.getY(i);
      const {channel,rib}=drainage(d,x,y,.31);
      const gain=Math.min(1,Math.max(0,(y-12)/23));
      a.setY(i,y+gain*(8.7*rib-11.4*channel));
      a.setX(i,a.getX(i)+gain*side*(5*channel-3*rib));
      const slope=Math.abs(n.getY(i));
      const snow=Math.min(1,.36+.54*channel+.19*slope);
      for(let j=0;j<3;j++){
        const k=i*3+j,tint=b.array[k]*(1-.62*gain*rib);
        b.array[k]=tint+gain*channel*(snow-tint);
      }
    }
    etched.computeVertexNormals();etched.computeBoundingSphere();
    const shaped=etched.clone(),q=shaped.attributes.position,t=shaped.attributes.color;
    for(let i=0;i<q.count;i++){
      const d=-q.getZ(i),x=q.getX(i)-center(d),y=q.getY(i);
      const gain=Math.min(1,Math.max(0,(y-16)/45));
      if(!gain)continue;
      const {channel,rib}=drainage(d,x,y,.23);
      const cut=channel+.44*upperChannels(d*2.4,x*2.4);
      const split=Math.abs(Math.sin(d*.045+side*1.2+x*.019));
      q.setY(i,y+gain*(11*rib-19*cut+12*split-5));
      for(let j=0;j<3;j++){
        const k=3*i+j,a=t.array[k]*(1-.72*rib*gain);
        t.array[k]=a+(.84+.04*j-a)*Math.min(1,cut*gain);
      }
    }
    shaped.computeVertexNormals();shaped.computeBoundingSphere();
    folds.push({face,original:g,etched,shaped,scoured:snowCatchment(T,shaped,center)});root.add(face);
  }
  const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position,colors=[];
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),y=p.getY(j),z=p.getZ(j),q=f(x*3,z*3);
    p.setXYZ(j,x*(.81+q*.35),Math.min(.8+.12*q,y)+x*.21,z);
    const snow=Math.min(1,Math.max(0,4*(y+.32*q-.48)));
    colors.push(.076+snow*.76,.089+snow*.8,.12+snow*.81);
  }
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const stone=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.78});
  const banks=new T.InstancedMesh(g,stone,320),pose=new T.Object3D();
  for(let i=0;i<banks.count;i++){
    const k=Math.floor(i/4),side=k%2?1:-1,q=f(i,32),d=8+k*9.6+f(i,89)*7;
    const x=center(d)+side*(7.45+f(k,4)*7.5+q*2),size=i%4?.28+.68*q:1.14+f(k,3)*1.33;
    pose.position.set(x,heightAt(x,d)-.17*size,-d);
    pose.scale.set(size*.89,size*(.36+.61*q),size*1.25);
    pose.rotation.set(.14*q,f(k,6)*6.28,.23*q);pose.updateMatrix();banks.setMatrixAt(i,pose.matrix);
  }
  banks.castShadow=banks.receiveShadow=true;root.add(banks);
  const cap=talusMesh(T,3);
  const split=cap.clone(),v=split.attributes.position,c=split.attributes.color;
  for(let i=0;i<v.count;i++){
    const {pos,snow}=windStone(v.getX(i),v.getY(i),v.getZ(i));
    const shade=.046+.047*(pos[1]+1);
    v.setXYZ(i,...pos);c.setXYZ(i,shade+.77*snow,shade*1.14+.81*snow,shade*1.24+.86*snow);
  }
  split.computeVertexNormals();split.computeBoundingSphere();
  // Clip projected vertices in local scale, keeping their anchors and all distant ridges.
  const oldMatrices=banks.instanceMatrix.array.slice(),packed=oldMatrices.slice();
  const pt=new T.Vector3(),mx=new T.Matrix4();
  for(let i=0;i<banks.count;i++){
    mx.fromArray(oldMatrices,i*16);
    const x=mx.elements[12],d=-mx.elements[14],side=Math.sign(x-center(d));
    for(let n=0;n<12;n++){
      let clear=true;
      for(let j=0;j<v.count;j++){
        pt.fromBufferAttribute(v,j).applyMatrix4(mx);
        if((pt.x-center(-pt.z))*side<5.6){clear=false;break}
      }
      if(clear)break;
      mx.scale(new T.Vector3(.9,.95,.9));
    }
    mx.toArray(packed,i*16);
  }
  const drift=split.clone(),edge=drift.attributes.position,rime=drift.attributes.color;
  for(let i=0;i<edge.count;i++){
    const x=edge.getX(i),y=edge.getY(i),z=edge.getZ(i);
    const lee=f(3.7*x+z,2.6*z),top=Math.max(0,1-.76*x*x-.67*z*z);
    const snow=Math.min(1,Math.max(0,(y+.31*lee+.2*top-.47)*4));
    const crust=.19*top*lee*snow-.11*(1-top)*snow;
    edge.setY(i,y+crust-.068);
    const pigment=.057+.033*lee+.76*snow;
    rime.setXYZ(i,pigment,pigment*1.07,pigment*1.17);
  }
  drift.computeVertexNormals();drift.computeBoundingSphere();
  // Redistribute snow in the lee of the rock. Lower in world Y only,
  // retaining the packed horizontal footprint against the track.
  const bankSnow=drift.clone(),frost=bankSnow.attributes.position,ice=bankSnow.attributes.color;
  for(let i=0;i<frost.count;i++){
    const x=frost.getX(i),y=frost.getY(i),z=frost.getZ(i);
    const load=f(2.25*x-.47*z,z*1.53+.3);
    const lee=Math.max(0,Math.min(1,.65+.73*x-.21*z));
    const snow=Math.max(0,Math.min(1,(y+.56*load+.31*lee-.41)*2.47));
    frost.setY(i,y-.09*(1-lee)+snow*(.19*lee-.046)+.04*(load-.5));
    const value=.041+.062*load+snow*(.63+.19*load);
    ice.setXYZ(i,value*.96,value*1.015,value*1.11);
  }
  bankSnow.computeVertexNormals();bankSnow.computeBoundingSphere();
  const buried=packed.slice();
  for(let i=0;i<banks.count;i++){
    const j=16*i,z=buried[j+14];
    buried[j+13]-=(.11+.24*f(z*.21,13))*Math.hypot(buried[j+4],buried[j+5],buried[j+6]);
  }
  for(const fold of folds){
    const g=fold.scoured.clone(),v=g.attributes.position,col=g.attributes.color;
    for(let j=0;j<v.count;j++){
      const x=v.getX(j),y=v.getY(j),d=-v.getZ(j);
      const gain=Math.min(1,Math.max(0,(y-29)/70));
      const lee=f((x-.64*d)/37,d/64);
      const rib=Math.abs(Math.sin(.09*d+.061*x+.43*lee));
      v.setY(j,y+gain*(11*lee-15*rib**4));
      for(let k=0;k<3;k++){
        const id=j*3+k;
        col.array[id]*=1-gain*(.25*lee+.17*rib);
      }
    }
    g.computeVertexNormals();g.computeBoundingSphere();
    fold.windward=g;
  }
  const second=rearRange(T,center,"snow");root.add(second.root);
  return {root,stone,update(active,local=false,erosion=false,overlap=false,scour=false,burial=false){
    second.root.visible=!!overlap;
    for(const f of folds)f.face.geometry=overlap&&erosion?(scour?(burial?f.windward:f.scoured):f.shaped):erosion?f.etched:f.original;
    const choice=active?(local?(scour?(burial?bankSnow:drift):split):cap):g;
    if(choice!==banks.geometry){
      banks.instanceMatrix.array.set(choice===bankSnow?buried:choice===split||choice===drift?packed:oldMatrices);banks.instanceMatrix.needsUpdate=true;
    }
    if(choice!==banks.geometry){banks.geometry=choice;banks.boundingSphere=null}
  },dispose(){
    root.removeFromParent();for(const f of folds){f.original.dispose();f.etched.dispose();f.shaped.dispose();f.scoured.dispose();f.windward.dispose()}second.dispose();bankSnow.dispose();drift.dispose();
    g.dispose();cap.dispose();split.dispose();banks.dispose();stone.dispose();cliff.dispose();
  }};
}

// Fractured rock fins rooted in sampled, steep faces. All coordinates are in terrain space.
export function buttress(side,offset,y,station,seed,bend){
  if(![-1,1].includes(side)||offset<24||!Number.isFinite(y+station+offset))throw RangeError("Cliff site");
  const n=field(seed),vertices=[],colors=[];
  const thickness=2+9*n(1,1),width=3+11*n(1,4),rise=7+19*n(3,2);
  const lean=(n(15,4)-.5)*.76,vein=(n(4,1)-.5)*.7;
  const course=[-1,-.8,-.34,-.28,.13,.22,.68,.73,1].map((t,j)=>{
    const ledge=j%2?.78:1,tip=j===0||j===8;
    return Array.from({length:9},(_,i)=>{
      const a=i*Math.PI*2/9+.17*n(i,1),dz=width*(Math.sin(a)*(.68+.47*n(3,i))+lean*t);
      const d=station+dz;
      const x=Math.max(25,offset+thickness*(.34+Math.cos(a)*ledge*(tip?.74:1.18)*(.8+.41*n(i,j))));
      const light=(.48+.56*n(i,2))*(.67+.46*n(4,j))*(.85+.27*t);
      return [[bend(d)+side*x,y+t*rise+vein*dz+1.2*n(i,j),-d],[light*.29,light*.257,light*.225]];
    });
  });
  function face(a,b,c){
    for(const [pos,col] of side===1?[a,b,c]:[a,c,b]){vertices.push(...pos);colors.push(...col)}
  }
  for(let k=1;k<course.length;k++){
    const lo=course[k-1],hi=course[k];
    for(let i=0;i<9;i++){
      const j=(i+1)%9;
      face(lo[i],lo[j],hi[i]);face(lo[j],hi[j],hi[i]);
    }
  }
  for(let i=1;i<8;i++){face(course[0][0],course[0][i+1],course[0][i]);face(course[8][0],course[8][i],course[8][i+1])}
  return {vertices,colors};
}
export function fractureBelts(T,valley,bend){
  const root=new T.Group(),bins=new Map(),noise=field(453);
  for(const bank of valley.root.children.slice(0,2)){
    const {position:v,normal:n}=bank.geometry.attributes;
    for(let i=0;i<v.count;i++){
      const y=v.getY(i),d=-v.getZ(i),x=v.getX(i)-bend(d),r=Math.abs(x);
      if(r<32||r>174||y<23||y>205||Math.abs(n.getY(i))>.41||noise(i,8)>.067)continue;
      const block=buttress(Math.sign(x),r,y,d,823+i,bend),id=Math.floor(d/170);
      if(!bins.has(id))bins.set(id,{p:[],c:[]});
      const {p,c}=bins.get(id);p.push(...block.vertices);c.push(...block.colors);
    }
  }
  for(const [id,{p,c}] of bins){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));
    g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
    const mesh=new T.Mesh(g,valley.root.children[0].material);
    mesh.userData.center=id*170+85;root.add(mesh);
  }
  return {root,update(d,active,range=1){
    root.visible=!!active;
    for(const m of root.children){const gap=m.userData.center-d;m.visible=gap>=-190&&gap<850*range+110}
  },dispose(){root.removeFromParent();for(const m of root.children)m.geometry.dispose()}};
}

// Coordinates are measured from the signed valley centreline, in metres.
// One regional tilt drives bedding and cross joints over neighbouring mesh rows.
export function rockUnit(d,side){
  const tilt=.105*Math.sin(d*.004+side)+side*.064;
  return {tilt,bed:12+3*Math.cos(d*.006+side),joint:Math.sin(.087*d+side*.66)};
}
export function bedSection(d,x,h,up){
  const side=Math.sign(x),r=Math.abs(x);
  if(h<=21||r<25||(up>=.58&&h<120))return [x,h];
  const {tilt,bed,joint}=rockUnit(d,side);
  const wave=Math.sin(.019*d+.48*side);
  const strength=Math.min(1,(h-21)/23,(r-25)/17);
  const plane=(h+7*wave+r*tilt)/bed;
  const step=plane-Math.floor(plane);
  const cleft=Math.exp(-6*Math.abs(joint+.17*Math.sin(.11*h)));
  const shelf=Math.sin(6.283*step)*(.77+.23*wave);
  const rib=(.78+.22*Math.cos(d*.14+side))*Math.min(1,(h-21)/70);
  const notch=Math.min(1,Math.max(0,(h-104)/65))*(19*wave-31*cleft+7*joint);
  return [side*Math.max(25,r+strength*(5.7*cleft-3.6*shelf-6*rib)),h+strength*(notch-1.76*shelf)];
}
// Two intersecting families of joints dip in different directions.
// Leave root-bearing surfaces, the river toe and the protected corridor intact.
export function splitFace(d,x,y,up){
  const side=Math.sign(x),r=Math.abs(x);
  if(up>=.49||y<=23||r<39)return [x,y];
  const {tilt,bed}=rockUnit(d,side);
  const f=Math.sin(.011*d+side)+.53*Math.sin(.028*d-.01*r);
  const u=d+.36*side*y+tilt*r+14*f;
  const v=y+(.41*f+tilt)*r-7*Math.cos(.032*u);
  const joint=Math.abs(Math.sin(.055*u+.3*Math.sin(.16*v)));
  const recess=Math.max(0,1-3.8*joint);
  const z=v/(bed*1.6),step=z-Math.floor(z);
  const lip=Math.min(1,step*10,(1-step)*2.5);
  const strength=Math.min(1,(.49-up)*4.8,(r-39)/23,(y-23)/28);
  const rupture=6*Math.sin(u*.044)*Math.cos(.041*v);
  const cut=13*recess+rupture-11*lip+1.7;
  return [side*(r+strength*cut),y+strength*(4*lip-6*recess-.3*rupture)];
}
// Rake broad ribs across the horizontal bedding. Only bare vertical faces
// can opt into relief below the treeline. Work in signed valley coordinates.
export function wallRib(d,x,y,bare=false){
  const side=Math.sign(x),r=Math.abs(x);
  if(y<=(bare?48:112)||r<=60||r>=620)return [x,y];
  const ease=t=>{const a=Math.max(0,Math.min(1,t));return a*a*(3-2*a)};
  const upper=ease((y-112)/36);
  const w=Math.max(upper,bare?.54*ease((y-48)/39):0)*ease((r-60)/60)*ease((620-r)/220);
  const dip=side*(.24+.18*Math.sin(d*.008+side));
  const u=d+dip*(y-160)+.08*r+side*39;
  const phase=.081*u+1.3*Math.sin(.018*u)+.4*Math.sin(.047*u+side);
  const swell=.5+.5*Math.cos(phase);
  const slot=Math.max(0,1-3.8*swell)**2;
  const rib=swell**1.6*(.85+.15*Math.sin(.034*r+.021*u));
  const sill=y-179-11*Math.cos(.026*u)+.037*r;
  const undercut=(Math.exp(-((sill/12)**2))+Math.exp(-(((sill+100)/10)**2)))*(.4+.6*rib);
  return [side*(r+w*(25*slot-26*rib+13*undercut)),
    y+w*(10*rib-28*slot-8*undercut+5*Math.sin(.027*u))];
}
// Two tributaries draining towards each group of lower scarps. The
// material evaluates the same metre field after the vertex displacement.
// Normalized ridge and drainage weights. The same field drives erosion and
// snow retention, with physical wavelengths chosen by each landscape.
export function drainage(d,x,height,scale=1){
  if(!Number.isFinite(scale)||scale<=0)throw RangeError("Positive drainage scale required");
  const r=Math.abs(x)/scale,h=height/scale,side=Math.sign(x);
  const u=d/scale-.44*r+.19*h+side*(8*Math.sin(.052*r)+4*Math.sin(.08*h));
  const parent=upperChannels(d/scale,x/scale);
  const fork=Math.abs(Math.sin(.053*u+.007*r+side*1.7));
  const spur=Math.abs(Math.sin(.119*u+.054*h+.034*r));
  const channel=Math.max(parent*(.8+.2*spur),(1-fork)**3*(.57+.43*parent));
  const rib=Math.min(1,fork*1.66)*(.36+.64*(1-spur)**2)*(1-channel);
  return {channel,rib};
}
export function upperChannels(d,x){
  const side=Math.sign(x),across=Math.abs(x);
  const u=d-.39*across+13*Math.sin(across*.022+side);
  const first=Math.abs(Math.sin(u*.0143+side*.22));
  const second=Math.abs(Math.sin((u+.55*across)*.0224-side*.61));
  return Math.max(0,1-Math.min(first*2.43,second*3.1));
}
export function bedding(valley,bend,split=false){
  const skins=valley.root.children.slice(0,2).map(({geometry:g})=>{
    const {position:v,normal:n}=g.attributes;
    const initial=v.array.slice(),cut=initial.slice(),jointed=split?initial.slice():null;
    const fluted=split?initial.slice():null;
    const color=g.attributes.color,base=split&&color?color.array.slice():null;
    const relief=base?.slice(),drained=fluted?.slice(),oxide=base?.slice();
    const carved=fluted?.slice(),cover=base?.slice(),guard=split?new Uint8Array(v.count):null;
    for(let i=0;i<v.count;i++){
      const d=-v.getZ(i),origin=bend(d);
      const [x,h]=bedSection(d,v.getX(i)-origin,v.getY(i),Math.abs(n.getY(i)));
      cut[i*3]=origin+x;cut[i*3+1]=h;
      if(jointed){
        const [a,b]=splitFace(d,x,h,Math.abs(n.getY(i)));
        jointed[3*i]=origin+a;jointed[3*i+1]=b;
      }
    }
    if(split){
      // Reserve all three corners of every plantable triangle. A point
      // scattered by barycentric weights stays on its original face.
      const ids=g.index.array;
      for(let j=0;j<ids.length;j+=3){
        const a=3*ids[j],b=3*ids[j+1],c=3*ids[j+2];
        if(Math.min(jointed[a+1],jointed[b+1],jointed[c+1])>111)continue;
        const u=jointed[b]-jointed[a],h=jointed[b+1]-jointed[a+1],z=jointed[b+2]-jointed[a+2];
        const l=jointed[c]-jointed[a],m=jointed[c+1]-jointed[a+1],r=jointed[c+2]-jointed[a+2];
        const up=z*l-u*r;
        if(Math.abs(up)>=.56*Math.hypot(h*r-z*m,up,u*m-h*l))
          guard[ids[j]]=guard[ids[j+1]]=guard[ids[j+2]]=1;
      }
      for(let i=0;i<v.count;i++){
        const d=-v.getZ(i),origin=bend(d),x=jointed[3*i]-origin,y=jointed[3*i+1];
        const bare=!guard[i]&&Math.abs(n.getY(i))<.54;
        const [rx,ry]=guard[i]?[x,y]:wallRib(d,x,y,bare);
        fluted[3*i]=origin+rx;fluted[3*i+1]=ry;
        if(relief){
          const tint=Math.max(.48,Math.min(1.23,1+(Math.abs(x)-Math.abs(rx))*.019));
          for(let k=0;k<3;k++)relief[i*3+k]*=tint;
        }
        const flow=upperChannels(d,rx);
        const gain=guard[i]?0:Math.max(0,Math.min(1,(ry-55)/69,(337-ry)/84,(Math.abs(rx)-114)/83));
        // Only the middle and upper flank moves. The outer ridge and
        // any corner shared with a potential root remain on the old grid.
        drained[3*i]=fluted[3*i]+Math.sign(rx)*gain*(13.5*flow-2.2);
        drained[3*i+1]=ry-gain*(flow*16.4-1.6);
        if(oxide)for(let k=0;k<3;k++)oxide[3*i+k]=relief[3*i+k]*(1-gain*flow*.37);
      }
      // A rib can flatten an originally steep face enough to admit a
      // tree. Protect the final planting surface as well as the source
      // slope. Include the high corner of every triangle crossing 111 m.
      for(let j=0;j<ids.length;j+=3){
        const a=ids[j],b=ids[j+1],c=ids[j+2];
        if(Math.min(fluted[a*3+1],fluted[b*3+1],fluted[c*3+1])>111)continue;
        for(const k of [a,b,c]){
          guard[k]=1;drained[3*k]=fluted[3*k];drained[3*k+1]=fluted[3*k+1];
          if(oxide)for(let v=0;v<3;v++)oxide[3*k+v]=relief[3*k+v];
        }
      }
    }
    if(split){
      carved.set(drained);
      if(cover)cover.set(oxide);
      for(let i=0;i<v.count;i++){
        const k=i*3,d=-drained[k+2],x=drained[k]-bend(d),y=drained[k+1];
        const gain=guard[i]?0:Math.max(0,Math.min(1,(y-119)/48,(Math.abs(x)-125)/85));
        if(gain===0)continue;
        const {channel,rib}=drainage(d,x,y);
        carved[k]+=Math.sign(x)*gain*(17*channel-10*rib);
        carved[k+1]+=gain*(24*rib-29*channel);
        if(cover){
          const ice=Math.max(0,Math.min(1,(y-185)/102))*channel;
          for(let j=0;j<3;j++){
            const tint=oxide[k+j]*(1-.45*rib*gain);
            cover[k+j]=tint+(.77+.06*j-tint)*ice*.86*gain;
          }
        }
      }
    }
    // Flat shading derives its normals from the final triangle. Keep planting normals untouched.
    return active=>{
      if(base){color.array.set(active===5?cover:active===4?oxide:active===3?relief:base);color.needsUpdate=true}
      v.array.set(active===5?carved:active===4?drained:active===3?fluted:active===2?jointed:active?cut:initial);v.needsUpdate=true;g.computeBoundingSphere();
    };
  });
  let last=false;
  function update(active,faults=false,ribs=false,channels=false,erosion=false){
    const state=active?(split&&faults?(ribs?(channels?(erosion?5:4):3):2):1):0;
    if(last===state)return;
    last=state;skins.forEach(change=>change(last));
  }
  return {update,dispose(){update(false)}};
}

// Longitudinal station, signed side, half length, exposed toe radius, relief.
// The profile doubles back at the lower bedding plane, beyond a height field.
export const riverSites=[
  [84,1,44,28,23],[142,1,31,33,31],[394,-1,51,26,19],
  [691,1,58,29,27],[754,1,32,38,30],[1103,-1,54,27,36],
  [1378,1,62,26,28],[1710,-1,61,30,32],[1992,1,38,26,22],
  [2336,1,62,27,24],[2419,1,45,33,30],[2612,-1,50,31,26]
];
// The same named rows describe the water contact and the overhanging lip.
// Site order follows the river. Each side contains all three landforms.
export const bankForms=["fin","shelf","fan","shelf","fin","fin","fan","shelf","fin","shelf","fan","fan"];
const profiles={
  fin:[[7,-.42],[2,.01],[1,.08],[4,.18],[6,.23],[-1,.28],[-.3,.55],[1,.68],[2,.74],[2,.96],[4,1.14],[7,1.21],[10,1.09],[22,.62],[41,-.53]],
  shelf:[[5,-.36],[1,.02],[2,.1],[6,.14],[9,.26],[-2,.32],[-1,.44],[5,.49],[6,.55],[3,.64],[4,.72],[15,.77],[23,.66],[32,.47],[43,-.4]],
  fan:[[6,-.34],[0,.01],[1,.065],[6,.11],[7,.14],[2,.18],[5,.26],[10,.29],[11,.36],[14,.42],[19,.5],[22,.61],[25,.59],[34,.35],[44,-.42]]
};
export function riverScarps(T,bend,material,sites=riverSites,jointed=false,forms=false,cleavage=false){
  const g=new T.BufferGeometry(),coords=[],colors=[],ids=[],ranges=[];
  const rock=new T.Color(),noise=field(141);
  // Height fraction, retreat, darkness. Recesses turn beneath a projecting lip.
  const section=[[-.32,7,.48],[.02,1,.58],[.14,0,.74],[.21,3,.55],
    [.27,4.5,.48],[.31,-.8,.82],[.48,1,.96],[.54,4,.72],[.59,2,.84],
    [.85,6,1],[.95,8,1.04],[1,12,.92],[.94,19,.9],[.65,26,.74],[-.4,39,.63]];
  for(const [siteIndex,[at,side,length,toe,height]] of sites.entries()){
    const form=forms?bankForms[siteIndex%bankForms.length]:null;
    const profile=profiles[form];
    const start=coords.length/3,n=profile&&cleavage?Math.ceil(length*1.64):40,stride=section.length,{tilt,bed}=rockUnit(at,side);
    for(let i=0;i<=n;i++){
      const u=i*2/n-1,d=at+u*length,{joint}=rockUnit(d,side);
      const cut=Math.max(0,1-4*Math.abs(joint)),end=Math.pow(Math.abs(u),3);
      const step=Math.floor((d+side*bed)/(.63*bed));
      const q=noise(step,at),split=Math.max(0,1-3.4*Math.abs(Math.sin(.32*d+q)));
      const crest=height*(.8+.35*q+.15*Math.sin(.12*d)-.23*cut-.18*split);
      for(let j=0;j<stride;j++){
        const [v,reach,tone]=section[j],f=noise(d*.38,j*.83),face=noise(step,j*.4);
        let h=v*crest+u*tilt*length*.47+.83*(f-.5)-end*height*1.6;
        let s=d+v*(side*2+tilt*13)+.45*(f-.5);
        let r=toe+reach+3*joint+5*cut+2.6*split+7*end+2.2*(face-.5)+.85*f;
        if(jointed){
          // Offset neighbouring blocks along two oblique joint sets. Short
          // transverse ledges break the long arch of the host cross-section.
          const u1=d+v*4.2+at*.3,band=Math.floor((u1+.8*Math.sin(.3*d))/5.7);
          const plate=noise(band,side),edge=noise(.066*d,at*.2),cap=Math.max(0,v);
          const breakage=Math.max(0,1-3*Math.abs(Math.sin(.24*u1+edge)));
          const gouge=breakage*(.27+.73*cap),slip=(plate-.52)*5;
          h+=cap*(slip-crest*(.14+.33*cut+.39*gouge)+2.1*(f-.42));
          r+=gouge*6+2*cut+slip+1.35*(f-.6)+cap*(edge*8-2);
          s+=.62*(face-.5)+tilt*cap*8;
        }
        if(profile){
          const [setback,rise]=profile[j];
          const shear=Math.sin(at*.39+u*3.3),mass=noise(d*.047,side*4);
          const ridge=form==="fin",bench=form==="shelf";
          const fall=Math.abs(u+(ridge?.19:-.11));
          const taper=Math.min(1,fall*fall);
          const cleft=Math.max(0,1-Math.abs(u-.18*side)/.17);
          const lift=(ridge?.94:bench?.97:.91)+.29*(mass-.45)+.10*shear-
            (ridge?.24:.11)*cleft-(ridge?.15:0)*Math.abs(u);
          // A fin leans into the valley. Shelves step back at a broken ledge.
          // A fan spreads across the lower slope while its toe stays submerged.
          h+=(rise*lift-v)*crest+Math.max(0,rise)*(3.2*shear-5*taper);
          r+=setback-reach+(ridge?-4.1:bench?-1.8:2.4)*rise*shear+cleft*4.3*rise+
            (j<3?1:2.6)*(mass-.5)+3*taper;
          s+=rise*(ridge?5.4:bench?-3.2:1.9)*side+1.7*shear;
          if(cleavage){
            const heightWeight=Math.min(1,Math.max(0,rise+.06));
            // Inclined joints cross the lip and shoulder. A second, shorter
            // fracture ends within the face. Keep the same connected index grid.
            const strike=d+rise*side*8+tilt*reach*.72;
            const phase=(strike+at*.31)/(.91*bed);
            const fissure=Math.max(0,1-5.2*Math.abs(phase-Math.round(phase)));
            const block=noise(Math.floor(phase),at*.65);
            const sub=(d-.21*rise*height+setback*.27)/(bed*.44);
            const secondary=Math.max(0,1-3.7*Math.abs(sub-Math.round(sub)))*
              Math.max(0,1-Math.abs(rise-.46)*1.8);
            const jaw=(.45+.55*heightWeight)*(1-end);
            r+=jaw*(fissure*(3.5+4*block)+secondary*2.9+2.3*(block-.5));
            h+=heightWeight*(1-end)*(height*((block-.61)*.38-.26*fissure)-1.9*secondary);
            s+=heightWeight*side*(block-.5)*.9;
          }
          // Compress only the tallest tips in the foreground approach.
          if(h>28)h=28+10*Math.tanh((h-28)*.1);
          if(j===0)h=Math.min(-1,h);
        }
        coords.push(bend(s)+side*Math.max(23.5,r),h,-s);
        rock.set(j>=11?0x797367:0x746860).multiplyScalar(tone*(.72+.48*face)*(1-.32*cut-.14*split));
        colors.push(rock.r,rock.g,rock.b);
        if(!i||!j)continue;
        const b=start+i*stride+j,a=b-stride;
        if(side<0)ids.push(a-1,b-1,a,a,b-1,b);
        else ids.push(a-1,a,b-1,a,b,b-1);
      }
    }
    ranges.push({at,side,start,end:coords.length/3,form,stride,cleavage,toeRow:1,lipRow:5});
  }
  g.setAttribute("position",new T.Float32BufferAttribute(coords,3));
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  g.setIndex(ids);g.computeVertexNormals();g.computeBoundingBox();
  const root=new T.Mesh(g,material);
  root.name="River scarps";root.visible=false;
  // The index runs are contiguous by site. Cull only complete runs
  // behind the camera, with space for the shadow receiver and mirror.
  let first=0;
  const ends=ranges.map(({start,end,stride})=>{
    let far=-Infinity;
    for(let j=start;j<end;j++)far=Math.max(far,-coords[3*j+2]);
    first+=((end-start)/stride-1)*(stride-1)*6;
    return {far,first};
  });
  return {root,ranges,history(station,guard=Infinity){
    let skip=0;
    for(const item of ends){
      if(item.far>=station-guard)break;
      skip=item.first;
    }
    g.setDrawRange(skip,g.index.count-skip);
  },dispose(){root.removeFromParent();g.dispose()}};
}

// An oblique return crosses the existing cleavage. Displace whole panels
// and carve narrow joints in the same indexed surface. Keep every anchor
// row under the lip and the final row of shoulder seats unchanged.
export function blockReturns(T,wall,bend,base){
  const g=base.clone(),p=g.attributes.position,c=g.attributes.color,random=field(173);
  for(const {start,end,form,at,side,stride} of wall.ranges){
    const {bed,tilt}=rockUnit(at,side),n=(end-start)/stride;
    const width=Math.max(4.8,bed*.84);
    for(let row=1;row<n-1;row++){
      const edge=Math.min(1,Math.min(row,n-1-row)/5);
      for(let j=7;j<stride-1;j++){
        const k=start+stride*row+j,d=-p.getZ(k),y=p.getY(k);
        const radial=side*(p.getX(k)-bend(d));
        const dip=d-(.29+tilt)*y+(.21+.09*side)*radial;
        const phase=(dip-at)/width+random(at,side);
        const block=Math.floor(phase),step=phase-block;
        const chunk=random(block,at),endWeight=Math.min(1,(j-6)/3,(14-j)*.5);
        const fracture=Math.max(0,1-5.8*Math.min(step,1-step));
        const loss=chunk<.24?1:0;
        const crest=form==="fin"?1:form==="shelf"?.62:.41;
        const weight=edge*endWeight*Math.min(1,Math.max(0,(y+1)/7));
        const depth=weight*(fracture*(3.3+chunk*2.8)+loss*4.1+(chunk-.48)*4.8);
        const lower=(fracture*6.8+loss*7.8+(chunk-.57)*6.6)*crest;
        const shoulder=at===1103 && d>1075 && d<1111;
        const gap=shoulder?Math.max(0,1-Math.abs(d-1090+.22*(y-21))/4.8):0;
        const s=d+weight*(chunk-.5)*1.4;
        p.setXYZ(k,bend(s)+side*Math.max(23.5,radial+depth+gap*weight*5.2),
          Math.min(38,y-weight*(lower+gap*11)), -s);
        const shade=1-weight*(.29*fracture+.18*gap+.08*loss);
        c.setXYZ(k,c.getX(k)*shade,c.getY(k)*shade,c.getZ(k)*shade);
      }
    }
  }
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return g;
}

// Project the backslope onto the actual bedded bank triangles. Unlike the
// analytic terrain sampler, these include the local ribs and bench offsets.
// Break large rock planes along a dipping joint. Each edge receives one
// shared midpoint, even on the boundary of a neighbouring refined triangle.
// The first six rows and their barycentric debris anchors stay unchanged.
// Carve the subdivided return, keeping the toe and the terrain seam pinned.
// Project into the plane of the joint so its trace walks across the crest.
export function spurReturn(along,radius,height,weight){
  if(![along,radius,height,weight].every(Number.isFinite))throw RangeError("Invalid bank coordinates");
  const wedge=(u,w)=>Math.max(0,1-Math.abs(u)/w);
  const mask=weight*Math.min(1,Math.max(0,(height-2)/6),Math.max(0,(radius-23.5)/3));
  const rake=along+24.7-.42*(radius-32)+.16*(height-21);
  const core=wedge(rake,3.4),valley=wedge(rake,9.3);
  const rib=wedge(rake-13.5,13),shoulder=wedge(rake-22,15);
  const back=Math.max(0,Math.min(1,(radius-32)/12));
  const offset=mask*(3.1*core+4.6*valley-rib*2.7);
  const cut=mask*(11.8*core+7.5*valley);
  const lift=mask*(rib*(7+back*14)+shoulder*back*10);
  return [Math.max(23.5,radius+offset),Math.max(Math.min(height,2),height-cut+lift),1-mask*(.38*core+.16*valley)];
}

// Offset the rear fracture away from the approaching camera. The two
// cross joints die out before the waterline and the planted back seam.
export function spurLedges(along,radius,height,weight){
  const [r,y,tint]=spurReturn(along,radius,height,weight);
  const tent=(u,w)=>Math.max(0,1-Math.abs(u)/w);
  const m=weight*Math.min(1,Math.max(0,(y-3)/7));
  const u=along-.36*(radius-34)+.22*(height-19);
  const seam=tent(u+23,6.1),back=tent(u+8,14),nose=tent(u+34,10);
  const bedding=y-.37*u+.18*(r-32);
  const shear=tent(bedding-27,3.6)+.85*tent(bedding-39,4.6);
  const notch=tent(u+12-.13*y,4.1)*tent(y-35,20);
  const rib=tent(u+4,9)*Math.min(1,Math.max(0,(r-26)/8));
  const shift=7.2*seam+4.7*shear+3.6*back-4.5*nose+2*notch;
  const top=10.7*rib-8.8*notch-3.5*shear-4.2*seam+2.6*nose;
  return [Math.max(23.5,r+m*shift),Math.max(Math.min(y,3),y+m*top),
    tint*(1+m*(.07*nose-.27*shear-.24*seam-.14*notch))];
}

export function plateScars(T,wall,bend,base,sites,sculpt=null){
  const p=Array.from(base.attributes.position.array),c=Array.from(base.attributes.color.array);
  const noise=field(187),selected=new Set(sites),offsets=new Map(),indices=[];
  let offset=0;
  for(const {at,start,end,stride,side} of wall.ranges){
    offsets.set(offset,indices.length);
    const length=((end-start)/stride-1)*(stride-1)*6;
    let faces=Array.from(base.index.array.subarray(offset,offset+length));
    offset+=length;
    if(selected.has(at)){
      const weight=new Map();
      for(let i=start;i<end;i++){
        const j=(i-start)%stride,k=i*3;
        const w=Math.max(0,Math.min(1,(j-6)*.58,(14-j)*.6,(p[k+1]-1)*.14));
        weight.set(i,w);
        if(!w||side<0)continue;
        const d=-p[k+2],r=side*(p[k]-bend(d)),y=p[k+1];
        const u=d-at+.4*y-.27*r;
        const cleft=Math.max(0,1-Math.abs(u+16)/8);
        const nose=Math.max(0,1-Math.abs(u+24)/7);
        const slip=Math.floor((u+2.4)/6.7);
        const retreat=4*(noise(at,slip)-.46)+cleft*7-nose*3;
        p[k]=bend(d)+side*Math.max(23.5,r+w*retreat);
        p[k+1]=y-w*(9*cleft+retreat*.69-2.3*nose);
        const value=1-.28*w*cleft;
        for(let j=0;j<3;j++)c[k+j]*=value;
      }
      for(const pitch of [5.2,2.9,1.85]){
        const cache=new Map(),next=[];
        function mid(i,j){
          const lo=Math.min(i,j),hi=Math.max(i,j),key=lo*1000000+hi;
          if(cache.has(key))return cache.get(key);
          const a=i*3,b=j*3,w=(weight.get(i)+weight.get(j))*.5;
          if(w<.18||Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2])<pitch)return -1;
          const d=-(p[a+2]+p[b+2])*.5,y=(p[a+1]+p[b+1])*.5;
          const r=side*((p[a]+p[b])*.5-bend(d));
          const plane=d+.32*y+side*.39*r;
          const seam=plane/5.6+.22*noise(.26*d,.25*y);
          const groove=Math.max(0,1-6*Math.abs(seam-Math.round(seam)));
          const tilt=noise(Math.floor(seam),Math.floor((y-.27*r)/3.1))-.5;
          const lip=noise(.84*r+.32*d,y*.48)-.5;
          const drop=w*pitch*(.38*groove+.21*tilt+.16*lip);
          const retreat=w*pitch*(.37*groove+.34*tilt+.19*lip);
          const k=p.length/3;
          p.push(bend(d)+side*Math.max(23.5,r+retreat),y-drop,-d);
          const cast=1+w*(.13*tilt-.24*groove);
          for(let j=0;j<3;j++)c.push(.5*(c[a+j]+c[b+j])*cast);
          weight.set(k,w);cache.set(key,k);return k;
        }
        for(let i=0;i<faces.length;i+=3){
          const a=faces[i],b=faces[i+1],d=faces[i+2];
          const x=mid(a,b),y=mid(b,d),z=mid(d,a);
          if(x>=0&&y>=0&&z>=0)next.push(a,x,z,x,b,y,z,y,d,x,y,z);
          else if(x>=0&&y>=0)next.push(a,x,d,x,y,d,x,b,y);
          else if(y>=0&&z>=0)next.push(b,y,a,y,z,a,y,d,z);
          else if(z>=0&&x>=0)next.push(d,z,b,z,x,b,z,a,x);
          else if(x>=0)next.push(a,x,d,x,b,d);
          else if(y>=0)next.push(b,y,a,y,d,a);
          else if(z>=0)next.push(d,z,b,z,a,b);
          else next.push(a,b,d);
        }
        faces=next;
      }
      // Work on shared vertices once, after subdivision, before normals and rooting.
      if(sculpt)for(const [i,w] of weight){
        if(!w)continue;
        const k=i*3,d=-p[k+2],axis=bend(d),r=side*(p[k]-axis);
        const result=sculpt(at,d-at,r,p[k+1],w,side);
        if(!result)continue;
        const [radius,height,gain]=result;
        if(!(radius>=23.5&&Number.isFinite(radius+height+gain)&&gain>=0))throw RangeError("Invalid wall displacement");
        p[k]=axis+side*radius;p[k+1]=height;
        for(let j=0;j<3;j++)c[k+j]*=gain;
      }
    }
    for(const id of faces)indices.push(id);
  }
  if(offset!==base.index.count)throw RangeError("Expected contiguous river sections");
  offsets.set(offset,indices.length);
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(p,3));
  g.setAttribute("color",new T.Float32BufferAttribute(c,3));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return {geometry:g,range(first){
    if(!offsets.has(first))throw RangeError("Expected a whole site");
    const begin=offsets.get(first);g.setDrawRange(begin,g.index.count-begin);
  },dispose(){g.dispose()}};
}

// A saddle cuts across the exposed crest and dies out above the rooted lip.
// Stations belong to the host. Work in bank-relative metres as the river bends.
export function splitSpur(wall,bend,base,station,side){
  const site=wall.ranges.find(r=>r.at===station&&r.side===side);
  if(!site||site.form!=="fin"||site.stride!==15)throw RangeError("Expected a fin with the bank section");
  const {start,end,stride}=site,g=base.clone(),{position:p,color:c}=g.attributes;
  const count=(end-start)/stride;
  const ridge=(d,r)=>Math.max(0,1-Math.abs(d)/r);
  for(let row=1;row<count-1;row++){
    const u=row/(count-1);
    if(u<.095||u>.67)continue;
    const left=station+p.getZ(start+stride*row+6);
    for(let j=7;j<=13;j++){
      const i=start+stride*row+j,d=-p.getZ(i),y=p.getY(i);
      const radius=side*(p.getX(i)-bend(d));
      const w=Math.min(1,(j-6)/3,(14-j)*.78,Math.max(0,(y+1)/8));
      // Stagger the two teeth across the strike. Expose a low triangular
      // ledge on the approach and carry the outer rib into the rear slope.
      const a=left-.37*(radius-30)+.14*(y-25);
      const notch=ridge(a-29,6.7),chin=ridge(a-35,12);
      const rear=ridge(a-19,9),rim=ridge(a-11,10);
      const joint=ridge(a-33.8,2.6);
      const cut=notch*16+chin*10+joint*4;
      const r=radius+w*(10*notch+2.8*joint+4*chin-3*rear-4*rim);
      const rise=(j===13?10:3)*rear+rim*(j>=11?8:2);
      p.setX(i,bend(d)+side*Math.max(23.5,r));
      p.setY(i,Math.min(38,y+w*(rise-cut)));
      const shade=1-w*(.34*notch+.23*joint);
      c.setXYZ(i,c.getX(i)*shade,c.getY(i)*shade,c.getZ(i)*shade);
    }
  }
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return g;
}

export function bankShoulder(T,wall,terrain,bend){
  const base=wall.root.geometry,copy=base.clone(),v=copy.attributes.position;
  const range=wall.ranges.find(site=>site.at===1103&&site.side===-1);
  if(!range||range.form!=="fin")throw RangeError("Missing left bend fin");
  const {start,end,stride,at,side}=range;
  const g=terrain.root.children[0].geometry,p=g.attributes.position,ix=g.index;
  const tris=[],point=i=>new T.Vector3().fromBufferAttribute(p,i);
  for(let i=0;i<ix.count;i+=3){
    const k=ix.getX(i);
    if(Math.abs(-p.getZ(k)-at)>110||Math.abs(p.getX(k)-bend(-p.getZ(k)))>185)continue;
    tris.push([point(k),point(ix.getX(i+1)),point(ix.getX(i+2))]);
  }
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0)),hit=new T.Vector3();
  function seat(x,d){
    ray.origin.set(x,1200,-d);
    let top=-Infinity;
    for(const [a,b,c] of tris)if(ray.intersectTriangle(a,b,c,false,hit))top=Math.max(top,hit.y);
    if(!Number.isFinite(top))throw RangeError("Missing shoulder support");
    return top;
  }
  const {tilt}=rockUnit(at,side),noise=field(171),supports=[];
  // The front of the fin, shelf roots, lip and toe keep their indices.
  // Carry the dip across the hollow to a lower, offset secondary crest.
  const rows=(end-start)/stride;
  for(let i=0;i<rows;i++){
    const k=start+i*stride+12,u=2*i/(rows-1)-1;
    const d=-v.getZ(k),r=side*(v.getX(k)-bend(d)),y=v.getY(k);
    const q=noise(d*.186,at),s=at+54*u+6+tilt*9;
    const ramp=Math.max(0,1-Math.pow(Math.abs(u),4));
    const crest=Math.exp(-(((u+.29)/.26)**2))+.66*Math.exp(-(((u-.56)/.22)**2));
    const recess=Math.exp(-(((u-.065)/.15)**2));
    const offset=Math.max(52,r+9)+4*q+5*recess;
    const toe=offset+17+6*noise(s*.06,side);
    const x=bend(s)+side*toe,ground=seat(x,s);
    const ridge=(9+16*crest-8*recess+4*q+tilt*(s-at)*.28)*ramp;
    const h=Math.min(30.5,Math.max(y*.37,ridge-6*(1-ramp)));
    // Break the rising edge on the upstream side too. Make the first lip
    // lower than the main fin and expose the notch from a moving camera.
    const bow=Math.exp(-(((u+.38)/.19)**2));
    const incision=Math.exp(-(((u+.13)/.078)**2));
    for(let j=7;j<=12;j++){
      const index=k+j-12,t=(j-6)/6,station=-v.getZ(index);
      const radial=side*(v.getX(index)-bend(station));
      v.setY(index,Math.min(37.95,v.getY(index)+t*(bow*(10+q*3)-incision*8)));
      v.setX(index,bend(station)+side*Math.max(23.5,radial+t*(incision*6-bow*4)));
    }
    v.setXYZ(k+1,bend(s)+side*offset,h,-s);
    v.setXYZ(k+2,x,Math.min(h-1,ground-.9),-s);
    supports.push([s,ground,v.getY(k+2)]);
  }
  copy.computeVertexNormals();copy.computeBoundingSphere();copy.computeBoundingBox();
  return {supports,geometry:copy,update(active){
    wall.root.geometry=active?copy:base;
    copy.setDrawRange(base.drawRange.start,base.drawRange.count);
  },dispose(){wall.root.geometry=base;copy.dispose()}};
}

// Attach fragments at exact barycentric points on the host wall. Both distance
// tiers share that surface. A buried centre keeps the fragment intersecting it.
// Connect two oblique drainages to distinct boulder aprons. The reference
// bank stays available for gameplay and keeps all existing root coordinates.
// Break a continuous wall at the bend. Inputs are bank-local metres.
// The oblique fault cuts back from a high nose to an exposed lower bench.
export function bendWall(along,radius,height,phase=0){
  if(![along,radius,height,phase].every(Number.isFinite))throw RangeError("Invalid wall coordinates");
  const ridge=(v,r)=>Math.max(0,1-Math.abs(v)/r);
  const u=along-.39*(radius-50)+.31*(height-26)+phase;
  const cleft=ridge(u+15,11.5),fissure=ridge(u+15,3.7);
  const head=ridge(u-1,18),bench=ridge(u+38,20),rear=ridge(u-28,16);
  const step=Math.floor((height+.24*u+.28*radius)/4.35);
  const s=Math.sin(2.21*step+.17*u)+.6*Math.cos(.89*u+1.42*step);
  const lip=ridge(height+.22*u-21,3.2);
  return {
    retreat:11*cleft+4*fissure-9.4*head+2*bench-4*rear+1.9*s+2.3*lip,
    lift:13*head+6.2*rear-14*cleft-5*fissure-7.2*bench+1.8*s,
    shade:1-.39*cleft-.19*fissure+.06*s-.18*lip
  };
}
// Shape only the exposed upper bank, in metres after the first wall cut.
// A tilted slot runs between a narrow forward blade and a setback shoulder.
export function splitCrown(along,radius,height){
  if(![along,radius,height].every(Number.isFinite))throw RangeError("Invalid crest position");
  const ridge=(d,w)=>Math.max(0,1-Math.abs(d)/w);
  const t=Math.min(1,Math.max(0,(height-24)/23));
  const gain=t*t*(3-2*t)*Math.min(1,ridge(along-2,39)*1.65);
  const cross=radius-52-.21*(height-40)-.12*along;
  const slot=ridge(cross,12),seam=ridge(cross-1,4.6);
  const blade=Math.min(1,1.72*ridge(cross+14,10)),shoulder=ridge(cross-20,16);
  const joint=ridge(cross+19+.11*along,3.4),bed=ridge(cross-26,6);
  const step=Math.floor((along+.4*radius-.35*height)/5.4);
  const lip=Math.sin(step*3.9+radius*.32);
  return {retreat:gain*(2*slot-2.8*blade+1.1*lip),
    lift:gain*(5.7*blade-5.3*joint-18*slot-6*seam-6*shoulder+3.7*bed+2.1*lip),
    depth:gain*(6.2*slot+2*seam+3.7*shoulder-3.5*blade+2.3*joint),
    shade:1+gain*(.1*blade-.31*slot-.23*seam-.18*joint+.046*lip)};
}
// Leave a broad oblique saddle between two unequal bedding planes.
// Distances are relative to the deposit centre, independently of camera time.
export function rearSaddle(along,radius,height){
  if(![along,radius,height].every(Number.isFinite))throw RangeError("Invalid saddle position");
  const ridge=(q,w)=>Math.max(0,1-Math.abs(q)/w);
  const v=along+.52*(radius-58)-.26*(height-23);
  const saddle=ridge(v-5,20),rift=ridge(v-2,5.5),wing=ridge(v+23,24);
  const plane=ridge(v-42,31),slant=radius-.18*along+.23*height;
  const split=ridge(slant-64,7);
  const seam=Math.floor((v-.25*radius)/7.8);
  const edge=Math.sin(seam*2.17)*1.65+.8*Math.sin(slant*.31);
  const h=Math.min(1,Math.max(0,(height-9)/15)),w=h*h*(3-2*h);
  return {
    depth:w*(2.4*saddle-3.6*wing+1.4*plane),
    retreat:w*(7.8*saddle+3.3*rift-1.6*wing+3.6*split+.51*edge),
    lift:w*(9*wing-13*saddle-4*rift-6*split+4*plane+edge),
    shade:1+w*(.07*wing-.22*saddle-.17*rift-.15*split+.02*edge)
  };
}
export function fallAprons(T,slope,bend,material,sculpt=null,stations=null,finish=null){
  const {widthSegments,heightSegments}=slope.geometry.parameters;
  if(widthSegments<12||!heightSegments)throw RangeError("Expected an indexed bank grid");
  const pos=slope.geometry.attributes.position,width=widthSegments+1;
  const root=new T.Group(),noise=field(202),pieces=[],anchors=[];
  const vertex=i=>new T.Vector3().fromBufferAttribute(pos,i);
  const tent=(x,r)=>Math.max(0,1-Math.abs(x)/r);
  const blocks=new T.Object3D(),shade=new T.Color();
  // The last station dips against the first two. Every end runs into the hill.
  for(const [station,span,dip,height] of [[1240,105,.57,23],[1407,60,.38,17],[2044,94,-.72,21],[2376,77,-.43,14]]){
    const xyz=[],rgb=[],idx=[],rows=[],tint=new T.Color();
    for(let row=0;row<=heightSegments;row++){
      const k=row*width,off=-pos.getZ(k)-station;
      if(Math.abs(off)<span)rows.push(k);
    }
    if(rows.length<4)throw RangeError("Missing fall apron support");
    // Each new column shares the same edge as its neighbour. Retain the
    // perimeter of the buried strip and build deposit anchors on final faces.
    const density=sculpt&&(!stations||stations.includes(station))?3:1,columns=11*density+1,last=(rows.length-1)*density;
    for(let row=0;row<=last;row++){
      const edge=Math.min(1,row/(4*density),(last-row)/(4*density));
      const lineAt=row/density,lo=Math.floor(lineAt),hi=Math.ceil(lineAt);
      for(let column=0;column<columns;column++){
        const j=column/density;
        const sample=i=>vertex(rows[i]+Math.floor(j)).lerp(vertex(rows[i]+Math.ceil(j)),j%1);
        const p=sample(lo).lerp(sample(hi),lineAt%1),d=-p.z,x=p.x-bend(d),u=d-station;
        const line=u-dip*(x-42)+.22*p.y;
        const primary=tent(line+.19*span,.18*span);
        const second=tent(line-.29*span+.28*(x-52),.13*span);
        const channel=Math.max(primary,second),block=Math.floor((line+.07*p.y)/8);
        const mask=edge*Math.min(1,j/3,(11-j)/3);
        const ramp=tent(j-5.4,6.5),bed=noise(station+block,Math.floor(j/2))-.5;
        const breakage=.34*tent(line,.6*span)+.36*bed;
        const shelf=height*(.55+breakage)*(1-.96*channel)*ramp;
        const gain=mask*(shelf+Math.floor(shelf/4)*1.7);
        p.x=bend(d)+Math.max(26,x-mask*(3.3+5.5*ramp-6.1*channel+1.8*bed));
        p.y+=gain-(1-mask)*1.6;
        const i=xyz.length/3;
        const cut=density>1&&mask?sculpt(station,u,x,p.y):null;
        const blend=mask*Math.max(0,Math.min(1,(p.y-1.5)/8));
        if(cut){
          if(!Number.isFinite(cut.retreat+cut.lift+cut.shade)||cut.shade<0)throw RangeError("Invalid bank relief");
          p.x=Math.max(bend(d)+26,p.x+cut.retreat*blend);
          p.y=Math.max(Math.min(1.5,p.y),p.y+cut.lift*blend);
        }
        let shade=1;
        const crown=finish&&blend>0?finish(station,u,p.x-bend(d),p.y):null;
        if(crown){
          if(![crown.depth,crown.retreat,crown.lift,crown.shade].every(Number.isFinite)||crown.shade<0)
            throw RangeError("Invalid crest relief");
          const radius=p.x-bend(d),next=d+blend*crown.depth;
          p.x=bend(next)+Math.max(26,radius+blend*crown.retreat);
          p.z=-next;
          p.y=Math.max(Math.min(1.5,p.y),p.y+blend*crown.lift);
          shade+=blend*(crown.shade-1);
        }
        xyz.push(p.x,p.y,p.z);
        tint.set(j<3?0x625a4b:0x897968).multiplyScalar((.79+.39*bed-.4*channel)*(cut?1+blend*(cut.shade-1):1)*shade);
        rgb.push(tint.r,tint.g,tint.b);
        if(!j||!row)continue;
        idx.push(i-columns-1,i-columns,i-1,i-columns,i,i-1);
        if(row%density||column%density||j>5||!edge||p.y<.35||noise(d,block)<.25)continue;
        const a=new T.Vector3().fromArray(xyz,3*(i-columns)),b=new T.Vector3().fromArray(xyz,3*(i-1));
        const size=Math.min((p.x-bend(d)-23.5)*.28,(.5+1.9*second+.65*primary)*(1.4-.85*noise(i,station)));
        const anchor=p.clone().lerp(a,.32).lerp(b,.25);
        if(anchor.y<=.2||size<.12)continue;
        const reach=anchor.x-bend(-anchor.z)-23.5;
        const radius=Math.min(size,reach*.30);
        if(radius<.12)continue;
        blocks.position.copy(anchor);
        blocks.scale.set(radius,radius*(.52+.31*primary),radius*(1+second*.54));
        blocks.rotation.set(dip*.7+bed,dip+.18*block,.42+bed*.6);
        blocks.updateMatrix();
        pieces.push([blocks.matrix.clone(),.25+.18*noise(x,d)]);
        anchors.push({anchor,face:new T.Triangle(p,a,b),radius,station});
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new T.Mesh(g,slope.material);
    mesh.name="Gullies at "+station;root.add(mesh);
  }
  const stones=new T.InstancedMesh(talusMesh(T,1),material,pieces.length);
  pieces.forEach(([matrix,v],i)=>{stones.setMatrixAt(i,matrix);stones.setColorAt(i,shade.setRGB(v,.93*v,.84*v))});
  const detailed=stones.geometry,coarse=talusMesh(T,0);
  stones.computeBoundingSphere();root.add(stones);
  return {root,anchors,compact(enabled){
    const next=enabled?coarse:detailed;
    if(stones.geometry===next)return;
    stones.geometry=next;stones.computeBoundingSphere();
  },dispose(){
    (stones.geometry===coarse?detailed:coarse).dispose();
    root.removeFromParent();stones.dispose();for(const mesh of root.children)mesh.geometry.dispose();
  }};
}

export function bankFragments(T,wall,bend,material,grade=-1,drainage=false,plates=false){
  if(![-1,0,1,2].includes(grade))throw RangeError("Unknown deposit grade");
  const g=wall.root.geometry,p=g.attributes.position;
  const rand=field(142),o=new T.Object3D(),anchor=new T.Vector3(),blocks=[];
  const source=talusMesh(T,grade<0?1:grade),color=new T.Color();
  if(grade>=0){
    const points=source.attributes.position;
    for(let i=0;i<points.count;i++){
      const x=points.getX(i),y=points.getY(i),z=points.getZ(i);
      // Loose gravel, thin shear plates and an asymmetric broken wedge.
      if(!grade)points.setXYZ(i,x*.87,y*.7,z*.76);
      if(grade===1)points.setXYZ(i,x+.13*y,.37*y+.13*z,z);
      if(grade===2)points.setXYZ(i,x*(.78-.22*y),y+.19*x,z*(.81+.19*x));
    }
    source.computeVertexNormals();
  }
  source.computeBoundingSphere();
  for(const {start,end,side,at,stride,toeRow,lipRow} of wall.ranges){
    for(let k=start+stride;k<end-stride;k+=stride){
      const station=-p.getZ(k+2),{joint,tilt}=rockUnit(station,side);
      const run=rand(station*.095,at)*(.75+.25*Math.abs(joint));
      if(run<.32)continue;
      for(let j=0;j<5;j++){
        const q=rand(k,j),v=k+(j===0&&q>.4?lipRow:toeRow);
        const a=new T.Vector3().fromBufferAttribute(p,v);
        const b=new T.Vector3().fromBufferAttribute(p,v+stride);
        const c=new T.Vector3().fromBufferAttribute(p,v+1);
        anchor.copy(a).lerp(b,q).lerp(c,rand(j,k)*.87);
        if(anchor.y<-.45||anchor.y>11)continue;
        const gap=side*(anchor.x-bend(-anchor.z))-22;
        const size=Math.min(gap/3.8,(j?(.31+q*1.08):2.3+q*3.5)*(.58+run));
        if(size<.3)continue;
        if(grade>=0){
          const family=!j?2:(anchor.y<1.6||q<.36?0:1);
          if(grade!==family)continue;
          const dx=b.x-a.x,dz=b.z-a.z;
          o.position.copy(anchor);
          const span=size*(grade===0?.74:grade===1?1.08:.96);
          o.scale.set(span*(.78+.32*q),span*(.59+.26*run),span*(1.04+.29*q));
          o.rotation.set(tilt+.15*(q-.5),Math.atan2(dx,dz)+joint*.34,side*(.15+.24*q));
          let tint=.31+.26*q;
          if(drainage){
            // Vary the exposed edge about its barycentric anchor. Fines tuck
            // into the lee, slabs follow the dipping face, wedges turn upstream.
            const normal=new T.Triangle(a,b,c).getNormal(new T.Vector3());
            const up=Math.abs(normal.y);
            const lee=.5+.5*Math.cos(station*.141-.32*Math.abs(anchor.x-bend(station)));
            const rake=Math.max(-.6,Math.min(.6,Math.atan2(b.y-a.y,Math.hypot(dx,dz))));
            o.rotation.y+=side*(grade===2?.33:grade===1?-.21:joint*.6);
            o.rotation.x+=.44*rake;
            o.rotation.z+=side*(1-up)*(grade===1?.51:.16);
            if(!grade)o.scale.multiplyScalar(.62+lee*.5);
            if(grade===1)o.scale.y*=.76+.21*up;
            tint*=.78+.28*up-.19*lee+.18*Number(grade===1);
            if(plates&&side>0){
              const faceDip=.22+tilt+.17*joint;
              o.rotation.x+=faceDip;
              o.rotation.z+=.22*rake;
              if(grade){
                o.scale.z*=1.24+.18*lee;
                o.scale.y*=.71+.15*up;
              }else o.scale.multiplyScalar(.66+.18*lee);
              tint*=.88+.24*lee;
            }
          }
          o.updateMatrix();
          blocks.push([o.matrix.clone(),tint,span]);
          continue;
        }
        o.position.copy(anchor);
        o.scale.set(size*1.04,size*(.55+.26*q),size*(1.15+.45*q));
        o.rotation.set(tilt+q*.67-.34,joint*.72+q,side*(.16-.8*q));o.updateMatrix();
        blocks.push([o.matrix.clone(),.25+.27*q,size]);
      }
    }
  }
  const root=new T.InstancedMesh(source,material,blocks.length);
  root.name="Footwall talus";root.userData.shoreFragment=true;root.visible=false;
  blocks.forEach(([matrix,tone],i)=>{
    root.setMatrixAt(i,matrix);
    root.setColorAt(i,color.setRGB(tone,tone*.93,tone*.86));
  });
  // Keep the conservative full sphere. The active prefix changes on every
  // approach and must stay valid for the reflected and light cameras too.
  root.computeBoundingSphere();
  const matrix=root.instanceMatrix,tint=root.instanceColor;
  if(!tint)return {root,update(){},dispose(){root.removeFromParent();root.dispose();source.dispose()}};
  matrix.setUsage(T.DynamicDrawUsage);tint.setUsage(T.DynamicDrawUsage);
  const original=matrix.array.slice(),rgb=tint.array.slice();
  let last=0,limit=0;
  function update(station,reach=0){
    if(!Number.isFinite(station)||!Number.isFinite(reach)||reach<0)
      throw RangeError("Expected finite bank station and nonnegative reach");
    if(reach===limit&&(!reach||station===last))return;
    limit=reach;last=station;
    let n=0;
    if(!limit){
      matrix.array.set(original);tint.array.set(rgb);n=blocks.length;
    }else{
      for(let i=0;i<blocks.length;i++){
        const offset=16*i,depth=-original[offset+14]-station;
        const end=Math.max(72,reach*(.58+Math.min(2.8,blocks[i][2]*.68)));
        // Behind the camera keep a guard band for shadows and the mirror.
        const range=depth>=0?end:Math.max(58,Math.min(121,end*.51));
        const u=Math.min(1,(range-Math.abs(depth))/(range*.31));
        if(u<=0)continue;
        // Contract towards the point embedded in the face. Translation and
        // instance colour are never interpolated from the previous draw.
        const scale=u*u*(3-2*u);
        for(let k=0;k<16;k++)matrix.array[16*n+k]=original[offset+k]*(k<12?scale:1);
        for(let k=0;k<3;k++)tint.array[3*n+k]=rgb[3*i+k];
        n++;
      }
    }
    root.count=n;
    for(const a of [matrix,tint]){
      a.clearUpdateRanges();
      if(n){a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}
    }
  }
  return {root,update,dispose(){root.removeFromParent();root.dispose();source.dispose()}};
}

// Expose rock at the road cut. Anchor each block in the exact snow surface,
// and reject it when the conservative lateral extent approaches a marker.
export function snowCut(T,centre,heightAt,stone,trunks=[]){
  const noise=field(152),g=talusMesh(T,2),p=g.attributes.position,c=g.attributes.color;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const load=Math.max(0,Math.min(1,4.7*(y-.46+.17*x+.13*Math.sin(3*z))));
    p.setXYZ(i,x+.11*y,y*.83+.09*load,z);
    const facet=.043+.043*noise(x*4,z*5);
    c.setXYZ(i,facet+.74*load,facet*1.21+.78*load,facet*1.56+.84*load);
  }
  g.computeVertexNormals();g.computeBoundingSphere();
  const pose=new T.Object3D(),pt=new T.Vector3(),slots=[];
  for(let j=0;j<119;j++){
    const d=9+j*6.4,side=noise(j,4)>.48?1:-1;
    if(noise(d/27,side)<.32)continue;
    for(let k=0;k<4;k++){
      const s=d+1.6*k+noise(j,k),size=(k?1.2:2.09)*(.57+noise(j,14+k));
      const x=centre(s)+side*(6.85+.73*size+noise(k,j)*1.36);
      const h=heightAt(x,s);
      if(!Number.isFinite(h))continue;
      pose.position.set(x,h-.14*size,-s);pose.rotation.set(.08*side,.3*side+.48*noise(k,63),-.13*side);
      pose.scale.set(size*.61,size*(.7+.42*noise(s,j)),size*1.13);pose.updateMatrix();
      let clear=true,radius=0;
      for(let i=0;i<p.count;i++){
        pt.fromBufferAttribute(p,i).applyMatrix4(pose.matrix);
        radius=Math.max(radius,Math.hypot(pt.x-x,pt.z+s));
        if(side*(pt.x-centre(-pt.z))<5.93){clear=false;break}
      }
      // Use the full rotated extent. An elongated slab can reach a trunk
      // even if the nominal centre spacing passes a width-only test.
      if(clear&&!trunks.some(([a,,z,r=.37])=>(a-x)**2+(z+s)**2<=(radius+r+.04)**2))
        slots.push({s,m:pose.matrix.clone()});
    }
  }
  const root=new T.InstancedMesh(g,stone,slots.length);
  root.castShadow=root.receiveShadow=true;root.visible=false;root.frustumCulled=false;
  root.name="Exposed winter cut";
  let last=-1;
  return {root,slots,update(d,on,burial=false){
    root.visible=!!on;
    const bin=Math.floor(d/16),key=bin*2+Number(burial);
    if(!on||last===key)return;
    last=key;let i=0;
    for(const a of slots)if(a.s>bin*16-31&&a.s<bin*16+229){
      root.setMatrixAt(i,a.m);
      if(burial)root.instanceMatrix.array[16*i+13]-=(.12+.24*noise(a.s*.18,7))*a.m.elements[5];
      i++;
    }
    root.count=i;root.instanceMatrix.needsUpdate=true;
  },dispose(){root.removeFromParent();g.dispose();root.dispose()}};
}

// Build successive sections across a bank in route metres. A low crust folds
// down behind the lip. Whole intervals disappear wherever a trunk intersects.
export function frostShelves(T,centre,heightAt,stone,trunks=[]){
  const xyz=[],rgb=[],ids=[],noise=field(167);
  const profile=[[.22,-.42],[.13,.22],[.41,.38],[.04,.55],[.26,.8],
    [.68,.86],[.66,.92],[.79,1.04],[1.75,.99],[2.45,-.38]];
  const rows=profile.length,sections=[];
  for(const side of [-1,1]){
    let last=-1;
    for(let i=0;i<752;i++){
      const d=9+i;
      const s=d+side*1.21;
      const bed=Math.sin(s*.104)+.37*Math.sin(s*.227+.45*side);
      if(bed<-.24){last=-1;continue}
      const wind=.5+.5*Math.sin(s*.191+side);
      const x=centre(d)+side*(6.25+.3*wind);
      const fault=1.-Math.abs(Math.sin(s*.379));
      const size=(.76+.92*wind+.51*bed)*(1.-.46*fault**6);
      const clear=trunks.every(([u,,z,r=.37])=>Math.abs(d+z)>1.28+r||
        side*(u-x)<-r-.4||side*(u-x)>2.98+r);
      if(!clear){last=-1;continue}
      const base=xyz.length/3;
      for(let j=0;j<rows;j++){
        const [span,rise]=profile[j],crust=j>=6;
        const offset=span+(j===2||j===4?.25*fault:.07*wind)+.12*noise(Math.floor(s/3),j);
        const u=x+side*offset;
        const y=heightAt(u,d);
        const cover=crust&&j<rows-1?.06+.16*(1.-wind):0;
        xyz.push(u,y+rise*size+cover,-d);
        const tone=.034+.064*noise(i>>1,j)+.024*bed;
        const ice=crust?.62+.23*wind:(j===2||j===5?.21*(1.-wind):0);
        rgb.push(tone+ice,tone*1.2+ice*1.05,tone*1.37+ice*1.11);
        if(last<0||j===0)continue;
        const a=last+j,b=base+j;
        if(side===1)ids.push(a-1,a,b-1,a,b,b-1);
        else ids.push(a-1,b-1,a,a,b-1,b);
      }
      sections.push({d,base,side,joined:last>=0});last=base;
    }
  }
  // Bury the first and last rings where a tree or a gap interrupts the
  // section. Ease into the bank instead of ending on a vertical open plane.
  for(let head=0;head<sections.length;){
    let tail=head;
    while(sections[tail+1]?.joined)tail++;
    for(let i=head;i<=tail;i++){
      const {base,d,side}=sections[i],fromEnd=Math.min(i-head,tail-i);
      const chip=noise(d,side);
      for(let j=0;j<rows;j++){
        const k=(base+j)*3,ground=heightAt(xyz[k],d);
        const w=Math.min(1,fromEnd*(.42+.26*noise(d,j)));
        const h=xyz[k+1]-ground,cap=j>=6;
        const dip=.17*Math.sin(d*1.19+side)+.16*(chip-.54);
        const crack=j===2||j===4?.21*chip:.025*noise(i,j);
        xyz[k]+=.18*chip+side*crack;
        const surface=heightAt(xyz[k],d);
        xyz[k+1]=surface-.29*(1-w)+w*(h*(.71+.21*chip)+(j>0&&j<rows-1?dip:0));
        if(!cap){
          const tone=.54+.28*noise(j,d);
          for(let c=0;c<3;c++)rgb[k+c]*=tone;
        }
      }
    }
    head=tail+1;
  }
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
  g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
  g.setIndex(ids);g.computeVertexNormals();g.computeBoundingSphere();
  const root=new T.Mesh(g,stone);root.name="Snow crust and exposed ledges";
  root.castShadow=root.receiveShadow=true;root.visible=false;
  const winter=g.clone(),p=winter.attributes.position,tint=winter.attributes.color;
  for(let i=0;i<sections.length;i++){
    const {base,side,d,joined}=sections[i];
    if(!joined||!sections[i+1]?.joined)continue;
    const lee=.5+.5*Math.sin(d*.203+side+.71*Math.cos(d*.11));
    for(let j=0;j<rows;j++){
      const k=base+j,x=p.getX(k),y=p.getY(k),ground=heightAt(x,d);
      if(j===0||j===rows-1){
        p.setY(k,Math.min(y,ground-.23));continue;
      }
      const cut=Math.abs(Math.sin(.92*(d+.41*y)+side+.56*Math.cos(.28*d)));
      const joint=Math.max(0,1-4.75*cut);
      const loaded=j>=6,overhang=j===6||j===7;
      const bed=.029*Math.sin(2.2*y+.63*d)+.037*(noise(d,j)-.5);
      // All changes are inside the original shoulder clearance.
      const shift=loaded?(overhang?-.114*lee:0):(.062+.19*joint)*(j>1?1:.3);
      const u=centre(d)+side*Math.max(6.22,side*(x-centre(d))+shift);
      const rise=loaded?.039+lee*(j===7?.27:.14):-.107*joint;
      p.setXYZ(k,u,heightAt(u,d)+(y-ground)+bed+rise,-d);
      const snow=loaded?.53+.36*lee+.06*noise(d,j):j===5?.13*lee:j===1?.25*lee:.013;
      const edge=loaded?1:.91-.63*joint;
      const value=edge*(.042+.054*noise(i>>2,j)+snow);
      tint.setXYZ(k,value*.94,value*1.016,value*1.11);
    }
  }
  winter.computeVertexNormals();winter.computeBoundingSphere();
  return {root,sections,rows,weather(on){root.geometry=on?winter:g},
    dispose(){root.removeFromParent();winter.dispose();g.dispose()}};
}
