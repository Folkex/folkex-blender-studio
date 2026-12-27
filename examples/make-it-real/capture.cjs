// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Build a self-contained, local demo. Optionally verify and capture its WebGL frames.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const {pathToFileURL} = require("node:url");
const out = path.resolve(process.argv[2]);
const bytes = require("esbuild").buildSync({entryPoints:[path.join(__dirname,"lake.mjs")],
  bundle:true,write:false,legalComments:"inline"}).outputFiles[0].text;
fs.mkdirSync(path.dirname(out), {recursive:true});
fs.mkdirSync(out, {recursive:false});
const html=path.join(out,"index.html");
fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><title>Folkex · Lake house</title>'+
  '<style>body{margin:0;background:#151a1f;color:white;font:16px system-ui}canvas{max-width:100%;height:auto!important;display:block}select,button{font:inherit;margin:12px;padding:6px 10px}</style>'+
  '<body><select aria-label="Version"><option>before</option><option>low</option><option>medium</option><option selected>high</option><option>ultra</option></select>'+
  '<button>Replay for 20 s</button> <output>Time between frames · ms</output><script>'+bytes.replace(/<\/script/gi,"<\\/script")+'</script>');
async function capture() {
  const browser=await require("playwright").chromium.launch({channel:process.env.CHROME_CHANNEL || "chrome"});
  try {
    const page=await browser.newPage({offline:true});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    page.on("console",m=>{ if(m.type()==="error") errors.push(m.text()); });
    await page.goto(pathToFileURL(html).href);
    const frames={};
    for (const quality of ["before","low","medium","high","ultra","before"]) {
      const {data,changes}=await page.evaluate(q=>{
        const changes=window.shot(q);
        return {data:document.querySelector("canvas").toDataURL(),changes};
      },quality);
      console.log(quality, changes);
      assert.deepEqual(errors,[]);
      if(frames[quality]) assert.ok(data===frames.before, "Restored image changed");
      else {
        frames[quality]=data;
        fs.writeFileSync(path.join(out,quality+".png"),Buffer.from(data.split(",")[1],"base64"));
      }
    }
    assert.equal(new Set(Object.values(frames)).size,5);
  } finally { await browser.close(); }
}
if(process.argv.includes("--capture")) capture().catch(e=>{ console.error(e); process.exitCode=1; });
