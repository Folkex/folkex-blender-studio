// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Summarise a trusted, running Three.js scene. Do not serialize scene data or inspect URLs.
export function inspectScene(scene,{renderer,p95Ms,budgetMs=1000/60}={}){
  if(!scene?.isScene||typeof scene.traverseVisible!=="function"||
      !(Number.isFinite(budgetMs)&&budgetMs>0)||
      (p95Ms!==undefined&&!(Number.isFinite(p95Ms)&&p95Ms>0)))throw new TypeError("Supply a scene and positive timings");
  const stats={meshes:0,instances:0,lights:0,shadowLights:0,casters:0,particles:0,lod:0,
    materials:0,physical:0,unlit:0,transparent:0,maps:0,missingUV:0,repeated:0,
    environment:!!scene.environment,fog:!!scene.fog};
  const seen=new Set(),maps=new Set(),repeats=new Map();
  scene.traverseVisible(o=>{
    if(o.isLight){stats.lights++;if(o.castShadow&&o.shadow)stats.shadowLights++}
    if(o.isLOD)stats.lod++;
    if(o.isPoints)stats.particles++;
    if(!o.isMesh)return;
    const materials=(Array.isArray(o.material)?o.material:[o.material]).filter(m=>m?.visible);
    if(!materials.length)return;
    stats.meshes++;
    if(o.castShadow)stats.casters++;
    if(o.isInstancedMesh)stats.instances+=o.count;
    else if(!o.isSkinnedMesh&&!o.morphTargetInfluences&&materials.length===1){
      const key=o.geometry.id+"/"+materials[0].id;
      repeats.set(key,(repeats.get(key)||0)+1);
    }
    let missing=false;
    for(const m of materials){
      for(const slot of ["map","normalMap","roughnessMap","metalnessMap","alphaMap","aoMap","emissiveMap","lightMap"]){
        const tex=m[slot];if(!tex?.isTexture)continue;
        maps.add(tex);
        if(!o.geometry.attributes[tex.channel?"uv"+tex.channel:"uv"])missing=true;
      }
      if(seen.has(m))continue;
      seen.add(m);
      if(m.isMeshStandardMaterial)stats.physical++;
      if(m.isMeshBasicMaterial)stats.unlit++;
      if(m.transparent)stats.transparent++;
    }
    if(missing)stats.missingUV++;
  });
  stats.repeated=[...repeats.values()].reduce((n,v)=>n+(v>=4?v:0),0);
  stats.materials=seen.size;stats.maps=maps.size;
  const frame=renderer?.info?.render;
  if(frame)for(const k of ["calls","triangles","points"])if(Number.isFinite(frame[k]))stats[k]=frame[k];
  const actions=[];
  const offer=(id,why,check)=>actions.push({id,why,check});
  if(stats.missingUV)offer("mapping","A mapped mesh lacks its selected UV channel.","Verify the original geometry and texture bindings before editing.");
  if(p95Ms===undefined)offer("measure","Frame timing is unknown.","Use replay.mjs on the same route before selecting effects.");
  else if(p95Ms>budgetMs)offer("budget","The measured p95 exceeds the target.","Isolate one expensive layer at a time and verify budget.mjs with the HUD on.");
  if(stats.repeated)offer("instances","Four or more meshes share geometry and a material.","Check static transforms, picking and transparency before batching.");
  if(stats.triangles>1000000&&!stats.lod)offer("distance","Over one million submitted triangles and no visible Three.js LOD node.","Check for custom culling first. Test distance tiers on static scenery.");
  if(stats.physical&&!stats.environment)offer("light","Physical materials have no global environment.","Check existing local reflections and lighting before a calibrated environment test.");
  if(stats.unlit)offer("surfaces","Some materials bypass lighting.","Confirm which are intentionally flat or UI. Trial physical.mjs on one eligible surface.");
  if(stats.lights&&stats.casters&&!stats.shadowLights)offer("contact","Casters exist without a visible shadow light.","Verify baked contact before a local shadow trial.");
  if(stats.transparent)offer("alpha","Transparent materials are visible.","Inspect occlusion, ordering and overdraw during a turn.");
  offer("verify","Visual changes must preserve the original game.","Check the same pose, camera, controls, collision, silhouette and HUD. Restore every switch.");
  return {source:"Visible scene graph",stats,budgetMs,p95Ms,actions};
}
