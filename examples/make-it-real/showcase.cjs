// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Run against the trusted, extracted gallery or the three freshly built demos.
const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const assert = require("node:assert/strict");
const {createHash} = require("node:crypto");
const {spawnSync} = require("node:child_process");
const {chromium} = require("playwright");
const sharp = require("sharp");

const routes = {
  chase: {start: 3, poster: 138},
  coast: {start: 0, poster: 81},
  rally: {start: 6.4, poster: 159}
};
const fps = 30, frames = 8 * fps, width = 540, height = 720;
const hash = file => createHash("sha256").update(fs.readFileSync(file)).digest("hex");

function cropLeft(scene, state) {
  if (scene === "rally") return 370;
  // Track the midpoint of the projected wing tips in plane.mjs. The original
  // camera and both replays stay untouched, including turns near the screen edge.
  const {jet, camera} = state;
  const fov = scene === "coast" ? 49 : 52;
  const focal = 360 / Math.tan(fov * Math.PI / 360);
  const tips = [];
  for (const x of [-6.89, 6.89]) for (const z of [1.65, 3.39]) {
    const delta = [0,1,2].map(i => jet[12+i] - camera[12+i]
      + x * jet[i] + 0.25 * jet[4+i] + z * jet[8+i]);
    const dot = j => delta.reduce((v, d, i) => v + d * camera[j+i], 0);
    assert.ok(dot(8) < 0);
    tips.push(640 - focal * dot(0) / dot(8));
  }
  const lo = Math.min(...tips), hi = Math.max(...tips);
  const left = Math.round((lo + hi - 540) / 2);
  assert.ok(left >= 0 && left + 540 <= 1280 && lo >= left + 14 && hi <= left + 526,
    "Review the aircraft framing for this replay");
  return left;
}

async function prepare(page, html) {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", e => { if (e.type() === "error") errors.push(e.text()); });
  page.on("request", r => { if (!/^(file|data|blob):/.test(r.url())) errors.push("External request"); });
  page.setDefaultNavigationTimeout(150000);
  await page.goto(pathToFileURL(html).href);
  await page.waitForFunction(() => !!window.demo);
  await page.evaluate(async () => {
    const d = window.demo;
    await d.game.ready;
    const tier = document.getElementById("tier");
    tier.value = "ultra";
    const canvas = document.querySelector("#stage canvas");
    if (canvas.width !== 1280 || canvas.height !== 720 || tier.value !== "ultra")
      throw Error("Expected the 1280 x 720 Ultra replay");
    const gl = canvas.getContext("webgl2");
    for (let i = 0; i < 5; i++) d.seek(false, 6);
    window.capturePair = t => [true, false].map(original => {
      d.seek(original, t);
      if (gl.isContextLost()) throw Error("Lost WebGL context");
      return {
        state: d.state(), mode: document.getElementById("mode").textContent,
        png: canvas.toDataURL("image/png").split(",")[1]
      };
    });
  });
  return async t => {
    const pair = await page.evaluate(t => window.capturePair(t), t);
    assert.deepEqual(errors, []);
    assert.match(pair[0].mode, /Original.*ultra/);
    assert.match(pair[1].mode, /Enhanced.*ultra/);
    assert.deepEqual(pair[0].state, pair[1].state, "Replay mismatch at " + t);
    const state = pair[0].state;
    assert.ok(Math.abs(state.t - t) < 1e-6 && state.hud && state.camera.length === 16);
    assert.ok(pair[0].png && pair[1].png && pair[0].png !== pair[1].png);
    return {state, images: pair.map(p => Buffer.from(p.png, "base64"))};
  };
}

function label(name, scale) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + 126*scale + '" height="' + 42*scale
    + '" viewBox="0 0 126 42"><rect x="0.5" y="0.5" width="125" height="41" rx="8" fill="#081421"'
    + ' fill-opacity=".84" stroke="#ffffff" stroke-opacity=".32"/><text x="64" y="28.5" fill="#ffffff"'
    + ' font-family="Arial" font-size="20" font-weight="bold" letter-spacing="2" text-anchor="middle">'
    + name + '</text></svg>';
  return sharp(Buffer.from(svg)).png().toBuffer();
}

const white = (w, h) => ({create: {width: w, height: h, channels: 3, background: "#fff"}});
const crop = (image, left) => sharp(image).extract({left, top: 0, width, height});

async function poster(images, left, file) {
  const layers = [];
  for (const k of [0, 1]) {
    layers.push({input: await crop(images[k], left).png().toBuffer(), left: k*width, top: 0});
    layers.push({input: await label(k ? "AFTER" : "BEFORE", 1), left: k*width + 22, top: 22});
  }
  layers.push({input: white(2, height), left: width-1, top: 0});
  await sharp(white(2*width, height)).composite(layers).png({compressionLevel: 9}).toFile(file);
}

// Reveal the right side of the matched frame without advancing either clock.
async function reveal(images, left, i, labels) {
  const first = 39, last = 75, k = Number(i >= last);
  const layers = [];
  if (i > first && i < last) {
    const p = (i-first) / (last-first);
    const edge = Math.round(width * (1 - p*p*(3-2*p)));
    const right = await sharp(images[1]).extract({left: left+edge, top: 0, width: width-edge, height})
      .resize((width-edge)*2, height*2).png().toBuffer();
    layers.push({input: right, left: edge*2, top: 0});
    layers.push({input: white(4, height*2), left: edge*2-2, top: 0});
  } else {
    layers.push({input: labels[k], left: 414, top: 116});
  }
  return crop(images[k], left).resize(width*2, height*2).composite(layers)
    .removeAlpha().raw().toBuffer();
}

function ffmpeg(args) {
  const result = spawnSync(process.env.FFMPEG || "ffmpeg", ["-v", "error", "-nostdin", "-n", ...args],
    {windowsHide: true, encoding: "utf8"});
  if (result.error) throw result.error;
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

function encode(dir, raw, movie) {
  for (const pass of ["1", "2"]) {
    const out = pass === "1" ? ["-f", "null", "-"] : ["-movflags", "+faststart", movie];
    ffmpeg(["-f", "rawvideo", "-pixel_format", "rgb24", "-video_size", "1080x1440", "-framerate", String(fps),
      "-i", raw, "-an", "-vf", "scale=810:1080:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p",
      "-c:v", "libx264", "-b:v", "7030k", "-preset", "slow", "-g", "90", "-color_primaries", "bt709",
      "-color_trc", "bt709", "-colorspace", "bt709", "-map_metadata", "-1", "-pass", pass,
      "-passlogfile", path.join(dir, "rate"), ...out]);
  }
  const decoded = ffmpeg(["-xerror", "-i", movie, "-map", "0:v:0", "-f", "framemd5", "-"]);
  const rows = decoded.split(/\r?\n/).filter(s => /^0,/.test(s));
  assert.equal(rows.length, frames);
  assert.equal(new Set(rows.map(row => row.split(",").pop().trim())).size, frames);
}

async function render(scene, dir, take) {
  const {start, poster: still} = routes[scene];
  const base = path.join(dir, "mir-" + scene + "-before-after");
  const labels = await Promise.all(["BEFORE","AFTER"].map(name => label(name, 2)));
  // Let a high-volume capture reserve its own temporary volume.
  const scratch = process.env.MIR_CAPTURE_TEMP;
  const raw = scratch ? path.join(scratch, "reveal-" + require("node:crypto").randomUUID() + ".rgb")
                      : path.join(dir, "reveal.rgb");
  const fd = fs.openSync(raw, "wx");
  try {
    for (let i = 0; i < frames; i++) {
      const {state, images} = await take(start + i/fps);
      assert.equal((scene === "rally" ? state.car : state.jet).length, 16);
      if (scene === "chase") assert.equal(state.lead.length, 16);
      const left = cropLeft(scene, state);
      if (i === still) await poster(images, left, base + ".png");
      const rgb = await reveal(images, left, i, labels);
      assert.equal(rgb.length, 1080*1440*3);
      assert.equal(fs.writeSync(fd, rgb), rgb.length);
      if ((i+1) % 60 === 0) console.log(scene, i+1, "matched pairs");
    }
  } finally {
    fs.closeSync(fd);
  }
  encode(dir, raw, base + ".mp4");
  fs.unlinkSync(raw);
  return {scene, start, still: start + still/fps, fps, frames,
    png: hash(base + ".png"), mp4: hash(base + ".mp4")};
}

async function run() {
  const args = process.argv.slice(2);
  const gallery = args.includes("--gallery");
  const [source, output, route, focus] = args.filter(arg => arg !== "--gallery");
  if (!source || !output || (route && !Object.hasOwn(routes, route)))
    throw Error("Usage: node showcase.cjs DEMO_FOLDER NEW_FOLDER [chase|coast|rally] [--gallery] [focusSeconds]");
  if (focus !== undefined) {
    const t = Number(focus);
    if (!route || !Number.isFinite(t) || t < 0 || t >= 20) throw Error("Expected one route and a pose in [0,20)");
    const start = Math.max(0, Math.min(12, t - 4));
    routes[route] = {start, poster: Math.min(frames - 1, Math.round((t - start) * fps))};
  }
  const scenes = route ? [route] : Object.keys(routes);
  const records = [];
  const root = path.resolve(output);
  fs.mkdirSync(path.dirname(root), {recursive: true});
  fs.mkdirSync(root);
  ffmpeg(["-version"]);
  const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL || "chrome"});
  try {
    for (const scene of scenes) {
      const html = path.resolve(source, scene, "index.html");
      const dir = path.join(root, scene);
      fs.mkdirSync(dir);
      const page = await browser.newPage({offline: true, viewport: {width: 1440, height: 960}});
      const take = await prepare(page, html);
      const result = await render(scene, dir, take);
      await page.close();
      const record = {...result, demo: hash(html)};
      fs.writeFileSync(path.join(dir, "comparison.json"), JSON.stringify(record, null, 2) + "\n");
      records.push(record);
      console.log(scene, "decoded", result.frames, "frames");
    }
    if (!route) writeReview(root, records, gallery);
  } finally {
    await browser.close();
  }
}

function writeReview(root, records, gallery) {
  const source = gallery ? "downloads/make-it-real-gallery.zip" : "current build";
  const {version} = require("../../directory/plugin.json");
  assert.deepEqual(records.map(r => r.scene), Object.keys(routes));
  fs.writeFileSync(path.join(root, "showcase.json"), JSON.stringify({version, source, records}, null, 2) + "\n",
    {flag: "wx"});
}

if (require.main === module) run().catch(e => {console.error(e); process.exitCode = 1;});
module.exports = {cropLeft, writeReview};
