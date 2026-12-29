// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// A tight local box isolates a single rigid subject from the static depth field.
// Exclude scenery from that volume, or supply a separate ID pass in crowded scenes.
export function bounds(half){
  if(!Array.isArray(half)||half.length!==3||!half.every(x=>Number.isFinite(x)&&x>0))throw RangeError("Rigid bounds");
  return half.slice();
}
export function subjectMotion(T,half){
  const uniforms={moving:{value:false},boxRadius:{value:new T.Vector3(...bounds(half))},
    localSpace:{value:new T.Matrix4()},oldClip:{value:new T.Matrix4()}};
  return {uniforms,update(current,prior,camera,enabled){
    uniforms.moving.value=enabled;
    if(!enabled)return;
    for(const o of [current,prior,camera])o.updateWorldMatrix(true,false);
    uniforms.localSpace.value.copy(current.matrixWorld).invert();
    uniforms.oldClip.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      .multiply(prior.matrixWorld);
  },shader:`
    uniform bool moving;
    uniform mat4 localSpace,oldClip;
    uniform vec3 boxRadius;
    vec4 rigidPrevious(vec4 clip,vec4 prev){
      if(!moving)return prev;
      vec4 q=localSpace*(clipToWorld*clip);
      return all(lessThan(abs(q.xyz),q.w*boxRadius))?oldClip*q:prev;
    }
  `};
}
