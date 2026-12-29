// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Pack the five original Rock Face 03 1K JPEG maps to three browser textures.
// Download the official assets separately. Check their published digests before decoding.
const fs=require("node:fs"),path=require("node:path"),sharp=require("sharp"),crypto=require("node:crypto");
const digests={
  Diffuse:"e4c34abb1aad5befe12754fad507147a",nor_gl:"cbd30858439ece391480c5e67e09de89",
  AO:"07e0ca4b418800f288cc1d0740c3b254",Rough:"bbb2c7dafde3f81808fa7404d4527a56",
  Displacement:"9d51d6b2496de79f97b80d43ff1dd7fb"
};
async function pack(dir){
  const plates={};
  for(const [key,digest] of Object.entries(digests)){
    const file=fs.readFileSync(path.join(dir,"stone66-"+key+".jpg"));
    if(crypto.createHash("md5").update(file).digest("hex")!==digest)throw Error("Check "+key);
    const source=sharp(file),meta=await source.metadata();
    if(meta.width!==1024||meta.height!==1024)throw Error("Expected 1K");
    plates[key]=source;
  }
  const masks=await Promise.all(["AO","Rough","Displacement"].map(k=>plates[k].resize(512).extractChannel(0).raw().toBuffer()));
  const bytes=Buffer.alloc(512*512*3);
  for(let i=0;i<bytes.length;i++)bytes[i]=masks[i%3][Math.floor(i/3)];
  const output={};
  for(const [name,image] of [["colour",plates.Diffuse],["relief",plates.nor_gl],["surface",sharp(bytes,{raw:{width:512,height:512,channels:3}})]]){
    output[name]="data:image/webp;base64,"+(await image.webp({quality:name==="surface"?96:90,smartSubsample:true}).toBuffer()).toString("base64");
  }
  const credit="// SPDX-License-Identifier: CC0-1.0\n// Rock Face 03, Dario Barresi and Rico Cilliers, Poly Haven. https://polyhaven.com/a/rock_face_03\n";
  fs.writeFileSync(path.join(__dirname,"rock-face.mjs"),credit+"export const face="+JSON.stringify(output,null,2)+";\n");
}
pack(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
