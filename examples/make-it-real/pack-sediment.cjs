// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Source measurements in metres. The CC0 manifests use millimetres.
// Validate all ten JPEGs before writing either set to the example.
const sharp=require("sharp"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const inputs={
  "rocky_terrain_02": {
    "name": "Rocky Terrain 02",
    "author": "Amal Kumar",
    "width": 90.0,
    "checks": {
      "Diffuse": "cf604d3868398a6a996cb5ba330dd3ab",
      "nor_gl": "c1636176f0fa8eb9b924ebdecd47ddfd",
      "AO": "d32e55d52f460c65861fe9451835bdd2",
      "Rough": "f940e341352cca8bdd2dc4d0c30f3da1",
      "Displacement": "d3211b5ef47eebeaea56f855cc33aafe"
    }
  },
  "sandy_gravel_02": {
    "name": "Sandy Gravel 02",
    "author": "Dario Barresi",
    "width": 2.53,
    "checks": {
      "Diffuse": "e8f0496f1e0e923514470171de033bf9",
      "nor_gl": "a0174cc069d02b825b546d8547b4a49a",
      "AO": "8dfd1604f63e372a3edda487a4c1eae8",
      "Rough": "bbd5bd1358d0a3f7dbdee52707c126c1",
      "Displacement": "fd62d54065e010038a9c47864c314cca"
    }
  }
};
async function pack(dir){
  const result=[];
  for(const [id,{name,author,width,checks}] of Object.entries(inputs)){
    const decoded={};
    for(const [kind,hash] of Object.entries(checks)){
      const bytes=fs.readFileSync(path.join(dir,id+"-"+kind+".jpg"));
      if(crypto.createHash("md5").update(bytes).digest("hex")!==hash)throw Error(id+" "+kind+" checksum");
      const image=sharp(bytes),meta=await image.metadata();
      if(meta.width!==1024||meta.height!==1024)throw Error(id+" "+kind+" resolution");
      decoded[kind]=image;
    }
    const channels=await Promise.all(["AO","Rough","Displacement"].map(k=>
      decoded[k].resize(512).extractChannel(0).raw().toBuffer()));
    const bytes=Buffer.alloc(512*512*3);
    for(let i=0;i<bytes.length;i++)bytes[i]=channels[i%3][Math.floor(i/3)];
    const maps={};
    for(const [key,src] of [["colour",decoded.Diffuse],["relief",decoded.nor_gl],
      ["surface",sharp(bytes,{raw:{width:512,height:512,channels:3}})]]){
      const compact=await src.webp({quality:key==="surface"?96:89,smartSubsample:true}).toBuffer();
      maps[key]="data:image/webp;base64,"+compact.toString("base64");
    }
    result.push({name,author,width,source:"https://polyhaven.com/a/"+id,maps});
  }
  fs.writeFileSync(path.join(__dirname,"sediment.mjs"),"// SPDX-License-Identifier: CC0-1.0\nexport const scans="+JSON.stringify(result,null,2)+";\n");
}
pack(process.argv[2]).catch(err=>{console.error(err);process.exitCode=1});
