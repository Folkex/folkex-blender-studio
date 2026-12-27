// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Metres in Three.js world coordinates. Preserve the original horizontal path and clock.
export function skimPosition(T,t){
  return new T.Vector3(72*Math.sin(t*.425),5.4+.72*Math.sin(t*.49),-80-t*102);
}
export function skimCamera(T,camera,here,head,bank,t){
  camera.position.copy(here).addScaledVector(head,-37.5);
  camera.position.y+=3.35+.74*Math.sin(t*1.2);
  camera.position.x+=5.7*Math.cos(t*.46-.66);
  camera.lookAt(here.clone().addScaledVector(head,6.5).add(new T.Vector3(0,-1.8+.48*Math.sin(t*1.2),0)));
  camera.rotateZ(bank*.18);
}
