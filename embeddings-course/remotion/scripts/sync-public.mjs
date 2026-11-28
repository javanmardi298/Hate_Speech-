// Copy each episode's script, timing, data and audio into public/ so the
// compositions can load them with staticFile(). Run before studio or render.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..");
const episodes = path.join(root, "episodes");
const pub = path.resolve(import.meta.dirname, "..", "public");
const files = ["script.json", "timing.json", "chapters.json", "narration_mix_norm.wav", "narration.wav"];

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
  fs.mkdirSync(path.join(pub, "music"), { recursive: true });
  fs.copyFileSync(music, path.join(pub, "music", "bed.wav"));
}
fs.writeFileSync(path.join(pub, "index.json"), JSON.stringify({ episodes: index, music: fs.existsSync(music) }, null, 1));
fs.copyFileSync(path.join(root, "config", "series.json"), path.resolve(import.meta.dirname, "..", "src", "series.json"));
console.log(`synced ${index.length} episode(s) to public/`);
