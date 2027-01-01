// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {crowns as originalCrowns} from "./crowns.mjs";
import {shapedCrowns} from "./shaped-crowns.mjs";
import {winterCrowns} from "./winter-crowns.mjs";
import {treeDistances} from "./budget.mjs";
import {field,scatterSite,drainage} from "./highlands.mjs";
const crowns=[...originalCrowns,...winterCrowns];
// A Blender kit baked in a shared +Y-up frame. No scene data is loaded at runtime.
export function branchData(kind,shaped=false){
  if(!Number.isInteger(kind)||kind<0||kind>=crowns.length)throw RangeError("Unknown canopy");
  const bytes=Uint8Array.from(atob(shaped&&kind<8?shapedCrowns[kind]:crowns[kind]),c=>c.charCodeAt(0));
  if(!bytes.length||bytes.length%27)throw Error("Incomplete triangles");
  const src=new DataView(bytes.buffer),pos=[],colors=[];
  for(let i=0;i<bytes.length;i+=9)for(let j=0;j<3;j++){
    pos.push(src.getInt16(i+j*2,true)/24000);
    colors.push(bytes[i+6+j]/255);
  }
  return {pos,colors};
}
// Notch only open edges on the outer sprays. An interior edge, the trunk
// and the two old endpoints stay intact. Coordinates are fractions of height.
export function forkBoughs({pos,colors},feather=false,sprigs=false,openings=false){
  if(pos.length!==colors.length||pos.length%9)throw RangeError("Expected coloured triangles");
  const out={pos:[],colors:[]},edges=new Map(),ids=[];
  for(let i=0;i<pos.length;i+=3)ids.push(pos.slice(i,i+3).join("/"));
  const key=(a,b)=>ids[a]<ids[b]?ids[a]+"|"+ids[b]:ids[b]+"|"+ids[a];
  for(let i=0;i<ids.length;i+=3)for(let j=0;j<3;j++){
    const edge=key(i+j,i+(j+1)%3);edges.set(edge,1+(edges.get(edge)||0));
  }
  for(let i=0;i<ids.length;i+=3){
    let selected=-1,span=.073;
    for(let j=0;j<3;j++){
      const a=i+j,b=i+(j+1)%3;
      if(edges.get(key(a,b))!==1)continue;
      const ax=pos[3*a],az=pos[3*a+2],bx=pos[3*b],bz=pos[3*b+2];
      if(Math.min(Math.hypot(ax,az),Math.hypot(bx,bz))<.082)continue;
      const length=Math.hypot(bx-ax,bz-az);
      if(length>span){selected=j;span=length}
    }
    if(selected===-1){
      out.pos.push(...pos.slice(3*i,3*i+9));out.colors.push(...colors.slice(3*i,3*i+9));continue;
    }
    const a=i+selected,b=i+(selected+1)%3,c=i+(selected+2)%3;
    const ratio=.5+.16*Math.cos(121*pos[a*3]+87*pos[b*3+2]);
    for(const [input,dst] of [[pos,out.pos],[colors,out.colors]]){
      const v=j=>input.slice(3*j,3*j+3),u=v(a),w=v(b),stem=v(c);
      if(feather&&span>.053){
        // Two asymmetrical lobes share the original stem. Pull the crotch in
        // far enough to see through the outer spray and drop one narrow tip.
        const point=(t,reach,drop)=>stem.map((x,k)=>{
          const base=x+(u[k]*(1-t)+w[k]*t-x)*reach;
          return input===pos?base-(k===1?drop:0):Math.max(0,Math.min(1,base*(1-drop*8)));
        });
        if(sprigs){
          // Split the long exterior edges into drooping sprays. Short
          // interleaved tips expose the trunk without cutting shared edges.
          const lean=.009+.012*(.5+.5*Math.cos(71*pos[a*3+1]+39*pos[b*3]));
          if(openings){
            // Split the same six triangles into three separate tufts with
            // gaps through the stem. Position and colour share the fan.
            const drift=.049*Math.sin(79*pos[b*3]+45*pos[c*3+2]);
            const tip=.5+(ratio-.5)*.31+drift;
            const edge=[u,point(.12,.97,lean*.76),point(.245,.56,lean*.63),
              point(tip-.12,.65,0),point(tip,1.09,lean*1.72),point(tip+.09,.53,lean*.75),
              point(.79,.66,.003),point(.91,1.02,lean*.63),w];
            for(const first of [0,3,6])for(let j=first;j<first+2;j++)
              dst.push(...edge[j],...edge[j+1],...stem);
            continue;
          }
          const middle=point(ratio,1.08,lean*.83);
          const forkA=point(ratio*.6,.27,0),forkB=point(.45+.55*ratio,.24,0);
          const first=point(ratio*.37,1.15,lean),last=point(.76+.24*ratio,1.11,lean*1.61);
          const edge=[u,first,forkA,middle,forkB,last,w];
          for(let k=1;k<edge.length;k++)dst.push(...edge[k-1],...edge[k],...stem);
          continue;
        }
        const fork=point(ratio,.36,0),left=point(ratio*.77,1.16,.011);
        const lower=point(ratio+(1-ratio)*.29,1.05,.018);
        dst.push(...u,...left,...stem,...left,...fork,...stem,
          ...fork,...lower,...stem,...lower,...w,...stem);
        continue;
      }
      const tip=u.map((x,k)=>(x*ratio+w[k]*(1-ratio))*.59+stem[k]*.41);
      dst.push(...u,...tip,...stem,...tip,...w,...stem);
    }
  }
  return out;
}
export function branchMesh(T,kind,shaped=false,fork=false,feather=false,sprigs=false,openings=false){
  const source=branchData(kind,shaped);
  const {pos,colors}=fork?forkBoughs(source,feather,sprigs,openings):source,g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
  g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();g.computeBoundingSphere();
  return g;
}
// One reusable evergreen crown with a pinned trunk and layered needle sprays.
export function crown(T,detail=true){
  const n=field(184),pos=[],rgb=[];
  const tri=(a,b,c,k)=>{pos.push(...a,...b,...c);for(const f of [.78,.91,1.15])rgb.push(k*f*.39,k*f,k*f*.62)};
  const point=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
  for(let i=0;i<7;i++){
    const a=i*2*Math.PI/7;
    tri(point(a,.022,-.11),point(a+.9,.022,-.11),[0,1,0],.31);
  }
  const layers=detail?10:5,branches=detail?9:6;
  for(let j=0;j<layers;j++)for(let l=0;l<branches;l++){
    const a=(l+n(j,21))*Math.PI*2/branches,y=.13+j*.81/layers+.04*n(j,l);
    const r=(1-y)*(.16+.14*n(l+14,j))+.019;
    const tip=point(a,r,y-.024),top=[0,Math.min(1,y+.3),0],shoulder=point(a,r*.64,y+.093);
    const left=point(a-.52,r*.49,y+.008),right=point(a+.52,r*.49,y+.008);
    const k=(.67+.58*n(l,j+63))*(.48+y*.68);
    if(detail){
      tri(tip,left,shoulder,k);tri(tip,shoulder,right,k*.83);
      tri(left,top,shoulder,k*.93);tri(right,shoulder,top,k*.76);
    }else tri(left,top,right,k);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
  geo.setAttribute("color",new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();return geo;
}
// Quantiles of the original Blender sprays keep the distance hull close
// to the detailed crowns. Six staggered wedges per storey retain open slots.
export function sprayEnvelope(T){
  const rings=Array.from({length:6},()=>[]);
  for(const family of [0,1,2,4,5,6,7]){
    const {pos}=branchData(family,true);
    for(let i=0;i<pos.length;i+=3){
      const radius=Math.hypot(pos[i],pos[i+2]);
      if(radius>.029)rings[Math.max(0,Math.min(5,Math.floor((pos[i+1]-.07)*7)))].push(radius);
    }
  }
  const hull=crown(T,false),p=hull.attributes.position,colors=hull.attributes.color;
  const noise=field(197),axis=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r];
  for(const r of rings)r.sort((a,b)=>a-b);
  for(let j=0;j<5;j++)for(let k=0;k<6;k++){
    const row=rings[j],i=21+3*(6*j+k);
    const a=(k+noise(j,27))*Math.PI/3,y=.112+j*.157+noise(k,j)*.065;
    const span=.86*row[Math.floor(row.length*(.71+noise(j,k)*.25))];
    if(!Number.isFinite(span))throw Error("Missing nursery tier");
    for(const [offset,turn,ratio,lift] of [[0,-.42,1,-.027],[1,.35,.06,.31],[2,.46,.62,.061]]){
      const [x,z]=axis(a+turn,span*ratio);
      p.setXYZ(i+offset,x,Math.min(1,y+lift),z);
      const q=colors.getY(i+offset)*(.636+.144*noise(k+39,j));
      colors.setXYZ(i+offset,q*.53,q,q*.58);
    }
  }
  hull.computeVertexNormals();hull.setAttribute("farCrown",
    new T.BufferAttribute(new Float32Array(p.count).fill(1),1));
  return hull;
}
export function visibility(gap,range=1){
  return (gap<=-95||gap>=785*range)?-1:+(gap>165*range);
}
// Height above water, normal Y, a patch field and one independent seed per root.
export function stand(up,y,patch,seed){
  if(![up,y,patch,seed].every(Number.isFinite)||up<.59||y<1.4||y>110)return null;
  const moisture=.41*Math.exp(-y/22)+.59*patch;
  const shelter=Math.min(1,(up-.55)*2.7)*Math.min(1,(110-y)/38);
  const chance=(.38+.69*moisture)*(.24+.81*shelter);
  if(seed>chance)return null;
  return {size:.42+.5*shelter+.37*moisture,hue:moisture};
}
function standData(trees,noise,source){
  const positions=source.clone(),tints=[],matrix=positions.array;
  let count=0;
  trees.forEach(([x,y,d,,up=1],i)=>{
    const site=stand(up,y,noise(x/28,d/39),noise(x+41,d-6));
    if(!site)return;
    matrix.copyWithin(count*16,i*16,i*16+16);
    for(let j=0;j<11;j++)matrix[count*16+j]*=site.size;
    tints.push(site.hue);count++;
  });
  return {positions,tints,count};
}
export function familyAt(x,d,h,wet){
  if(![x,d,h,wet].every(Number.isFinite))throw RangeError("Forest site");
  const q=field(982)(x*.8,d*.78);
  if(h<7&&q<.65)return wet>.55?4:6;
  if(q>.79)return 7;
  if(q<.23)return 5;
  return q<.43?0:q<.64?1:2;
}
// Merge identical geometry within the current station window. Shadow participation is a key.
// Original pools own all geometry and materials. Keep instance uploads stable between station changes.
export function canopyBatches(T,root){
  const bins=new Map();
  return {update(enabled){
    for(const pool of bins.values())pool.mesh.visible=false;
    if(!enabled||!root.visible)return;
    const rows=new Map();
    for(const m of root.children)if(m.visible&&m.isInstancedMesh&&m.count&&!m.userData.pooled){
      const key=[m.geometry.id,m.material.id,m.customDepthMaterial?.id,+m.castShadow,+m.receiveShadow].join("/");
      if(!rows.has(key))rows.set(key,[]);
      rows.get(key).push(m);
    }
    for(const [key,group] of rows){
      if(group.length<2)continue;
      const count=group.reduce((n,m)=>n+m.count,0),a=group[0];
      let bin=bins.get(key);
      if(!bin||bin.mesh.instanceMatrix.count<count){
        if(bin){bin.mesh.removeFromParent();bin.mesh.dispose()}
        const size=2**Math.ceil(Math.log2(count));
        const mesh=new T.InstancedMesh(a.geometry,a.material,size);
        mesh.castShadow=a.castShadow;mesh.receiveShadow=a.receiveShadow;mesh.customDepthMaterial=a.customDepthMaterial;
        mesh.userData.pooled=true;
        mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(size*3),3);
        bin={mesh,stamp:""};bins.set(key,bin);root.add(mesh);
      }
      const stamp=group.map(m=>[m.id,m.count,m.instanceMatrix.version,m.instanceColor.version].join("~")).join("/");
      const {mesh}=bin;
      if(bin.stamp!==stamp){
        let start=0;
        for(const m of group){
          for(const field of ["instanceMatrix","instanceColor"]){
            const view=m[field],n=view.itemSize;
            mesh[field].array.set(view.array.subarray(0,m.count*n),start*n);
          }
          start+=m.count;
        }
        mesh.count=count;
        for(const attribute of [mesh.instanceMatrix,mesh.instanceColor]){
          attribute.clearUpdateRanges();attribute.addUpdateRange(0,attribute.itemSize*count);attribute.needsUpdate=true;
        }
        mesh.computeBoundingSphere();mesh.boundingSphere.radius+=12;bin.stamp=stamp;
      }
      for(const m of group)m.visible=false;
      mesh.visible=true;
    }
  },dispose(){for(const {mesh} of bins.values()){mesh.removeFromParent();mesh.dispose()}bins.clear()}};
}
export function remoteStand(x,limit){
  return Math.abs(x)>limit;
}
export function woodland(T,points,{snow=0,sideLimit=Infinity,palette=null,breadth=1}={}){
  const root=new T.Group(),time={value:0},noise=field(390),chunks=new Map();
  const leaf=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.91});
  const depth=new T.MeshDepthMaterial({side:T.DoubleSide,depthPacking:T.RGBADepthPacking});
  const plantFraction={value:1},branchGaps={value:false},frayedTips={value:false};
  const projected={value:[0,0,0]},limit={value:Math.min(1e8,sideLimit)};
  leaf.onBeforeCompile=depth.onBeforeCompile=s=>{
    s.uniforms.pineView=projected;s.uniforms.sideLimit=limit;
    s.uniforms.plantFraction=plantFraction;
    s.uniforms.frayedTips=frayedTips;
    s.uniforms.pineClock=time;s.uniforms.branchGaps=branchGaps;
    s.vertexShader="uniform float plantFraction; uniform bool frayedTips; uniform bool branchGaps; varying vec4 twig; uniform vec3 pineView; uniform float sideLimit; attribute float farCrown; varying vec2 treeBlend; uniform float pineClock;\n"+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 base=instanceMatrix[3].xz;
      float occupied=fract(dot(base,vec2(.31973,.73517)));
      float gust=sin(dot(base,vec2(.13,.037))+pineClock*1.61);
      // Work in the original Blender crown frame. Keep the trunk and distant hull fixed.
      twig=vec4(position,0.);
      if(branchGaps&&farCrown<.5){
        float gap=length(vec2(base.x,-base.y-pineView.x));
        float nearWeight=1.-smoothstep(78.,174.,gap);
        float arm=smoothstep(.019,.165,length(position.xz))*nearWeight;
        float key=dot(base,vec2(.137,.231));
        float angle=dot(position.xz,vec2(18.,-13.))+key;
        float tip=sin(angle+position.y*42.)*.65+.35*sin(23.*position.z+key);
        transformed.y+=arm*(.059*tip-.023);
        transformed.xz*=1.+arm*(.21*sin(angle*1.24+position.y*9.)-.06);
        twig.w=arm;
      }
      if(frayedTips){
        float radial=length(position.xz);
        float tip=smoothstep(.028,.135,radial);
        float phase=position.y*48.+dot(base,vec2(.113,.053));
        float cut=sin(dot(position.xz,vec2(-23.,29.))+phase);
        transformed.xz*=1.+tip*.17*cut;
        transformed.y+=tip*(.021*cut-.013);
        twig.w=max(twig.w,.88*tip);
      }
      transformed.xz+=vec2(.011,.006)*gust*pow(max(position.y,0.),2.);
      // A per-root threshold is identical for colour, shadow and both
      // detail levels. No reseeding or dependence on bunch draw order.
      if(occupied>=plantFraction)transformed=vec3(0.);
      float threshold=pineView.y*clamp(length(instanceMatrix[1].xyz)/10.,.75,1.21);
      float travel=max(-base.y-pineView.x,abs(base.x)>sideLimit?1.e6:-1.e6);
      treeBlend=vec2(farCrown,pineView.z>0.?smoothstep(threshold-18.,threshold+18.,travel):-1.);
    `);
    s.fragmentShader="uniform bool frayedTips; varying vec4 twig; varying vec2 treeBlend;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if(twig.w>.01){
        // Window clusters follow the spray, not the screen. Suppress fine cuts under minification.
        vec2 strand=vec2(twig.x+twig.z*.68,twig.y-.37*twig.x+.65*twig.z)*81.;
        float detail=1.-smoothstep(.4,1.7,length(fwidth(strand)));
        float split=sin(strand.x*1.45+sin(strand.y))*.51+.49*sin(strand.y*1.71+strand.x*.39);
        if(frayedTips){
          // Branch-local chevrons leave a spine through each taper. Both
          // depth and surface use this test, including the projected fade.
          float r=length(twig.xz);
          vec2 s=vec2(dot(twig.xz,vec2(28.,-31.)),twig.y*39.+r*22.);
          float resolved=1.-smoothstep(.48,1.95,length(fwidth(s)));
          float notch=sin(s.x+sin(s.y*.8))*.56+cos(s.y-s.x*.41)*.44;
          float taper=smoothstep(.033,.173,r+.036*sin(s.y));
          if(notch>1.-resolved*(.24+.61*taper)*twig.w)discard;
        }
        if(split>1.-.53*twig.w*detail)discard;
      }
      if(treeBlend.y>=0.){
        float sampleKey=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
        if((treeBlend.x>.5)!=(sampleKey<treeBlend.y))discard;
      }`);
  };
  const previous=leaf.onBeforeCompile;
  leaf.onBeforeCompile=s=>{
    previous(s);
    s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float endLight=twig.w*(.31+.69*clamp(twig.y,0.,1.));
      diffuseColor.rgb*=mix(vec3(1.),vec3(1.52,1.29,.94),endLight);
    `);
  };
  const shapes=[crown(T),crown(T,false)];
  for(const g of shapes){
    const c=g.attributes.color,v=g.attributes.position;
    for(let i=0;i<c.count;i++){
      const w=snow*Math.min(1,Math.max(0,(v.getY(i)-.12)*2));
      for(let j=0;j<3;j++)c.array[3*i+j]+=w*2.6;
    }
  }
  const pose=new T.Object3D(),tint=new T.Color();
  for(const p of points){
    const k=Math.floor(p[2]/55)+(remoteStand(p[0],sideLimit)?.5:0);
    if(!chunks.has(k))chunks.set(k,[]);
    chunks.get(k).push(p);
  }
  const detailed=[0,1,2,3,4,5,6,7].map(k=>k===3?null:branchMesh(T,k));
  for(const g of [...shapes,...detailed])if(g)g.setAttribute("farCrown",new T.BufferAttribute(
    new Float32Array(g.attributes.position.count).fill(+(g===shapes[1])),1));
  let exposed=false,hull,forks=false;
  const shapesByKind=new Map();
  function nearCrown(k){
    if(!exposed)return detailed[k];
    const id=forks?k+32:k;
    if(!shapesByKind.has(id)){
      const g=branchMesh(T,k,true,forks);
      g.setAttribute("farCrown",new T.BufferAttribute(new Float32Array(g.attributes.position.count),1));
      shapesByKind.set(id,g);
    }
    return shapesByKind.get(id);
  }
  const all=new Map();
  function plant(batch){
    const kits=new Map();
    for(const [i,[x,y,d,h,up]] of batch.trees.entries()){
      const wet=noise(x/28,d/39);
      const site=stand(up,y,wet,noise(x+41,d-6));
      if(!site)continue;
      const kind=familyAt(x,d,h,site.hue);
      if(!kits.has(kind))kits.set(kind,[]);
      kits.get(kind).push([i,site]);
    }
    const children=[];
    for(const [kind,trees] of kits){
      const m=new T.InstancedMesh(detailed[kind],leaf,trees.length);
      m.userData.crown=kind;m.customDepthMaterial=depth;
      trees.forEach(([idx,site],j)=>{
        const src=batch.original.array.subarray(16*idx,16*idx+16);
        const dst=m.instanceMatrix.array.subarray(j*16,j*16+16);
        dst.set(src);
        for(let a=0;a<11;a++)dst[a]*=site.size;
        const q=noise(idx,batch.station),w=site.hue;
        tint.setRGB(1.21-.62*w+.23*q,.71+.43*w+.18*q,.59+.33*w);
        if(palette)palette(tint,src[12],src[13],-src[14]);
        m.setColorAt(j,tint);
      });
      m.computeBoundingSphere();m.boundingSphere.radius+=10;
      root.add(m);children.push(m);
    }
    all.set(batch,children);
    return children;
  }
  const batches=[];
  for(const [bucket,trees] of chunks){
    const k=Math.floor(bucket),remote=k!==bucket;
    const mesh=new T.InstancedMesh(shapes[0],leaf,trees.length);mesh.customDepthMaterial=depth;
    trees.forEach(([x,y,d,h],i)=>{
      const a=noise(x,d),scale=h*(.71+.55*a);
      pose.position.set(x,y,-d);pose.scale.set(scale*(.78+.65*a)*breadth,scale,scale*breadth);pose.rotation.y=17*a;
      pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);
      tint.setRGB(.092+a*.093,.13+.17*a,.15+.088*a);mesh.setColorAt(i,tint);
    });
    mesh.computeBoundingSphere();mesh.boundingSphere.radius+=12;
    const legacy=mesh.instanceColor.clone(),summer=legacy.clone();
    for(let i=0;i<trees.length;i++){
      const a=noise(k,i);
      summer.setXYZ(i,.72+.6*a,.77+.53*a,.72+.4*a);
    }
    root.add(mesh);batches.push({mesh,remote,station:k*55+27.5,legacy,summer,
      trees,original:mesh.instanceMatrix.clone(),planted:false,kind:Math.floor(noise(k,75)*2.72)});
  }
  const packs=canopyBatches(T,root);
  return {root,sprays(enabled,shaped=false,broken=false,cover=1,fork=false){
      forks=!!fork;
      plantFraction.value=cover;
      branchGaps.value=!!enabled;exposed=!!shaped;frayedTips.value=!!(enabled&&shaped&&broken);
    },
    update(seconds,d,enabled=true,range=1,needles=false,sites=false,families=false,transition=false,compact=false,shadowEnd=110,nearLimit=Infinity){
    const blend=transition&&sites&&families&&needles;
    const nearReach=Math.min(nearLimit,165*range);
    projected.value=[d,nearReach,blend?1:0];
    root.visible=enabled;time.value=seconds;
    for(const batch of batches){
      const {mesh,station,legacy,summer,kind}=batch;
      const gap=station-d;
      const baseLevel=visibility(gap,range);
      const level=blend&&baseLevel>=0?1:baseLevel;
      mesh.visible=enabled&&level!==-1;
      const rich=needles&&level===0;
      const mixed=enabled&&sites&&families&&!(blend&&batch.remote)&&(blend?
        baseLevel>=0&&gap<=nearReach*1.21+47:rich);
      const children=all.get(batch)||(mixed?plant(batch):[]);
      for(const tree of children){
        if(mixed)tree.geometry=nearCrown(tree.userData.crown);
        tree.visible=!!mixed;tree.castShadow=gap<shadowEnd;tree.receiveShadow=gap<110;
      }
      if(mixed&&(!blend||gap<nearReach*.75-47)){mesh.visible=false;continue}
      if(mesh.visible){
        const nextGeo=rich?nearCrown(kind):level&&frayedTips.value?(hull??=sprayEnvelope(T)):shapes[level];
        const change=batch.planted!==!!sites;
        if(change){
          if(sites)batch.eco??=standData(batch.trees,noise,batch.original);
          mesh.instanceMatrix.array.set((sites?batch.eco.positions:batch.original).array);
          mesh.instanceMatrix.needsUpdate=true;
          mesh.count=sites?batch.eco.count:batch.trees.length;
          batch.planted=!!sites;
        }
        if(!change&&nextGeo===mesh.geometry){mesh.castShadow=gap<shadowEnd;mesh.receiveShadow=gap<110;continue}
        mesh.geometry=nextGeo;
        const next=rich?summer:legacy;
        if(next!==mesh.instanceColor){
          mesh.instanceColor.array.set(next.array);
          if(sites)batch.eco.tints.forEach((w,i)=>{
            const v=.72+.41*noise(i,station);
            const r=1.48-.76*w,g=.83+.41*w,b=.46+.6*w;
            tint.setRGB(v*r*(rich?1:.14),v*g*(rich?1:.21),v*b*(rich?1:.17));
            if(palette){
              const m=mesh.instanceMatrix.array.subarray(i*16);
              palette(tint,m[12],m[13],-m[14]);
            }
            mesh.setColorAt(i,tint);
          });
          mesh.instanceColor.needsUpdate=true;
        }
      }
      mesh.castShadow=gap<shadowEnd;mesh.receiveShadow=gap<110;
    }
    packs.update(compact);
  },dispose(){packs.dispose();root.removeFromParent();for(const b of batches)b.mesh.dispose();
    for(const list of all.values())for(const m of list)m.dispose();
    for(const g of shapesByKind.values())g.dispose();
    hull?.dispose();depth.dispose();leaf.dispose();[...shapes,...detailed].forEach(g=>g?.dispose())}};
}

// Uniform route stations with irregular horizontal spacing. Query both
// triangles in the same winding as the road index buffer, including bends.
export function bankHeight(vertices,columns,x,d,origin=-30){
  const row=Math.floor(d-origin),v=d-origin-row;
  if(row<0||(row+2)*columns>vertices.count)throw RangeError("Outside route");
  for(let i=row*columns;i<(row+1)*columns-1;i++){
    const a=i,b=i+1,c=i+columns,k=c+1;
    const left=(1-v)*vertices.getX(a)+v*vertices.getX(c);
    const right=(1-v)*vertices.getX(b)+v*vertices.getX(k);
    if(x<left||x>right)continue;
    const split=(1-v)*vertices.getX(a)+v*vertices.getX(k);
    if(x<split){
      const u=(x-left)/(vertices.getX(k)-vertices.getX(c));
      return vertices.getY(a)*(1-v)+vertices.getY(k)*u+vertices.getY(c)*(v-u);
    }
    const u=(right-x)/(vertices.getX(b)-vertices.getX(a));
    return vertices.getY(k)*v+vertices.getY(a)*u+vertices.getY(b)*(1-u-v);
  }
  throw RangeError("Outside bank");
}
export function planting(trunks,terrain,center,columns=85){
  const n=field(971);
  return trunks.map(([x,y,z,w,h])=>{
    const d=-z,side=Math.sign(x-center(d)),a=n(d/29,side),b=n(d/13,side*3);
    const shift=side*(((a-.5)*13+(b-.5)*6)+Math.sin(x*.53)*1.8);
    const offset=Math.max(8.3,Math.min(55,Math.abs(x-center(d))+side*shift));
    const next=center(d)+side*offset;
    const floor=bankHeight(terrain,columns,next,d);
    return [next-x,floor+.5*h-y-Math.max(.22,1.1*w)];
  });
}

// Unit-height evergreens. Each primary branch carries asymmetric drooping fans.
export function conifer(kind,young=false,simple=false){
  if(!Number.isInteger(kind)||kind<0||kind>2)throw RangeError("Unknown tree habit");
  const n=field(816+kind*38+Number(young)),pos=[],colors=[];
  const pt=(a,r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
  const tri=(a,b,c,tone)=>{
    pos.push(...a,...b,...c);for(let i=0;i<3;i++)colors.push(...tone);
  };
  const count=simple?4:7;
  for(let j=0;j<count;j++){
    const a=j*6.283/count,b=(j+1)*6.283/count;
    tri(pt(a,.015,-.04),pt(b,.015,-.04),[0,1,0],[.085,.047,.023]);
  }
  const floors=(simple?6:13)-(young?2:0);
  for(let row=0;row<floors;row++){
    const branches=simple?5:7+(row%3),lift=(kind===2?.24:.105)+(young?0:.055);
    for(let k=0;k<branches;k++){
      const a=(k+n(row,2))*Math.PI*2/branches+.21*n(row,k);
      const h=lift+(.945-lift)*(row+.48*n(k,row))/floors;
      const r=[.215,.147,.26][kind]*(.56+.61*n(k+30,row))*Math.pow(1-h,.79);
      const end=h-r*(.24+(.72-kind*.19)*n(row+6,k));
      const base=[0,h+.036,0],tip=pt(a,r,end);
      const left=pt(a-.42,r*.67,end-.025),right=pt(a+.48,r*.66,end+.012);
      const green=(.7+n(k,row))*(.64+h*.32);
      const needles=[.024*green,.088*green,.063*green];
      const ice=.51+.32*n(k+2,row+7);
      const upper=[ice*.84,ice*.93,ice];
      if(simple){tri(base,left,right,needles);tri(base,tip,right,upper);continue}
      const spine=pt(a,r*.6,h+.024);
      tri(base,left,spine,upper);tri(base,spine,right,upper);
      tri(spine,left,tip,needles);tri(spine,tip,right,needles);
      for(const s of [-1,1]){
        const out=pt(a+s*.33,r*.89,end-.038*n(k+4,row+9));
        tri(spine,s<0?left:right,out,n(k,row+35)>.65?upper:needles);
      }
    }
  }
  return {pos,colors};
}
// Snow clings to upper fans. The same displacement runs in the shadow pass.
// The CPU admits both models throughout the shader blend and the seven-metre cache cell.
export function candidate(distance,simple,near,far){
  return simple?distance>near-21&&distance<far+32:distance<=near+21;
}
export function canopyDistances(tier,canopy,trim=false){
  if(trim&&canopy&&tier!=="ultra"){
    const [near,far]=treeDistances(tier);return [near*.88,far*.92];
  }
  return tier==="ultra"&&canopy?[112,545]:treeDistances(tier);
}
export function winterBoughs(T,foliage){
  const fineFir={value:false},openFir={value:false},firGaps={value:false},sprayForks={value:false};
  const crownLoad={value:false},exposedTips={value:false},loaded={value:false},canopy={value:false},lee={value:false},tips={value:false};
  const active={value:false},clock={value:0},view={value:[0,0,0,0]};
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  const motion=shader=>{
    shader.uniforms.fineFir=fineFir;shader.uniforms.openFir=openFir;shader.uniforms.firGaps=firGaps;shader.uniforms.sprayForks=sprayForks;
    shader.uniforms.crownLoad=crownLoad;shader.uniforms.exposedTips=exposedTips;
    shader.uniforms.loadedFir=loaded;shader.uniforms.torn=tips;shader.uniforms.snowLee=lee;shader.uniforms.iceFans=canopy;shader.uniforms.forestView=view;shader.uniforms.firWeather=active;shader.uniforms.firTime=clock;
    shader.vertexShader=`uniform bool firWeather,iceFans,snowLee,torn,loadedFir,exposedTips,crownLoad;
      uniform bool firGaps,sprayForks;
      varying vec4 winterTip;
      uniform float firTime;
      uniform vec4 forestView;
      attribute float simpleCrown;
      varying vec3 forestBlend;
      varying vec3 sprig;
      varying vec2 exposure;
    `+shader.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sprig=position;
      vec2 pineBase=instanceMatrix[3].xz;
      float distanceToTree=abs(-pineBase.y-forestView.x);
      float limit=forestView.y*(snowLee?clamp(length(instanceMatrix[1].xyz)/9.,.77,1.18):1.);
      forestBlend=vec3(simpleCrown,smoothstep(limit-13.,limit+13.,distanceToTree),
        smoothstep(forestView.z-24.,forestView.z+24.,distanceToTree));
      float phase=dot(pineBase,vec2(.13,.063));
      float load=.62+.32*cos(phase*3.3);
      if(snowLee){
        vec3 branch=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
        load=clamp(load-.37*dot(branch.xz,vec2(.81,-.58))/max(.01,length(branch.xz)),.18,1.);
      }
      float extent=length(position.xz);
      if(torn){
        float leeSide=dot(mat3(instanceMatrix)*vec3(position.x,0.,position.z),vec3(-.66,0.,.74));
        load=clamp(load+.17*tanh(leeSide*1.6)+.12*cos(37.*position.y+phase),.12,1.);
      }
      // The same mass distribution deforms both the depth and lit crowns.
      if(loadedFir&&firWeather){
        float radial=smoothstep(.019,.136,extent);
        float floorHeight=smoothstep(.015,.24,position.y);
        vec2 twig=position.xz/max(.002,extent);
        float windward=dot(twig,vec2(sin(phase*2.),cos(phase*2.)));
        float band=sin(position.y*19.+phase+.9*windward);
        float clump=.5+.5*sin(position.y*7.2+phase*.83+2.3*windward);
        float bend=radial*floorHeight;
        load=mix(load,clamp(.72*load+.51*clump+.18*band-.13*windward,.04,1.),bend);
        transformed.xz*=1.+bend*(.16*windward+.115*band-.21*clump);
        transformed.y-=bend*min(.17*position.y,extent*.185*load*load);
        transformed.xz+=vec2(.043,-.026)*sin(phase)*floorHeight*position.y*position.y;
        if(exposedTips){
          float gap=sin(position.y*39.+phase+dot(twig,vec2(3.2,-1.7)));
          float breakage=bend*(.48+.52*gap);
          load*=1.-.47*breakage;
          transformed.y+=bend*(.033*gap-.032*load);
          transformed.xz*=1.-.29*breakage;
          if(crownLoad){
            float youth=1.-smoothstep(4.1,9.4,length(instanceMatrix[1].xyz));
            float leader=smoothstep(.66,.94,position.y);
            float head=cos(phase+.77+floor(position.y*9.)*.88);
            float shelter=smoothstep(-.59,.41,windward+head*.29);
            float mass=clamp(load*(1.31-.43*shelter)+.13*head,.11,1.);
            float weight=bend*(1.-.68*leader)*(1.-.39*youth);
            transformed.xz*=1.+weight*(.34*windward-.27*(1.-shelter)-.14*youth);
            transformed.y-=min(position.y*.12,extent*.42*mass*mass)*weight;
            transformed.y+=.03*bend*(youth+head);
            load=mix(load,mass*(.73+.27*shelter),weight);
          }
        }
      }
      winterTip=vec4(sprig,0.);
      if(firGaps){
        float span=smoothstep(.025,.146,length(sprig.xz));
        float tip=sin(sprig.y*53.+phase+.48*sin(sprig.z*31.)+dot(sprig.xz,vec2(-15.,24.)));
        float weight=span*(1.-smoothstep(41.,127.,distanceToTree));
        float pocket=clamp(.64+.38*tip-.81*sprig.x,.07,1.);
        load=mix(load,load*pocket,weight);
        transformed.xz*=1.+weight*(.22*tip-.08);
        transformed.y+=weight*(.026*tip-.051*load);
        winterTip.w=weight*(1.-.4*load);
      }
      // Identical whorl, weight and time on both sides of the LOD fade.
      if(sprayForks){
        float crown=smoothstep(.024,.124,extent)*smoothstep(.04,.22,sprig.y);
        float whorl=sin(34.*sprig.y+phase+.77*cos(dot(sprig.xz,vec2(-13.,19.))));
        float snowBed=clamp(load*.79+.32*whorl+.15,.02,1.);
        transformed.xz*=1.+crown*(.19*whorl-.048*snowBed);
        transformed.y+=crown*(.028*whorl-.041*snowBed);
        load=mix(load,snowBed,crown);
      }
      exposure=vec2(load,phase);
      if(firWeather){
        float gust=sin(1.62*firTime+phase)+.38*sin(3.7*firTime+.56*phase);
        float root=clamp(position.y,0.,1.);
        if(iceFans){
          float eddy=sin(dot(pineBase,vec2(.39,.02))+firTime*3.8+6.*position.y);
          transformed.xz+=vec2(.011,.027)*eddy*extent*(.72-.42*load)*root;
          transformed.y-=extent*load*.095*root;
        }
        if(torn){
          float sway=sin(2.74*firTime+phase+.33*position.y);
          transformed.xz+=vec2(.041,.024)*sway*extent*root*(1.-.54*load);
          transformed.y-=extent*.083*load*load;
        }
        transformed.xz+=vec2(.015,.008)*root*root*gust;
        transformed.y-=extent*load*(.168+.037*sin(firTime*2.6+phase+root*7.));
      }`);
    shader.fragmentShader=`uniform vec4 forestView;
      uniform bool firGaps,sprayForks;
      varying vec4 winterTip;
      varying vec3 forestBlend;
    `+shader.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if(winterTip.w>.01){
        vec2 strand=vec2(dot(winterTip.xz,vec2(31.,-24.)),winterTip.y*42.+length(winterTip.xz)*29.);
        float taper=1.-smoothstep(.48,1.89,length(fwidth(strand)));
        float notch=.52*sin(strand.x+.74*cos(strand.y))+.48*sin(strand.y-.54*strand.x);
        if(notch>1.-.81*taper*winterTip.w)discard;
      }
      if(forestView.w>.5){
        float dither=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
        if((forestBlend.x>.5)!=(dither<forestBlend.y)||dither<forestBlend.z)discard;
      }`);
  };
  depth.onBeforeCompile=motion;
  foliage.onBeforeCompile=shader=>{
    motion(shader);
    shader.fragmentShader=`uniform bool firWeather,iceFans,torn,loadedFir,exposedTips,crownLoad,openFir,fineFir;
      varying vec3 sprig;
      varying vec2 exposure;
    `+shader.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      if(firWeather&&length(sprig.xz)>.014){
        vec3 wn=normalize(normal*mat3(viewMatrix));
        vec3 p=sprig*vec3(153.,107.,193.);
        float flake=.48*sin(p.y+p.x+sin(p.z))+.32*cos(p.z-p.x)+.2*sin(p.y*2.71+exposure.y);
        float upward=.46+.54*wn.y;
        float cover=smoothstep(.78,1.16,upward*.83+.54*exposure.x+.27*flake+.31*diffuseColor.b);
        vec3 fir=mix(vec3(.009,.036,.027),vec3(.066,.138,.085),.5+.4*flake);
        vec3 snow=vec3(.77,.84,.94)*(.87+.18*flake);
        diffuseColor.rgb=mix(fir,snow,cover);
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        float light=max(0.,dot(normalize(-vViewPosition),mat3(viewMatrix)*normalize(vec3(.83,.52,-.38))));
        if(iceFans){
          vec3 solar=normalize(vec3(.83,.52,-.38));
          float frost=smoothstep(-.24,.61,wn.y+.27*flake+.25*exposure.x-.17);
          float carry=frost*(.66+.34*exposure.x);
          vec3 green=vec3(.026,.099,.071)*(.7+.45*flake+.34*sprig.y);
          if(torn){
            float fibre=sin(atan(sprig.z,sprig.x)*15.+4.*sin(sprig.y*7.));
            float wood=1.-smoothstep(.012,.031,length(sprig.xz));
            green=mix(green*vec3(.83,1.16,.71),vec3(.095,.049,.019)*(.77+.28*fibre),wood);
            carry=clamp(carry*(.62+.51*exposure.x)+.1*flake,0.,1.)*(1.-.62*wood);
            float thin=(1.-wood)*(1.-carry)*smoothstep(.025,.16,length(sprig.xz));
            totalEmissiveRadiance+=thin*vec3(.16,.26,.072)*(.18+.82*light)*(.43+.57*rim);
          }
          if(loadedFir){
            float branch=smoothstep(.014,.19,length(sprig.xz));
            float loaded=smoothstep(.21,.82,exposure.x+.37*(upward-.5)+.24*(flake-.5));
            carry=clamp(mix(carry,loaded,.63*branch)+.076*(flake-.5),0.,1.);
            green*=vec3(.62,.72,.63)*(.68+.31*light);
            snow*=.78+.22*upward;
            if(exposedTips){
              float tips=branch*smoothstep(-.4,.75,flake+.19*exposure.x);
              carry*=smoothstep(.06,.83,upward+.25*exposure.x)*(1.-.48*tips);
              green*=vec3(.72,.85,.77);
            }
          }
          if(firGaps){
            carry=clamp(carry*(.48+.73*exposure.x)+.3*max(0.,wn.y)*exposure.x,0.,1.);
            green*=vec3(.71,.67,.79);
          }
          if(sprayForks){
            float shelf=smoothstep(.01,.84,upward);
            carry=clamp(carry*(.53+.59*shelf)+.26*shelf*exposure.x,0.,1.);
          }
          if(openFir){
            float underside=smoothstep(-.18,.57,wn.y);
            float load=smoothstep(.19,.9,exposure.x+.29*flake+.12*upward);
            carry*=mix(.07,1.,underside)*(.34+.66*load);
            green*=mix(vec3(.46,.53,.59),vec3(.88,1.18,.91),underside);
            snow*=.84+.16*load;
            if(fineFir){
              float tips=smoothstep(.31,.88,flake+.18*exposure.x);
              carry*=mix(.51,1.,load)*(.79+.21*tips);
              green*=mix(vec3(.39,.55,.58),vec3(.93,1.09,.75),tips);
              totalEmissiveRadiance+=vec3(.19,.21,.084)*tips*rim*light*(1.-carry);
            }
          }
          diffuseColor.rgb=mix(green,snow,carry);
          float scatter=(.18+.82*light)*max(0.,dot(-wn,solar))*(1.-carry);
          totalEmissiveRadiance+=vec3(.148,.236,.077)*scatter+
            vec3(.114,.159,.26)*carry*rim*(1.-upward);
        }
        totalEmissiveRadiance+=vec3(.42,.37,.28)*light*rim*(.09+.31*cover);
      }`);
  };
  return {depth,update(t,enabled,d=0,tier="high",fade=false,enhanced=false,drift=false,split=false,compact=false,limit=Infinity,load=false,cuts=false,shelves=false,gaps=false,fork=false,feather=false,sprigs=false){
    fineFir.value=!!(sprigs&&fork&&feather);
    openFir.value=!!(feather&&fork);
    sprayForks.value=!!fork;firGaps.value=!!gaps;
    crownLoad.value=!!shelves;exposedTips.value=!!cuts;loaded.value=!!load;tips.value=!!split;lee.value=!!drift;
    canopy.value=!!enhanced;
    clock.value=t;active.value=!!enabled;
    const [range,far]=canopyDistances(tier,enhanced,compact),near=Math.min(range,limit);
    view.value=[d,Math.min(near,1e5),Math.min(far,1e5),fade?1:0];
  },dispose(){depth.dispose()}};
}
export function nursery(T,trunks,offsets,detail){
  const root=new T.Group(),noise=field(1284),groups=[],pose=new T.Object3D(),tint=new T.Color();
  const foliage=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94,flatShading:true});
  const frost=winterBoughs(T,foliage);
  const fans=[0,1,2,8,9,10,11,12,13].map(kind=>{
    const geo=branchMesh(T,kind);
    geo.setAttribute("simpleCrown",new T.BufferAttribute(new Float32Array(geo.attributes.position.count),1));
    return geo;
  });
  const forked=new Map();
  function forkFan(index,feather,sprigs,openings){
    const key=index+(feather?16:0)+(sprigs?32:0)+(openings?64:0);
    if(!forked.has(key)){
      const g=branchMesh(T,[0,1,2,8,9,10,11,12,13][index],false,true,feather,sprigs,openings);
      g.setAttribute("simpleCrown",new T.BufferAttribute(new Float32Array(g.attributes.position.count),1));
      forked.set(key,g);
    }
    return forked.get(key);
  }
  for(let kind=0;kind<3;kind++)for(const young of [true,false]){
    const members=[];
    trunks.forEach(([x,y,z,w,h],i)=>{
      if(Math.min(2,Math.floor(noise(i,34)*3))!==kind||(h<4.8)!==young)return;
      members.push({i,x,y:y-h*.5,z,h:h/.62,station:Math.floor(-z/42)*42+21});
    });
    for(const simple of [false,true]){
      const {pos,colors}=conifer(kind,young,simple);
      const geo=new T.BufferGeometry();
      geo.setAttribute("simpleCrown",new T.BufferAttribute(new Float32Array(pos.length/3).fill(+simple),1));
      geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
      const mesh=new T.InstancedMesh(geo,foliage,members.length);
      mesh.customDepthMaterial=frost.depth;mesh.receiveShadow=true;mesh.castShadow=!simple;mesh.frustumCulled=false;
      groups.push({mesh,members,simple,geo,kind});root.add(mesh);
    }
  }
  let key="";
  return {root,foliage,update(d,tier,enabled,bound,t=0,snow=false,fade=false,canopy=false,drift=false,trim=false,split=false,compact=false,skirt=false,limit=Infinity,load=false,cuts=false,shelves=false,gaps=false,fork=false,feather=false,sprigs=false,openings=false){
    frost.update(t,snow,d,tier,fade,canopy,drift,split,compact,limit,load,cuts,shelves,gaps,fork,feather,sprigs);
    root.visible=!!enabled;if(!enabled)return;
    const [range,far]=canopyDistances(tier,canopy,compact),near=Math.min(range,limit);
    const stamp=[Math.floor(d/7),tier,bound,fade,canopy,drift,trim,split,compact,skirt,near,fork,feather,sprigs,openings].join("/");
    if(key===stamp)return;key=stamp;
    for(const {members,mesh,simple,geo,kind} of groups){
      const index=kind+(split?(skirt?6:3):0);
      mesh.geometry=canopy&&!simple?(fork?forkFan(index,feather,sprigs,openings):fans[index]):geo;
      let j=0;
      for(const {i,x,y,z,h,station} of members){
        const mode=detail(tier,Math.max(0,Math.abs(station-7*Math.floor(d/7))-21));
        const projected=trim?Math.min(1.18,Math.max(.77,h/9)):simple?.77:1.18;
        if(fade?!candidate(Math.abs(-z-7*Math.floor(d/7)),simple,drift?near*projected:near,far):mode!==(simple?"simple":"full"))continue;
        const [dx,dy]=bound?offsets[i]:[0,0],q=noise(i,3);
        pose.position.set(x+dx,y+dy,z);pose.rotation.set(.036*(q-.5),6.28*q,.07*(noise(i,1)-.5));
        pose.scale.set(h*(.81+.44*q),h,h);pose.updateMatrix();mesh.setMatrixAt(j,pose.matrix);
        mesh.setColorAt(j++,tint.setRGB(.74+.31*q,.83+.25*q,.92+.14*q));
      }
      mesh.count=j;mesh.visible=j>0;mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
    }
  },dispose(){root.removeFromParent();frost.dispose();foliage.dispose();fans.forEach(g=>g.dispose());forked.forEach(g=>g.dispose());for(const {mesh,geo} of groups){geo.dispose();mesh.dispose()}}};
}

export function habitat(up,y,patch){
  if(![up,y,patch].every(Number.isFinite)||up<.52||y<.6||y>65)return 0;
  const moisture=.57+.43*Math.exp(-y/21);
  return Math.max(0,Math.min(1,(patch-.28)*2.3*moisture*(up-.37)*1.7));
}
// Derive roots from the undivided terrain before its dynamic index is installed.
export function community(up,h,shade,patch,coastal=false){
  if(![up,h,shade,patch].every(Number.isFinite)||up<.52||h<.65||h>(coastal?106:65))return null;
  const water=Math.exp(-h/(coastal?19:12));
  const shelter=Math.min(1,Math.max(0,.65*shade+.35*patch));
  const moisture=Math.min(1,.54*water+.72*shelter);
  const exposure=(coastal?.59:.86)*Math.min(1,(up-.48)*3.6);
  const density=exposure*(.1+.86*moisture)*Math.min(1,patch*2.3);
  const plant=moisture>.69&&up<.76?"moss":shelter>.52&&h>2?"brush":"grass";
  return {density,plant,moisture};
}
// Vertex colours carry the darker root contact. The local +Y axis follows the slope on moss.
export function groundHabit(kind,fringe=false){
  const vertices=[],rgb=[];
  const tri=(a,b,c,tone)=>{vertices.push(...a,...b,...c);rgb.push(...tone)};
  const rim=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)];
  const leaf=[.16,.2,.083,.54,.74,.35,1,.97,.76],bark=[.08,.06,.03,.32,.19,.09,.44,.28,.17];
  if(kind==="grass"){
    for(let i=0;i<8;i++){
      const a=2.39996*i,r=.26+.57*(i%5)/4,h=.55+.47*Math.sin(i*2.3)*.6;
      const toe=rim(a,.07,-.12),tip=rim(a+.25,r,h);
      const left=rim(a-.19,r*.58,h*.7),right=rim(a+.19,r*.58,h*.69);
      tri(toe,left,tip,leaf);tri(toe,right,tip,leaf);
    }
  }else if(kind==="brush"){
    for(let i=0;i<6;i++){
      const a=2.4*i,h=.48+.092*i,wood=rim(a,.39,h*.64);
      tri([-.056,-.11,.01],[.071,-.11,-.07],wood,bark);
      for(const s of [-1,1]){
        const tip=rim(a+s*.31,.53+.054*i,h+.16*s);
        const base=rim(a+s*.41,.32,.16*h);
        tri(wood,rim(a+s*.61,.66,h*.63),tip,leaf);
        tri(base,rim(a+s*.61,.66,h*.63),tip,leaf);
      }
    }
  }else if(kind==="moss"){
    if(fringe){
      // A low rosette of torn, overlapping cushions. Dark rims disappear into litter.
      for(let i=0;i<11;i++){
        const a=2.4*i,r=.22+.066*(i%7),tip=rim(a,r,-.12);
        tri(rim(a-.68,r*.62,-.07),tip,rim(a+.24,r*.36,.08+.09*(i%4)),
          [.14,.15,.084,.21,.23,.12,.41,.52,.28]);
        tri([0,-.1,0],rim(a+.69,.32,.02),rim(a+.24,r*.36,.08+.09*(i%4)),
          [.09,.11,.08,.22,.32,.16,.35,.42,.26]);
      }
      return {vertices,rgb};
    }
    const pad=i=>rim(i*Math.PI/5,.68+.19*Math.cos(3*i*Math.PI/5),-.16);
    for(let i=0;i<10;i++){
      const l=.44+.12*Math.cos(i);
      tri(pad(i),pad(i+1),[.07,.71,-.06],[.1,.17,.09,l,l+.19,.28,.75,.89,.43]);
    }
  }else throw RangeError("Ground cover type");
  return {vertices,rgb};
}
// Keep the contact fringe on the same triangle. The three corner samples
// lie on segments from the actual root to the host vertices, in metres.
export function rootFringe(point,triangle,radius){
  if(!(radius>0&&Number.isFinite(radius)))throw RangeError("Expected root radius in metres");
  return triangle.map(end=>{
    const r=Math.min(.86,radius/Math.max(.001,Math.hypot(...end.map((x,i)=>x-point[i]))));
    return point.map((x,i)=>x+(end[i]-x)*r);
  });
}
export function understory(T,banks,seed=859,habits="legacy",forms=false,fringe=false,centre=null,windEdge=false){
  const mixed=habits!=="legacy",coastal=habits==="coast";
  const floors=new Map(),contacts=[];
  const audit={water:0,steep:0,road:0,grass:0,brush:0,moss:0};
  const noise=field(seed),stands=new Map(),root=new T.Group();
  for(const {geometry,areaFraction=1} of banks){
    const v=geometry.attributes.position,ix=geometry.index.array;
    const at=i=>[v.getX(i),v.getY(i),v.getZ(i)];
    for(let i=0;i<ix.length;i+=3){
      const j=ix[i],y=v.getY(j);
      if(y<-.2||y>(coastal?108:69))continue;
      const a=at(j),b=at(ix[i+1]),c=at(ix[i+2]);
      const ab=new T.Vector3(...b).sub(new T.Vector3(...a));
      const normal=ab.cross(new T.Vector3(...c).sub(new T.Vector3(...a))).normalize();
      const patch=noise(a[0]/26,a[2]/31);
      const up=Math.abs(normal.y);
      const shelter=.64*noise(a[0]/18,a[2]/41)+.36*(.5+.5*normal.x*normal.z*2);
      const belt=centre?shelterStrip(a[0]-centre(-a[2]),y,-a[2]):fringe?noise(a[0]/13+7,a[2]/21):0;
      if(fringe&&(belt<.22||Math.abs(Math.sin(.025*a[2]-.008*a[0]-.013*y))<.105))continue;
      const chance=mixed?(community(up,y,shelter,patch,coastal)?.density||0):habitat(up,y,patch);
      if(chance*(fringe?.82+1.02*belt:1)<noise(j,4)||noise(i,127)>areaFraction)continue;
      for(let q=0;q<1+Math.floor(chance*(coastal?26:mixed?8:4));q++){
        const [x,h,z]=scatterSite(a,b,c,noise(i,q),noise(i,q+7));
        if(h<.57||h>(coastal?106:65))continue;
        const site=mixed?community(up,h,shelter,patch,coastal):null;
        if(mixed){
          if(!site||site.density<.046||coastal&&(-z>257||Math.abs(x)<43))continue;
          if(fringe){
            if(h<.68)continue;
            if(centre){
              const soil=shelterStrip(x-centre(-z),h,-z);
              if(soil<.10||Math.abs(x-centre(-z))<30)continue;
              if(soil>.45&&soil<.81&&h>3&&q%2===0)site.plant="brush";
              if(soil>.81&&q%2===0)site.plant="moss";
            }
            if(site.plant==="grass"&&belt>.58&&h>3&&q%3===0)site.plant="brush";
            if(site.plant==="moss"&&q%2)site.plant="grass";
          }
          if(windEdge){
            if((-z>224&&Math.abs(x)<117)||Math.abs(x)<51||h<1.18)continue;
            const pocket=noise(x/17,z/22);
            if(pocket<.28&&h<8)continue;
            if(up>.62&&pocket>.48&&h<40&&q%2===0)site.plant="brush";
          }
          if(fringe&&(centre||windEdge)&&site.plant!=="grass"&&Math.min(a[1],b[1],c[1])>.68){
            const side=centre?Math.abs(x-centre(-z)):Math.abs(x);
            const depth=Math.min(1,Math.max(0,(up-.53)*2.7))*(.38+.62*shelter);
            if(side>(centre?34:54)&&depth>.12){
              const radius=(.96+depth*3.2)*(site.plant==="brush"?1.14:1);
              const center=[x,h,z],corners=rootFringe(center,[a,b,c],radius);
              const bin=Math.floor(-z/80);
              if(!floors.has(bin))floors.set(bin,{vertices:[],colors:[]});
              const {vertices,colors}=floors.get(bin);
              for(let edge=0;edge<3;edge++){
                const p=corners[edge],q=corners[(edge+1)%3];
                const moss=site.plant==="moss",shade=moss?[.11,.14,.043,.79]:[.019,.012,.007,.93];
                const outer=[.17+.093*patch,.132+.07*depth,.067,.035];
                vertices.push(...center,...p,...q);colors.push(...shade,...outer,...outer);
              }
            }
          }
          audit[site.plant]++;
          if(h<.65)audit.water++;
          if(up<.52)audit.steep++;
          if(coastal&&-z>=270)audit.road++;
        }
        const k=forms&&site?Math.floor(-z/80)+":"+site.plant:Math.floor(-z/80);
        if(!stands.has(k))stands.set(k,[]);
        const shrub=noise(x/7,z/6)>.52;
        stands.get(k).push([x,h,z,shrub,noise(i+q,j),site,normal]);
      }
    }
  }
  const geom=new T.BufferGeometry(),vertices=[],rgb=[];
  for(let i=0;i<12;i++){
    const a=i*2.39996,u=Math.sin(a),v=Math.cos(a),r=.26+.74*noise(i,3);
    const h=.39+noise(i,56)*.81-.33*r,w=.073+.121*noise(i,97);
    vertices.push(.1*u,-.14,.1*v,u*r*.49-w*v,h*.6,v*r*.49+w*u,u*r,h,v*r,
      .1*u,-.14,.1*v,u*r,h,v*r,u*r*.54+w*v,h*.47,v*r*.54-w*u);
    rgb.push(.19,.23,.14,.62,.74,.44,1,.95,.69,.13,.15,.08,1,.95,.63,.49,.71,.34);
  }
  geom.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  geom.setAttribute("color",new T.Float32BufferAttribute(rgb,3));geom.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
  const pose=new T.Object3D(),tint=new T.Color();
  const shapes=new Map();
  for(const [k,items] of stands){
    const [station,kind]=String(k).split(":");
    if(kind&&!shapes.has(kind)){
      const {vertices,rgb}=groundHabit(kind,fringe),g=new T.BufferGeometry();
      if(windEdge&&kind==="brush"){
        for(let i=0;i<5;i++){
          const a=i*2.4,x=Math.cos(a),z=Math.sin(a),span=.35+noise(i,52)*.42;
          vertices.push(-z*.043,.04,x*.043, z*.043,.13,-x*.043, x*span,-.12,z*span);
          rgb.push(.23,.11,.053,.55,.32,.16,.21,.096,.042);
        }
      }
      g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
      g.setAttribute("color",new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();shapes.set(kind,g);
    }
    const mesh=new T.InstancedMesh(kind?shapes.get(kind):geom,mat,items.length);
    mesh.userData.station=Number(station)*80+40;mesh.userData.habit=kind;
    items.forEach(([x,h,z,shrub,r,site,normal],i)=>{
      const size=shrub?1.47+r*2.11:.52+r*.77;
      pose.position.set(x,h-.05,z);pose.rotation.set(0,6.28*r,0);
      pose.scale.set(size,shrub?size*.81:size*1.15,size);pose.updateMatrix();
      if(site){
        const w=site.moisture,moss=site.plant==="moss",bush=site.plant==="brush";
        const radius=(coastal?1.56:1)*(moss?1.6+2.6*r:bush?1.08+r*2.57:.34+r*.78);
        pose.scale.set(radius,radius*(moss?.09:bush?.71:1.34),radius);
        pose.position.y=h-(moss?.015:.05);
        if(forms){
          const wet=.64+.48*w;
          pose.scale.multiplyScalar((moss?1.03:bush?1.19:.9)*wet);
          if(!moss){
            const n=normal.clone().multiplyScalar(normal.y<0?-1:1);
            const up=new T.Vector3(0,1,0);
            pose.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(up,up.clone().lerp(n,.39).normalize()));
          }
        }
        if(moss){
          const n=normal.clone().multiplyScalar(normal.y<0?-1:1);
          pose.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);
        }
        if(fringe){
          pose.scale.multiplyScalar(moss?.68:bush?.82+.24*r:.68+.41*r);
          pose.position.y=h;
        }
        pose.updateMatrix();
        mesh.setColorAt(i,tint.setHSL((bush?.174:.103)+.117*w+(coastal?.036:0),.36+.13*r,.18+.16*r-.03*w));
        if(fringe){
          const dry=.76+.22*noise(x/6,z/7);
          mesh.setColorAt(i,tint.setRGB((bush?.11:.17)*dry,(.135+.071*w)*dry,.089+.032*r));
        }
      }else mesh.setColorAt(i,tint.setHSL(shrub?.166+.116*r:.081+.11*r,.49,.19+.18*r));
      mesh.setMatrixAt(i,pose.matrix);
    });
    root.add(mesh);
  }
  const litter=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  for(const [station,{vertices,colors}] of floors){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    g.setAttribute("color",new T.Float32BufferAttribute(colors,4));
    const m=new T.Mesh(g,litter);m.userData.station=station*80+40;
    m.visible=false;contacts.push(m);root.add(m);
  }
  floors.clear();
  let receives=false;
  return {root,audit,contacts,census(camera){
    const active={grass:0,brush:0,moss:0},inFrame={...active};
    const projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const frustum=new T.Frustum().setFromProjectionMatrix(projection);
    const point=new T.Vector3(),mx=new T.Matrix4();
    for(const mesh of root.children)if(mesh.visible&&root.visible&&mesh.userData.habit){
      const k=mesh.userData.habit;
      active[k]+=mesh.count;
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,mx);point.setFromMatrixPosition(mx).applyMatrix4(mesh.matrixWorld);
        if(frustum.containsPoint(point))inFrame[k]++;
      }
    }
    return {active,inFrame};
  },shadow(enabled){
    if(receives===!!enabled)return;
    receives=!!enabled;
    for(const mesh of root.children)if(mesh.isInstancedMesh)mesh.receiveShadow=receives;
    mat.color.setRGB(...(receives?[.68,.79,.69]:[1,1,1]));
  },update(d,on,range=1,soil=false){
    root.visible=!!on;
    for(const mesh of root.children){
      const gap=mesh.userData.station-d;
      mesh.castShadow=gap<96&&mesh.receiveShadow;
      mesh.visible=gap>=-100&&gap<227*range+40&&(mesh.isInstancedMesh||!!soil);
    }
  },dispose(){root.removeFromParent();for(const m of root.children)if(m.isInstancedMesh)m.dispose();else m.geometry.dispose();litter.dispose();geom.dispose();for(const g of shapes.values())g.dispose();mat.dispose()}};
}

// Regenerate after sculpting the banks. Clumps follow sheltered ledges and avoid open shore.
// The wall is in route coordinates. Probe from the open sky so a shelf
// under a projecting nose cannot recruit a tree. Keep the hit for QA.
export function shelfRoots(T,wall,centre){
  const g=wall.root.geometry,v=g.attributes.position,noise=field(613);
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0));
  const roots=[],bins=new Map(),index=g.index.array;
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),cross=new T.Vector3(),n=new T.Vector3();
  const cell=z=>Math.floor(z/5);
  for(let k=0;k<index.length;k+=3){
    const p=v.getZ(index[k]),q=v.getZ(index[k+1]),r=v.getZ(index[k+2]);
    for(let j=cell(Math.min(p,q,r));j<=cell(Math.max(p,q,r));j++){
      if(!bins.has(j))bins.set(j,[]);
      bins.get(j).push(k);
    }
  }
  function top(x,z){
    ray.origin.set(x,g.boundingBox.max.y+1,z);
    let highest=-Infinity,triangle=-1,up=0;
    for(const k of bins.get(cell(z))||[]){
      a.fromBufferAttribute(v,index[k]);b.fromBufferAttribute(v,index[k+1]);c.fromBufferAttribute(v,index[k+2]);
      if(!ray.intersectTriangle(a,b,c,false,cross)||cross.y<=highest)continue;
      highest=cross.y;triangle=k/3;
      up=T.Triangle.getNormal(a,b,c,n).y;
    }
    return {y:highest,triangle,up};
  }
  for(const {side,start,end,stride,at} of wall.ranges){
    const rows=(end-start)/stride;
    for(let i=3;i<rows-2;i++){
      const row=start+i*stride;
      for(const step of [10,11,12]){
        const k=row+step,seed=noise(k,at),mix=.12+.74*seed;
        const x=v.getX(k)*mix+v.getX(k-1)*(1-mix);
        const d=-v.getZ(k)*mix-v.getZ(k-1)*(1-mix);
        const shelter=.5+.31*Math.sin(.163*d+.062*x)+.19*Math.sin(.49*d);
        if(shelter<.33||Math.abs(x-centre(d))<29||Math.abs(d-at)<4.2)continue;
        const {y,triangle,up}=top(x,-d);
        if(triangle<0||index[triangle*3]<start||index[triangle*3]>=end)continue;
        const soil=shelter*up;
        if(up<.68||y<3.4||soil<.32||seed>soil+.18)continue;
        const low=step===10||soil<.47||noise(at,k)<.29;
        if(roots.some(r=>Math.hypot(x-r.point[0],d-r.point[2])<(low?1.06:3.3)))continue;
        const h=low?.76+soil*2.1:4.4+soil*6.7;
        roots.push({point:[x,y,d,h,up],triangle,soil,low,side,at});
      }
    }
  }
  return roots;
}
export function ledgeSite(x,h,d,up,coast,patch,centre=0){
  if(![x,h,d,up,patch,centre].every(Number.isFinite))return false;
  return up>=(coast?.54:.65)&&h>(coast?4:3.1)&&h<(coast?105:75)&&
    Math.abs(x-centre)>(coast?53:32)&&(!coast||d<253&&d> -80)&&patch>(coast?.39:.61);
}
export function copses(T,banks,{coast=false,centre=()=>0,seed=9912}={}){
  const noise=field(seed),points=[],slope=new Map();
  const key=(x,z)=>Math.round(Math.fround(x)*8)+"/"+Math.round(Math.fround(z)*8);
  for(const {geometry,areaFraction=1} of banks){
    const v=geometry.attributes.position,ix=geometry.index.array;
    const vertex=i=>[v.getX(i),v.getY(i),v.getZ(i)];
    for(let i=0;i<ix.length;i+=3){
      const j=ix[i],y=v.getY(j),z=v.getZ(j);
      if(y<1||y>115||(coast&&-z>275))continue;
      const a=vertex(j),b=vertex(ix[i+1]),c=vertex(ix[i+2]);
      const u=new T.Vector3(...b).sub(new T.Vector3(...a));
      const n=u.cross(new T.Vector3(...c).sub(new T.Vector3(...a))).normalize();
      const up=Math.abs(n.y),patch=noise(a[0]/34,z/31);
      if(!ledgeSite(a[0],y,-z,up,coast,patch,centre(-z)))continue;
      if(noise(i,8)>(coast?.91:.185)*areaFraction)continue;
      const count=coast?3+Math.floor(8*patch):2+Math.floor(2*patch);
      for(let k=0;k<count;k++){
        const [x,h,w]=scatterSite(a,b,c,noise(i+11,k),noise(i+55,k+7));
        if(!ledgeSite(x,h,-w,up,coast,patch,centre(-w)))continue;
        const size=(k===0?11:3.1)+(coast?12:8)*noise(i,k+31);
        points.push([x,h,-w,size,up]);slope.set(key(x,w),up);
      }
    }
  }
  const group=woodland(T,points,{sideLimit:banks.some(b=>b.areaFraction<1)?181:Infinity});
  return {...group,count:points.length,grade:(x,z)=>slope.get(key(x,z))};
}

// Open chutes have bare centres and moist shoulders. Elevation is measured
// above the local datum. This is a placement rule, independent of tree meshes.
export function forestMargin(x,y,d,up,patch){
  if(![x,y,d,up,patch].every(Number.isFinite)||Math.abs(x)<36||up<.62||y<4.2||y>103)return 0;
  const chute=Math.abs(Math.sin(.025*d+.008*x+.013*y+.75*Math.cos(.008*d)));
  if(chute<.16)return 0;
  const spur=Math.exp(-(((chute-.47)/.28)**2));
  const belt=Math.min(1,(y-4)/17,(105-y)/26);
  return belt*Math.min(1,Math.max(0,1.24*patch+.74*spur+.35*up-.64));
}
// Return tree heights in metres for stable recruitment patches. A zero
// height leaves an exposed gap. The same field drives both shadow and colour.
export function cohortHeight(base,patch,age,margin){
  if(![base,patch,age,margin].every(Number.isFinite)||base<=0)throw RangeError("Invalid stand");
  if(patch<.21||margin<=.08)return 0;
  if(age<.27||patch<.38)return 1.1+3.6*margin+age;
  const adult=age>.69?1.23:.79;
  return base*adult*(.68+.59*patch);
}
// A band on the slope crosses tree, shrub and litter placement. Never
// plant in the central chute. Coordinates and crown diameters are in metres.
export function shelterStrip(x,y,d){
  const line=Math.abs(Math.sin(.025*d+.008*x+.013*y+.75*Math.cos(.008*d)));
  const shade=.5+.5*Math.sin(d*.032+x*.017-y*.051+.77*Math.cos(.042*x));
  return Math.min(1,Math.max(0,(line-.18)*4.8))*(.16+.84*shade);
}
// Use a broad stand edge and a narrower opening along active runoff.
export function forestPatch(x,y,d,noise){
  const moisture=noise((x+.21*d)/66,(d-.28*x)/96);
  const exposure=noise(x/34+4,d/45-8);
  const {channel,rib}=drainage(d,x,y);
  const edge=Math.min(1,Math.max(0,(moisture*.71+exposure*.29-.32)*3.9));
  const stream=Math.min(1,Math.max(0,(channel-.53)*3.2));
  const rock=Math.min(1,Math.max(0,(rib-.62)*2.6));
  return edge*(1-stream)*(1-rock)*(.69+.31*shelterStrip(x,y,d));
}
// Bank-relative gaps in metres. The two streams leave unplanted toes.
export function forestBelt(x,y,d,up,n){
  const pocket=forestPatch(x,y,d,n);
  const long=n(x/87-d*.0027,d/164+7);
  const core=n((x+.37*d)/32,d/51+.08*y);
  const breakage=n(x/18,d/26);
  const head=x>0&&Math.abs(d-1240)<108;
  const drainage=head?Math.min(Math.abs(d-1220-.57*(x-42)+.22*y),
    Math.abs(d-1271-.29*(x-42)+.22*y)):Infinity;
  if(up<.62||Math.abs(x)<39||y<=4.5||drainage<9||(head&&x<94&&y<26))return 0;
  const access=Math.min(1,(drainage-9)/14,(up-.62)*6.4);
  return Math.max(0,Math.min(1,access*(.46*pocket+.64*long+.39*core+.19*breakage-.36)));
}
// Plant small groups in pockets on exposed talus. Cast down through the
// actual folded apron to discard hidden faces and retain the source triangle.
export function apronRoots(T,apron,centre,seed=222){
  const noise=field(seed),roots=[],cells=new Set();
  for(const mesh of apron.root.children){
    if(mesh.isInstancedMesh)continue;
    const geo=mesh.geometry,ix=geo.index.array,v=geo.attributes.position;
    const point=i=>new T.Vector3().fromBufferAttribute(v,i);
    const ray=new T.Raycaster(),top=new T.Vector3(),down=new T.Vector3(0,-1,0);
    const triangles=[];
    for(let j=0;j<ix.length;j+=3){
      const tri=new T.Triangle(point(ix[j]),point(ix[j+1]),point(ix[j+2]));
      const up=Math.abs(tri.getNormal(top).y);
      if(up<.58||tri.getArea()<.19)continue;
      const p=tri.getMidpoint(new T.Vector3()),d=-p.z,x=p.x-centre(d);
      if(p.y<5||p.y>68||x<29||x>108)continue;
      const damp=noise(x/14,d/17);
      const bed=.62*damp+.38*noise(d/28+4,x/22);
      if(bed<.43||noise(j,d)<.17)continue;
      const size=(.75+noise(d,x)*3.5)*(.81+bed)+(up>.85&&noise(x,d)>.78?3:0);
      triangles.push({p,tri,up,bed,size});
    }
    triangles.sort((a,b)=>b.bed-a.bed);
    for(const {p,tri,up,bed,size} of triangles){
      const cell=Math.floor(p.x/2.5)+"/"+Math.floor(p.z/2.5);
      if(cells.has(cell))continue;
      top.copy(p);top.y+=75;ray.set(top,down);
      const hit=ray.intersectObject(mesh,false)[0];
      if(!hit||Math.abs(hit.point.y-p.y)>.001)continue;
      if(roots.some(k=>p.distanceToSquared(k.p)<(.26*(size+k.size)+.68)**2))continue;
      cells.add(cell);roots.push({p,tri,up,bed,size});
    }
  }
  return roots;
}
// Screen exposed drainage corridors and retain low growth at the grove edge.
export function gullyShelter(x,y,d,up,n){
  const fold=n((x-.56*d)/37+8,d/72+3);
  const runoff=Math.abs(Math.sin(.042*d+.059*x+.024*y+1.28*fold));
  const wet=Math.max(0,Math.min(1,(runoff-.16)*2.23));
  return Math.max(0,Math.min(1,(up-.62)*5))*
    Math.max(0,Math.min(1,(.84*fold+.57*n(x/20+3,d/29)-.18)*wet));
}
export function montaneStands(T,banks,centre=()=>0,seed=582,cohorts=false,linked=false,patches=false,belt=false,apron=null,clumps=false){
  const pockets=[],openings=[];
  let moved=0;
  const parcels=new Map();
  const noise=field(seed),points=[],grades=new Map();
  const key=(x,z)=>Math.round(Math.fround(x)*8)+"/"+Math.round(Math.fround(z)*8);
  for(const {geometry} of banks){
    const v=geometry.attributes.position,ix=geometry.index.array;
    const get=i=>[v.getX(i),v.getY(i),v.getZ(i)];
    for(let j=0;j<ix.length;j+=3){
      const i=ix[j],y=v.getY(i),d=-v.getZ(i),x=v.getX(i)-centre(d);
      if(y<3||y>110||Math.abs(x)>410||Math.abs(x)<36)continue;
      const a=get(i),b=get(ix[j+1]),c=get(ix[j+2]);
      const ab=new T.Vector3(...b).sub(new T.Vector3(...a));
      const up=Math.abs(ab.cross(new T.Vector3(...c).sub(new T.Vector3(...a))).normalize().y);
      const cover=forestMargin(x,y,d,up,noise(x/47,d/87));
      const band=noise(x/49+9,d/83-2);
      const lane=belt?forestBelt(x,y,d,up,noise):patches?forestPatch(x,y,d,noise):linked?shelterStrip(x,y,d):0;
      const habitat=belt?.88*lane*lane:patches?.014+.46*lane*lane:linked?.024+.48*lane*lane:cohorts?.06+.26*band:.18;
      if(cover*habitat<=noise(j,18))continue;
      for(let k=0;k<1+Math.floor(3*cover);k++){
        const [u,h,z]=scatterSite(a,b,c,noise(j,k+7),noise(j,k+33));
        const m=forestMargin(u-centre(-z),h,-z,up,noise((u-centre(-z))/47,-z/87));
        if(m<=.08)continue;
        const size=(k===0?12.5:4.6)+(3+7*m)*noise(i,k+12);
        const patch=noise((u-centre(-z))/49+9,-z/83-2);
        const soil=belt?forestBelt(u-centre(-z),h,-z,up,noise):patches?forestPatch(u-centre(-z),h,-z,noise):linked?shelterStrip(u-centre(-z),h,-z):patch;
        if(linked&&soil<.09)continue;
        const height=cohorts?cohortHeight(belt?size*(.68+.68*soil):size,linked?.34*patch+.66*soil:patch,noise(j+37,k*13),m):size;
        if(height===0)continue;
        if(linked){
          // Limit aggregate projected crown area per 24 m cell as seen
          // from the flight line. Count each overlapping root once.
          const x=u-centre(-z),cell=Math.floor(x/24)+"/"+Math.floor(-z/24);
          const area=parcels.get(cell)||0;
          const view=Math.max(46,Math.hypot(x,h-16)),angle=.32*height/view;
          const cover=angle*angle;
          if(area+cover>(24/view)**2*(.15+.56*soil))continue;
          parcels.set(cell,area+cover);
        }
        let stature=height;
        if(clumps&&belt){
          const core=gullyShelter(u-centre(-z),h,-z,up,noise);
          const age=noise(u/8,z/9);
          stature*=.42+.62*core+.31*age;
          if(core<.18&&Math.abs(u-centre(-z))<162)openings.push(points.length);
          if(k===0&&core>.58&&Math.abs(u-centre(-z))<154){
            const [px,py,pz]=scatterSite(a,b,c,noise(j,62),noise(j,84));
            const cross=px-centre(-pz);
            if(Math.hypot(px-u,pz-z)>2.2&&py>=5&&py<101&&
                forestBelt(cross,py,-pz,up,noise)>.2&&gullyShelter(cross,py,-pz,up,noise)>.46)
              pockets.push([px,py,-pz,Math.min(8.7,height*(.42+.34*age)),up]);
          }
        }
        points.push([u,h,-z,stature,up]);
        grades.set(key(u,z),up);
      }
    }
  }
  // Move a limited number of existing trees. Sample the same support triangle
  // as a mature tree, leaving space between trunks and avoiding exposed cuts.
  for(const slot of openings){
    if(moved===pockets.length)break;
    const [x,,d]=points[slot],next=pockets[moved++];
    grades.delete(key(x,-d));
    points[slot]=next;grades.set(key(next[0],-next[2]),next[4]);
  }
  if(apron){
    const candidates=apronRoots(T,apron,centre);
    let next=0;
    // Reassign distant plants without growing the live stand count.
    for(let i=0;i<points.length&&next<candidates.length;i++){
      const [x,,d]=points[i];
      if(Math.abs(x-centre(d))<196)continue;
      const {p,size,up}=candidates[next++];
      grades.delete(key(x,-d));
      points[i]=[p.x,p.y,-p.z,size,up];
      grades.set(key(p.x,p.z),up);
    }
  }
  const palette=(c,x,y,d)=>{
    const sun=noise(x/41,d/78);
    c.r*=.59+.65*sun;c.g*=.78+.29*sun;c.b*=.63+.18*sun+.24*y/105;
    if(linked){
      const core=patches?forestPatch(x-centre(d),y,d,noise):shelterStrip(x-centre(d),y,d);
      if(clumps&&belt){
        const shade=gullyShelter(x-centre(d),y,d,1,noise);
        c.r*=1.46-.64*shade;c.g*=1.07-.32*shade;c.b*=.75+.12*shade;
      }
      if(belt){
        const shade=forestBelt(x-centre(d),y,d,.95,noise);
        c.r*=1.12-.58*shade;c.g*=1.2-.53*shade;c.b*=1.17-.4*shade;
      }
      c.r*=1.07-.58*core;c.g*=1.12-.48*core;c.b*=1.24-.54*core;
    }
    if(cohorts){
      const warm=Math.max(0,Math.min(1,(noise(x/24-5,d/46+31)-.61)*4.6));
      c.r*=.84+2.18*warm;c.g*=.81+.32*sun;c.b*=.94-.54*warm;
    }
  };
  const group=woodland(T,points,{sideLimit:154,palette,breadth:belt?1.53:patches?1.39:cohorts?1.16:1});
  return {...group,count:points.length,moved,grade:(x,z)=>grades.get(key(x,z))};
}

// A sheltered slope leads into a lower planted quay. The opposite headland
// leaves a largely bare face. Use signed metres from the flight channel.
export function coastalCover(x,y,d,up,patch){
  if(![x,y,d,up,patch].every(Number.isFinite)||Math.abs(x)<54||Math.abs(x)>330||
     y<2.3||y>104||up<.595||d< -54||d>254)return 0;
  const wind=x<0?.76:.19;
  const shore=Math.min(1,(y-2)/9,(108-y)/17);
  return shore*Math.min(1,Math.max(0,wind+.63*patch+.24*up-.32));
}
export function shoreSeason(x,y,d,n){
  const grove=n((x-.48*d)/51,d/65+3);
  const lee=n(x/26+2,(d+.3*x)/34);
  const drought=Math.min(1,Math.max(0,.55+.39*Math.sin(.019*d-.037*x)+.003*y-.44*lee));
  const group=Math.min(1,Math.max(0,1.11*grove+.68*lee-.39*drought-.25));
  return {group,drought};
}
// Salt exposure splits taller pockets from low scrub. Keep the original
// tested terrain samples so a new crown never shifts a trunk into the inlet.
export function shorePockets(x,y,d,n){
  const raw=shoreSeason(x,y,d,n);
  const salt=Math.max(0,Math.min(1,(17-y)/15+.38*n(x/22,d/31)));
  const patch=n((x-d*.69)/14,d/19);
  const depth=Math.max(0,Math.min(1,.81*raw.group+patch*.88-.44*salt-.27));
  return {depth,salt};
}
// Windward scrub and leeward crowns share an exposure field with the
// autumn tint. The height opens gaps along the cliff and falls near the quay.
export function inletShelter(x,h,d,n){
  const band=n((x-.27*d)/24+5,d/52);
  const coast=Math.max(0,Math.min(1,(Math.abs(x)-60)/63+(h-13)/84));
  const lee=Math.max(0,Math.min(1,.62*coast+band*.76-.22));
  const wind=Math.max(0,Math.min(1,(16-h)/14+.62*(1-lee)));
  const rust=Math.max(0,Math.min(1,(n((x+.31*d)/19,d/35+6)+.33*band-.63)*4));
  return {lee,wind,rust};
}
export function shorelineCanopy(T,banks,seed=711,windEdge=false,patches=false,season=false,pockets=false,strips=false){
  const n=field(seed),points=[],slopes=new Map();
  const key=(x,z)=>Math.round(8*Math.fround(x))+"/"+Math.round(8*Math.fround(z));
  for(const {geometry} of banks){
    const p=geometry.attributes.position,ix=geometry.index.array;
    const vertex=i=>[p.getX(i),p.getY(i),p.getZ(i)];
    for(let i=0;i<ix.length;i+=3){
      const a=vertex(ix[i]),b=vertex(ix[i+1]),c=vertex(ix[i+2]);
      if(a[2]<-282||a[2]>83||a[1]>135||Math.abs(a[0])>389)continue;
      const normal=new T.Vector3(...b).sub(new T.Vector3(...a))
        .cross(new T.Vector3(...c).sub(new T.Vector3(...a)));
      const area=normal.length()*.5,up=Math.abs(normal.normalize().y);
      const patch=n(a[0]/42,a[2]/56);
      const count=Math.min(9,Math.floor(n(61,i)+area/(a[0]<0?12:29)));
      for(let j=0;j<count;j++){
        const [x,h,z]=scatterSite(a,b,c,n(i,j+66),n(i+52,j+111));
        let density=coastalCover(x,h,-z,up,patch);
        const pocket=n(x/22+16,z/28);
        if(windEdge){
          if(z< -229&&Math.abs(x)<117)continue;
          density*=.39+.96*pocket;
          if(patches)density*=.23+1.12*forestPatch(x,h,-z,n);

        }
        const growth=season?shoreSeason(x,h,-z,n):null;
        if(season)density*=up<.625?0:.14+1.73*growth.group;
        if(n(i+121,j+8)>=density)continue;
        const age=n(x*.17,z*.21),quay=Math.min(1,Math.max(0,(250+z)/91));
        const size=(6+19*age+6*patch)*(.54+.46*quay)*(windEdge?.61+.59*pocket:1);
        let height=season?size*(.62+.48*growth.group-.12*growth.drought):size;
        if(pockets&&season){
          const {depth,salt}=shorePockets(x,h,-z,n);
          height*=.58+.69*depth+.13*n(i+521,j)-.12*salt;
        }
        if(strips){
          const {lee,wind}=inletShelter(x,h,-z,n);
          if(wind>.75&&n(i+63,j+33)>.59)continue;
          height*=Math.max(.26,Math.min(1.19,.66+.69*lee-.36*wind+.08*age));
        }
        points.push([x,h,-z,height,up]);slopes.set(key(x,z),up);
      }
    }
  }
  function palette(tint,x,h,d){
    const patch=n(x/37,d/63);
    if(season){
      const {group,drought}=shoreSeason(x,h,d,n);
      const warm=Math.min(1,Math.max(0,3.8*(drought+.44*patch-.62)));
      if(pockets){
        const {depth,salt}=shorePockets(x,h,d,n);
        tint.multiplyScalar(.88+.38*salt-.28*depth);
        tint.g*=1.14-.19*salt;
      }
      tint.r*=(.64+3.6*warm)*(1-.47*group);
      tint.g*=(1.14-.41*warm)*(1-.53*group);
      tint.b*=(.91-.59*warm)*(1-.34*group);
      if(strips){
        const {lee,wind,rust}=inletShelter(x,h,d,n);
        tint.r*=1.06+.68*rust+.14*wind;
        tint.g*=1.03+.62*rust-.09*lee;
        tint.b*=.97-.17*rust-.09*wind;
      }
      return;
    }
    if(patch>.69){tint.r*=2.8;tint.g*=.7;tint.b*=.55}
    else if(patch>.41){tint.r*=1.34;tint.g*=1.22;tint.b*=.64}
    else{tint.r*=.61;tint.g*=1.05;tint.b*=.84}
  }
  const layer=woodland(T,points,{palette,breadth:strips?2.12:patches?1.86:1.65,sideLimit:123});
  return {...layer,count:points.length,grade:(x,z)=>slopes.get(key(x,z))};
}
