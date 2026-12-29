// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Bundle one local example without remote resources.
const fs=require("node:fs"),path=require("node:path");
const [name,dir]=process.argv.slice(2);
if(!["rally","coast","chase"].includes(name)||!dir) throw new Error("Choose rally, coast or chase and a fresh output folder");
const js=require("esbuild").buildSync({stdin:{contents:'import {start} from "./play.mjs";import {create} from "./'+name+'.mjs";start(create);',resolveDir:__dirname},
  bundle:true,write:false,legalComments:"inline"}).outputFiles[0].text;
const out=path.resolve(dir);
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.mkdirSync(out);
const html=fs.readFileSync(path.join(__dirname,"play.html"),"utf8");
fs.writeFileSync(path.join(out,"index.html"),html.replace("/* bundle */",()=>js.replace(/<\/script/gi,"<\\/script")));
