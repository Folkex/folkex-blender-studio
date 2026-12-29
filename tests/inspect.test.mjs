// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {mkdirSync,mkdtempSync,rmSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {inspectScene} from "../skills/folkex-blender-studio/scripts/inspect.mjs";
import {inspectProject} from "../skills/folkex-blender-studio/scripts/project.mjs";
test("inspect shared materials and missing UVs without edits or identity disclosure",()=>{
  const scene=new T.Scene(),g=new T.BoxGeometry(),map=new T.Texture();
  map.name="Private texture";g.deleteAttribute("uv");
  const m=new T.MeshStandardMaterial({map});
  for(let i=0;i<6;i++){const box=new T.Mesh(g,m);box.visible=i!==0;scene.add(box)}
  const snapshot=JSON.stringify(scene.toJSON());
  const report=inspectScene(scene,{renderer:{info:{render:{calls:5,triangles:1400000}}},p95Ms:30});
  assert.equal(report.stats.meshes,5);assert.equal(report.stats.maps,1);assert.equal(report.stats.materials,1);
  assert.equal(report.stats.repeated,5);assert.equal(report.stats.missingUV,5);
  assert.deepEqual(report.actions.map(x=>x.id),["mapping","budget","instances","distance","light","verify"]);
  assert.doesNotMatch(JSON.stringify(report),/Private/);assert.equal(snapshot,JSON.stringify(scene.toJSON()));
  assert.throws(()=>inspectScene(scene,{budgetMs:0}));assert.throws(()=>inspectScene({}));
});
test("no guessed timing, hidden geometry or duplicate instances",()=>{
  const scene=new T.Scene(),h=new T.Group();h.visible=false;
  h.add(new T.Mesh());scene.add(h,new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),40));
  const report=inspectScene(scene);assert.equal(report.stats.meshes,1);assert.equal(report.stats.instances,40);
  assert.equal(report.stats.repeated,0);assert.equal(report.actions[0].id,"measure");
  assert.equal(report.p95Ms,undefined);
});
test("source inspection never imports code or emits paths and marks a size limit",()=>{
  const root=mkdtempSync(join(tmpdir(),"folkex-test-"));
  try{
    mkdirSync(join(root,"node_modules"));
    writeFileSync(join(root,"node_modules","other.js"),"new InstancedMesh()");
    writeFileSync(join(root,".hidden.js"),"TextureLoader");
    writeFileSync(join(root,"oversize.ts")," ".repeat(1024*1024+1));
    writeFileSync(join(root,"private.tsx"),'import * as T from "three"; throw Error("private"); useFrame()');
    const report=inspectProject(root);assert.equal(report.files,1);assert.equal(report.partial,true);
    assert.deepEqual(report.hints.map(x=>x.id),["three","controls"]);
    assert.doesNotMatch(JSON.stringify(report),/private|node_modules|folkex-test-/);
  }finally{rmSync(root,{recursive:true,force:true})}
});
