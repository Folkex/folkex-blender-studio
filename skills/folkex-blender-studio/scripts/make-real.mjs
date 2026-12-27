// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Pass the application's Three.js instance. No clock, camera, controls or render loop.
const levels = {low: 0, medium: 512, high: 1024, ultra: 2048};
const surfaces = {
  aluminum: [1, .25], metal: [.9, .31], steel: [.92, .25], brass: [1, .19],
  wood: [0, .54], glass: [0, .08], enamel: [.12, .24], stone: [0, .83],
  concrete: [0, .78], ice: [0, .13], snow: [0, .87], rubber: [0, .66]
};

export function frameStats(intervals) {
  const a = intervals.filter(n => Number.isFinite(n) && n > 0).sort((x,y) => x-y);
  if (!a.length) throw new Error("No measured frame intervals");
  return {frames: a.length, medianMs: (a[(a.length-1)>>1]+a[a.length>>1])/2,
          p95Ms: a[Math.ceil(a.length*.95)-1]};
}

export function makeReal(T, {scene, renderer, quality="high", lighting="auto",
    center=[0,0,0], radius=10, direction=[.8,1,.6], haze=null, layers={},
    effects={}}) {
  if (!scene?.isScene || !renderer?.isWebGLRenderer || !Object.hasOwn(levels,quality)
      || !["auto","keep","add"].includes(lighting) || !Number.isFinite(radius) || radius<=0
      || ![center,direction].every(v => Array.isArray(v) && v.length===3 && v.every(Number.isFinite))
      || !Math.hypot(...direction) || (haze && !(Number.isFinite(haze.density) && haze.density>0))) {
    throw new Error("Review the scene, light bounds, haze and quality");
  }
  for (const {before,after,min="high"} of Object.values(layers)) {
    if (!after?.isObject3D || (before && !before.isObject3D) || !Object.hasOwn(levels,min))
      throw new Error("Each layer needs an Object3D and a known minimum quality");
  }
  const undo=[], changes=[], clones=new Map();
  const set=(o,k,value)=>{
    const was=o[k];
    if (was===value) return;
    o[k]=value;
    undo.push(()=>{ if(o[k]===value) o[k]=was; });
  };
  function restore() {
    while(undo.length) undo.pop()();
    clones.forEach(m=>m.dispose());
    clones.clear();
  }
  function material(m) {
    if (!m?.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.transparent || m.alphaTest ||
        m.metalnessMap || m.roughnessMap || m.metalness!==0 || m.roughness!==1 ||
        Object.hasOwn(m,"onBeforeCompile") || m.userData?.folkexSkip) return m;
    const words=m.name.toLowerCase().split(/[^a-z]+/);
    if (words.some(w=>["logo","decal","hud","ui","text","skin","hair","eyes"].includes(w))) return m;
    const key=m.userData?.folkexSurface ?? words.find(w=>Object.hasOwn(surfaces,w));
    if (!Object.hasOwn(surfaces,key)) return m;
    if (!clones.has(m)) {
      const copy=m.clone();
      [copy.metalness,copy.roughness]=surfaces[key];
      clones.set(m,copy);
      changes.push("surface "+m.name);
    }
    return clones.get(m);
  }
  try {
    const on=effect=>effects[effect]!==false;
    const size=levels[quality];
    let lit=!!scene.environment;
    scene.traverse(o=>{ if(o.isLight) lit=true; });
    const sunEnabled=on("lighting") && (lighting==="add" || (lighting==="auto" && !lit));
    const shadows=!!size && sunEnabled && on("shadows");
    for(const [name,{before,after,min="high"}] of Object.entries(layers)) {
      const show=on(name) && size>=levels[min];
      if(before) set(before,"visible",!show);
      set(after,"visible",show);
      if(show) changes.push(name);
    }
    function visit(o) {
      if(o.userData?.folkexSkip || !o.visible) return;
      if(o.isMesh && !o.isSkinnedMesh && !o.animations?.length) {
        const list=Array.isArray(o.material) ? o.material : [o.material];
        if(on("surfaces")) {
          const next=list.map(material);
          if(next.some((v,i)=>v!==list[i])) set(o,"material",Array.isArray(o.material)?next:next[0]);
        }
        if(shadows && list.every(m=>m?.isMeshStandardMaterial && !m.transparent && !m.alphaTest)) {
          set(o,"castShadow",true);
          set(o,"receiveShadow",true);
        }
      }
      o.children.forEach(visit);
    }
    visit(scene);
    if(sunEnabled) {
      const sky=new T.HemisphereLight(0xe2f0ff,0xb59a87,1.28);
      const sun=new T.DirectionalLight(0xffdfad,3.35);
      sun.target.position.fromArray(center);
      sun.position.fromArray(direction).normalize().multiplyScalar(radius*2).add(sun.target.position);
      if(shadows) {
        set(renderer.shadowMap,"enabled",true);
        sun.castShadow=true;
        sun.shadow.mapSize.set(size,size);
        Object.assign(sun.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,
          near:radius*.01,far:radius*4});
        sun.shadow.camera.updateProjectionMatrix();
        sun.shadow.normalBias=radius/size*.7;
        changes.push("shadow "+size);
      }
      scene.add(sun,sky,sun.target);
      undo.push(()=>{scene.remove(sun,sky,sun.target); sun.dispose(); sky.dispose();});
      changes.push("sun and sky");
    }
    if(haze && on("haze") && !scene.fog && size) {
      set(scene,"fog",new T.FogExp2(haze.color,haze.density));
      changes.push("haze");
    }
    if(on("tone") && renderer.toneMapping===T.NoToneMapping) {
      set(renderer,"toneMapping",T.ACESFilmicToneMapping);
      changes.push("filmic tone");
    }
    return {restore, changes};
  } catch (error) {
    restore();
    throw error;
  }
}
