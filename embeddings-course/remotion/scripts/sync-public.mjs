// Copy each episode's script, timing, data and audio into public/ so the
// compositions can load them with staticFile(). Run before studio or render.
// SERIES=emb (default) syncs episodes/ -> public/epNN; SERIES=lm|rag syncs
// series/<code>/episodes/ -> public/<code>/epNN. Only the active series is kept in
// public/ (renders copy public/ into the bundle, so it stays small).
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..");
const series = (process.env.SERIES || "emb").toLowerCase();
const all = ["emb", "lm", "rag"];
const base = series === "emb" ? root : path.join(root, "series", series);
const episodes = path.join(base, "episodes");
const pubRoot = path.resolve(import.meta.dirname, "..", "public");
const pub = series === "emb" ? pubRoot : path.join(pubRoot, series);
const files = ["script.json", "timing.json", "chapters.json", "narration_mix_norm.wav", "narration.wav"];

// drop the other series from public/
for (const s of all.filter((x) => x !== series)) {
  if (s === "emb") for (const d of fs.readdirSync(pubRoot).filter((d) => /^ep\d\d$/.test(d))) fs.rmSync(path.join(pubRoot, d), { recursive: true, force: true });
  else fs.rmSync(path.join(pubRoot, s), { recursive: true, force: true });
}

const index = [];
for (const ep of fs.readdirSync(episodes).filter((d) => /^ep\d\d$/.test(d)).sort()) {
  const src = path.join(episodes, ep);
  const dst = path.join(pub, ep);
  fs.mkdirSync(path.join(dst, "data"), { recursive: true });
  const present = {};
  for (const f of files) {
    const p = path.join(src, f);
    present[f] = fs.existsSync(p);
    if (present[f]) fs.copyFileSync(p, path.join(dst, f));
  }
  const data = path.join(src, "data");
  const dataFiles = fs.existsSync(data) ? fs.readdirSync(data).filter((f) => f.endsWith(".json")) : [];
  for (const f of dataFiles) fs.copyFileSync(path.join(data, f), path.join(dst, "data", f));
  index.push({ id: ep, ...present, data: dataFiles });
}
const music = path.join(root, "assets", "music", "bed.wav");
if (fs.existsSync(music)) {
  fs.mkdirSync(path.join(pubRoot, "music"), { recursive: true });
  fs.copyFileSync(music, path.join(pubRoot, "music", "bed.wav"));
}
fs.writeFileSync(path.join(pub, "index.json"), JSON.stringify({ episodes: index, music: fs.existsSync(music) }, null, 1));
const cfg = path.join(base, "config", "series.json");
const dstCfg = path.resolve(import.meta.dirname, "..", "src", series === "emb" ? "series.json" : `series-${series}.json`);
fs.copyFileSync(cfg, dstCfg);
console.log(`synced ${index.length} ${series} episode(s) to public/`);
