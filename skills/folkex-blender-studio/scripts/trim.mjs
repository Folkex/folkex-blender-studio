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
