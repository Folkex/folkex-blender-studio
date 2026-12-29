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
export function highlands(T,bend,{seed=85,scarps=false}={}){
  const sample=scarps?escarpment(seed):relief(seed),noise=field(seed+2),root=new T.Group(),points=[],stones=[];
  const stone=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.87});
  const w=104,h=920,updates=[];
  for(const side of [-1,1]){
    const geo=new T.PlaneGeometry(1,1,w,h),v=geo.attributes.position;
    const colors=new Float32Array(v.count*3),rock=new T.Color(),tree=new T.Color(0x42643c),snow=new T.Color(0xe5eef5);
    for(let i=0;i<v.count;i++){
      const row=Math.floor(i/(w+1)),col=i%(w+1);
      const d=-160+row*5+(noise(i,side)-.5)*2.4;
      const [x,y]=sample(d,col/w,side);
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
      if(up>.58&&y>1.4&&y<118&&q<.43+b*.34&&a>.21)points.push([x,y,d,3+b*8+q*5]);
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
  const control={value:false},prior=material.onBeforeCompile;
  material.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    shader.uniforms.bedrock={value:map};shader.uniforms.bedrockOn=control;
    shader.vertexShader="varying vec3 rockPos;\n"+shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nrockPos=(modelMatrix*vec4(position,1.)).xyz;");
    shader.fragmentShader=`varying vec3 rockPos;
      uniform sampler2D bedrock;
      uniform bool bedrockOn;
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
    `);
  };
  material.needsUpdate=true;
  return {update(on){control.value=!!on},dispose(){material.onBeforeCompile=prior;material.needsUpdate=true;map.dispose()}};
}
