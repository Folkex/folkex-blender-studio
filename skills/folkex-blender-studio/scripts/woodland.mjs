// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {field} from "./highlands.mjs";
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
export function visibility(gap,range=1){
  return (gap<=-95||gap>=785*range)?-1:+(gap>165*range);
}
export function woodland(T,points,{snow=0}={}){
  const root=new T.Group(),time={value:0},noise=field(390),chunks=new Map();
  const leaf=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.91});
  leaf.onBeforeCompile=s=>{
    s.uniforms.pineClock=time;
    s.vertexShader="uniform float pineClock;\n"+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 base=instanceMatrix[3].xz;
      float gust=sin(dot(base,vec2(.13,.037))+pineClock*1.61);
      transformed.xz+=vec2(.011,.006)*gust*pow(max(position.y,0.),2.);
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
    const k=Math.floor(p[2]/55);
    if(!chunks.has(k))chunks.set(k,[]);
    chunks.get(k).push(p);
  }
  const batches=[];
  for(const [k,trees] of chunks){
    const mesh=new T.InstancedMesh(shapes[0],leaf,trees.length);
    trees.forEach(([x,y,d,h],i)=>{
      const a=noise(x,d),scale=h*(.71+.55*a);
      pose.position.set(x,y,-d);pose.scale.set(scale*(.78+.65*a),scale,scale);pose.rotation.y=17*a;
      pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);
      tint.setRGB(.092+a*.093,.13+.17*a,.15+.088*a);mesh.setColorAt(i,tint);
    });
    mesh.computeBoundingSphere();mesh.boundingSphere.radius+=3;
    root.add(mesh);batches.push({mesh,station:k*55+27.5});
  }
  return {root,update(seconds,d,enabled=true,range=1){
    root.visible=enabled;time.value=seconds;
    for(const {mesh,station} of batches){
      const gap=station-d;
      const level=visibility(gap,range);
      mesh.visible=enabled&&level!==-1;
      if(mesh.visible)mesh.geometry=shapes[level];
      mesh.castShadow=mesh.receiveShadow=gap<110;
    }
  },dispose(){root.removeFromParent();for(const b of batches)b.mesh.dispose();
    leaf.dispose();shapes.forEach(g=>g.dispose())}};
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
