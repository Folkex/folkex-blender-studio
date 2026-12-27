// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import {baseHeight} from "./inlet.mjs";
import {writeFileSync} from "node:fs";
import {crc32,deflateSync} from "node:zlib";

function chunk(name,bytes){
  const out=Buffer.alloc(12+bytes.length);
  out.writeUInt32BE(bytes.length);
  out.write(name,4,4,"ascii");
  bytes.copy(out,8);
  out.writeUInt32BE(crc32(out.subarray(4,8+bytes.length)),8+bytes.length);
  return out;
}
const n=1024,row=n*2+1,data=Buffer.alloc(row*n);
for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const h=Math.fround(baseHeight(i*5-2560,j*5-3800));
  const x=Math.fround(Math.fround(Math.fround(h+24)*65535)/1536);
  const lo=Math.floor(x);
  data.writeUInt16BE(x-lo===.5?lo+(lo&1):Math.round(x),row*j+2*i+1);
}
const head=Buffer.alloc(13);
head.writeUInt32BE(n);head.writeUInt32BE(n,4);head[8]=16;
writeFileSync(process.argv[2],Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),
  chunk("IHDR",head),chunk("IDAT",deflateSync(data)),chunk("IEND",Buffer.alloc(0))]),{flag:"wx"});
