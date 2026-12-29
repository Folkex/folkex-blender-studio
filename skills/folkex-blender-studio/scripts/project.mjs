// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Offline source hints only. Never load an application, follow a link or emit source text.
import {lstatSync,readdirSync,readFileSync} from "node:fs";
import {resolve,join} from "node:path";
import {pathToFileURL} from "node:url";
const rules=[
  ["three",/\bTHREE\.|["'](?:three(?:\/[^"']*)?|@react-three\/fiber)["']/,"Identify the actual Three.js revision and inspect a trusted running scene."],
  ["camera",/\b(?:PerspectiveCamera|OrthographicCamera|useThree|OrbitControls|camera\.lookAt)\b/,"Preserve projection, view controls and replay inputs."],
  ["materials",/\b(?:MeshStandardMaterial|MeshPhysicalMaterial|meshStandardMaterial|meshPhysicalMaterial)\b/,"Check material roles, UV channels, light and environment."],
  ["passes",/\b(?:EffectComposer|ShaderPass|WebGLRenderTarget|OutputPass|postprocessing)\b/,"Audit intermediate resolution, output conversion and where the HUD is drawn."],
  ["controls",/\b(?:keydown|pointerdown|touchstart|useFrame|requestAnimationFrame|setAnimationLoop)\b/,"Record inputs and verify the simulation clock independently of rendering."],
  ["scenery",/\b(?:InstancedMesh|LOD|instancedMesh|BatchedMesh)\b/,"Check existing batches before changing distance thresholds."],
  ["assets",/\b(?:GLTFLoader|useGLTF|TextureLoader|RGBELoader|EXRLoader)\b/,"Verify original assets, versions and loader paths locally before a render."],
  ["shader",/\b(?:ShaderMaterial|onBeforeCompile|RawShaderMaterial|shaderMaterial)\b/,"Review shader bindings before replacing any material."]
];
export function inspectProject(directory){
  const root=resolve(directory);
  if(!lstatSync(root).isDirectory())throw new TypeError("Choose a local project directory");
  const counts=new Map(),skip=new Set(["node_modules","build","dist","vendor","coverage","out","target"]);
  let files=0,bytes=0,skipped=0,entries=0,partial=false;
  function walk(dir,depth){
    if(depth>20){partial=true;return}
    for(const entry of readdirSync(dir,{withFileTypes:true})){
      if(++entries>20000||files>=1500){partial=true;return}
      if(entry.name.startsWith(".")||skip.has(entry.name)||entry.isSymbolicLink())continue;
      const file=join(dir,entry.name);
      if(entry.isDirectory()){walk(file,depth+1);continue}
      if(!entry.isFile()||!/[.](?:[cm]?[jt]sx?|html|vue|svelte)$/i.test(entry.name))continue;
      const size=lstatSync(file).size;
      if(size>1024*1024||bytes+size>24*1024*1024){skipped++;partial=true;continue}
      const code=readFileSync(file,"utf8");
      bytes+=size;files++;
      for(const [key,test] of rules)if(test.test(code))counts.set(key,1+(counts.get(key)||0));
    }
  }
  walk(root,0);
  const hints=rules.filter(([key])=>counts.has(key)).map(([id,,check])=>({id,files:counts.get(id),check}));
  return {source:"Static text hints only",files,bytes,partial,skipped,hints,
    next:"Validate these hints on a trusted scene with inspectScene. Capture a matched replay before edits."};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  if(process.argv.length!==3)throw new Error("Usage: node project.mjs <project-directory>");
  try{console.log(JSON.stringify(inspectProject(process.argv[2]),null,2))}
  catch{console.error("Cannot inspect this directory. Check the path and read permissions.");process.exitCode=1}
}
