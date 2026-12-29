// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
export function validateParts(parts){
  if(!Array.isArray(parts)||!parts.length)throw TypeError("Empty kit");
  for(const [name,tint,metal,rough,v,i] of parts){
    if(typeof name!=="string"||!Number.isInteger(tint)||![metal,rough].every(x=>x>=0&&x<=1)||
        !v.length||v.length%3||!v.every(Number.isFinite)||!i.length||i.length%3||
        !i.every(x=>Number.isInteger(x)&&x>=0&&x<v.length/3))throw RangeError("Invalid mesh "+name);
  }
  return parts;
}
// The simulation retains ownership of the parent pivot and collision mesh.
export function trim(T,parent,parts){
  const root=new T.Group();root.name="Coachwork";
  for(const [name,color,metalness,roughness,v,i] of validateParts(parts)){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(v,3));
    g.setIndex(i);g.computeVertexNormals();
    const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide,flatShading:true}));
    mesh.name=mesh.material.name="Trim "+name;
    root.add(mesh);
  }
  parent.add(root);
  return {root,dispose(){root.removeFromParent();for(const m of root.children){m.geometry.dispose();m.material.dispose()}}};
}

// Opt in only rigid, unanimated, single-material children sharing a local pivot.
// Preserve the individual meshes for immediate bypass. Materials stay host-owned.
export function rigidBatches(T,root,accept){
  const groups=new Map(),batches=[];
  for(const part of root.children){
    const m=part.material;
    if(!part.isMesh||part.isInstancedMesh||part.isSkinnedMesh||!part.visible||
       !m?.isMeshStandardMaterial||m.transparent||!accept(part))continue;
    if(!groups.has(m))groups.set(m,[]);
    groups.get(m).push(part);
  }
  for(const [material,parts] of groups){
    if(parts.length<2)continue;
    const positions=[],normals=[],uv=[],indices=[];
    for(const part of parts){
      part.updateMatrix();
      const g=part.geometry.clone().applyMatrix4(part.matrix),v=g.attributes;
      if(!v.position||!v.normal||!v.uv)throw Error("Expected a rigid UV mesh");
      const offset=positions.length/3;
      for(let i=0;i<v.position.count;i++){
        positions.push(v.position.getX(i),v.position.getY(i),v.position.getZ(i));
        normals.push(v.normal.getX(i),v.normal.getY(i),v.normal.getZ(i));
        uv.push(v.uv.getX(i),v.uv.getY(i));
      }
      for(let i=0;i<(g.index?.count??v.position.count);i++)indices.push(offset+(g.index?g.index.getX(i):i));
      g.dispose();
    }
    const g=new T.BufferGeometry();
    for(const [key,data,n] of [["position",positions,3],["normal",normals,3],["uv",uv,2]]){
      g.setAttribute(key,new T.Float32BufferAttribute(data,n));
    }
    g.setIndex(indices);
    const mesh=new T.Mesh(g,material);mesh.visible=false;mesh.name="Rigid "+material.name;
    mesh.castShadow=parts[0].castShadow;mesh.receiveShadow=parts[0].receiveShadow;
    root.add(mesh);batches.push({mesh,parts});
  }
  function update(on){
    for(const {mesh,parts} of batches){
      mesh.visible=!!on;for(const p of parts)p.visible=!on;
    }
  }
  return {update,dispose(){update(false);for(const {mesh} of batches){mesh.removeFromParent();mesh.geometry.dispose()}}};
}
