// Episode 25 · Vector Search at Scale: ANN, HNSW and Product Quantization
// s10's 1.00 / 0.81 are the VISUAL line's example values, labeled "example".
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, lerp, progress } from "../templates";
import { Dial } from "../motifs";
import { font, size } from "../style";

const pts = Array.from({ length: 160 }, (_, i) => ({ x: 200 + random(`x${i}`) * 1500, y: 160 + random(`y${i}`) * 660, c: Math.floor(random(`c${i}`) * 6) }));

const S01 = custom((f, at) => {
  const scan = progress(f, at("compare the query with all billion"), 80);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: font.mono, fontSize: 60, color: C.text, opacity: fade(f, 0, 15) }}>1,000,000,000 vectors × 768 numbers</div>
      <div style={{ position: "absolute", left: 200, top: 300, width: 1520, height: 280, display: "grid", gridTemplateColumns: "repeat(80, 1fr)", gap: 3 }}>
        {Array.from({ length: 80 * 10 }).map((_, i) => <div key={i} style={{ background: (i % 80) / 80 < scan ? `${C.secondary}aa` : C.panel, borderRadius: 2 }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.label + 2, color: C.negative, opacity: fade(f, at("close to a trillion"), 15) }}>≈ a trillion multiplications per query</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label + 2, color: C.primary, opacity: fade(f, at("They cheat"), 15) }}>real systems: milliseconds</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const ann = at("approximate nearest neighbors");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {pts.map((p, i) => {
        const inZone = Math.hypot(p.x - 1200, p.y - 480) < 220;
        return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: 12, height: 12, borderRadius: 6, background: f >= ann ? (inZone ? C.primary : `${C.muted}66`) : C.muted, opacity: fade(f, i * 0.2, 10) }} />;
      })}
      <div style={{ position: "absolute", left: 980, top: 260, width: 440, height: 440, borderRadius: 220, border: `3px dashed ${C.primary}`, opacity: fade(f, ann, 15) }} />
      <div style={{ position: "absolute", left: 1188, top: 468, width: 24, height: 24, borderRadius: 12, background: C.secondary }} />
      {f >= at("The quality measure is recall") && <Dial value={0.95} at={at("The quality measure is recall")} cx={400} cy={860} r={110} label="recall@10" />}
      <div style={{ position: "absolute", left: 700, top: 880, fontSize: size.label, color: C.text, opacity: fade(f, at("Every ANN method is a trade-off"), 15) }}>recall · speed · memory</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const cells = progress(f, at("k-means"), 30);
  const centers = [[400, 300], [800, 260], [1250, 320], [1600, 500], [600, 700], [1150, 720]];
  const near = [2, 3, 5];
  const q = at("find the clusters closest to the query");
  const col = [C.primary, C.secondary, C.tertiary, C.primary, C.secondary, C.tertiary];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {pts.map((p, i) => {
        const c = centers.reduce((b, cc, k) => (Math.hypot(p.x - cc[0], p.y - cc[1]) < Math.hypot(p.x - centers[b][0], p.y - centers[b][1]) ? k : b), 0);
        return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: 12, height: 12, borderRadius: 6, background: cells > 0.5 ? col[c] : C.muted, opacity: f >= q ? (near.includes(c) ? 1 : 0.15) : 0.8 }} />;
      })}
      {centers.map(([x, y], k) => <div key={k} style={{ position: "absolute", left: x - 14, top: y - 14, width: 28, height: 28, border: `4px solid ${C.text}`, borderRadius: 6, opacity: cells }} />)}
      <div style={{ position: "absolute", left: 1400, top: 640, width: 26, height: 26, borderRadius: 13, background: C.text, boxShadow: `0 0 18px ${C.text}`, opacity: fade(f, q, 12) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("inverted file index"), 15) }}>IVF: search only the nearest clusters</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const layers = [{ y: 240, n: [[500, 0], [1400, 0]] }, { y: 520, n: [[350, 0], [800, 0], [1250, 0], [1600, 0]] }, { y: 800, n: [[260, 0], [520, 0], [760, 0], [1000, 0], [1220, 0], [1450, 0], [1680, 0]] }];
  const path: [number, number][] = [[500, 240], [1400, 240], [1250, 520], [1600, 520], [1450, 800], [1220, 800]];
  const go = at("A search starts at the top");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {layers.map((L, li) => (
          <g key={li} opacity={fade(f, at(li === 0 ? "builds several layers" : "Each vector is a node") + li * 10, 15)}>
            <line x1={180} x2={1760} y1={L.y} y2={L.y} stroke={C.panelBorder} strokeWidth={2} strokeDasharray="6 10" />
            {L.n.slice(1).map((n, k) => <line key={k} x1={L.n[k][0]} y1={L.y} x2={n[0]} y2={L.y} stroke={C.muted} strokeWidth={3} />)}
            {L.n.map((n, k) => <circle key={k} cx={n[0]} cy={L.y} r={14} fill={C.primary} />)}
          </g>
        ))}
        {path.slice(1).map((p, k) => { const t = progress(f, go + k * 14, 14); return <line key={k} x1={path[k][0]} y1={path[k][1]} x2={lerp(path[k][0], p[0], t)} y2={lerp(path[k][1], p[1], t)} stroke={C.secondary} strokeWidth={6} />; })}
      </svg>
      {[["highways", 240], ["", 520], ["local streets", 800]].map(([l, y]) => <div key={y as number} style={{ position: "absolute", left: 1440, width: 420, textAlign: "right", top: (y as number) - 62, fontSize: size.minText, color: C.muted, opacity: fade(f, at("highways and local streets"), 15) }}>{l}</div>)}
    </div>
  );
});

const S06 = labels([{ text: "links per node", at: "how many links each node keeps" }, { text: "build effort", at: { after: "how many links each node keeps", by: 10 }, color: C.secondary }, { text: "search effort", at: "how widely the search explores", color: C.tertiary }], {
  big: true, top: 300, notes: [{ text: "Higher recall costs memory and time", at: "at the cost of memory and time", color: "primary" }, { text: "Full vectors + graph in memory", at: "keeps the full vectors", color: "negative" }],
});

const S07 = custom((f, at) => {
  const chop = progress(f, at("splits each vector into chunks"), 30);
  const code = progress(f, at("stored as just the ID"), 30);
  const bytes = Math.round(lerp(3072, 96, progress(f, at("thirty-two times smaller") - 30, 40)));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 260, display: "flex", gap: lerp(0, 10, chop) }}>
        {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ width: lerp(66, 56, chop), height: 90, borderRadius: 8, background: code > 0.5 ? C.secondary : `${C.primary}88`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font.mono, fontSize: 24, color: C.background }}>{code > 0.5 ? Math.floor(random(`id${i}`) * 256) : ""}</div>)}
      </div>
      <div style={{ position: "absolute", left: 160, top: 380, fontSize: size.minText, color: C.muted, opacity: fade(f, at("ninety-six chunks"), 15) }}>96 chunks × 8 numbers (24 shown) → one byte each (codebook of 256)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: font.mono, fontSize: 90, color: bytes < 200 ? C.primary : C.text, opacity: fade(f, at("three thousand and seventy-two bytes"), 15) }}>{bytes.toLocaleString("en-US")} bytes</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("thirty-two times smaller"), 15) }}>32× smaller · distances from lookup tables</div>
    </div>
  );
});

const S08 = labels([
  { text: "exact", at: "exact search" }, { text: "IVF", at: "clustering", color: C.secondary }, { text: "HNSW", at: "graphs", color: C.tertiary },
  { text: "PQ", at: "quantization" }, { text: "IVF + PQ", at: "lets you combine them", color: C.secondary }, { text: "GPU", at: "on CPUs or GPUs", color: C.tertiary },
], { layout: "grid", cols: 3, top: 300, title: "FAISS", notes: [{ text: "Vector databases add filters, updates, scale-out", at: "Most vector databases", color: "muted" }] });

const S09 = custom((f, at) => {
  const snap = progress(f, at("normalized to length one"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <circle cx={700} cy={520} r={240} fill="none" stroke={C.muted} strokeWidth={3} strokeDasharray="8 10" />
        {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2 + 0.3, r = lerp(120 + random(`r${i}`) * 260, 240, snap); return <line key={i} x1={700} y1={520} x2={700 + r * Math.cos(a)} y2={520 + r * Math.sin(a)} stroke={C.primary} strokeWidth={4} />; })}
      </svg>
      <div style={{ position: "absolute", left: 1050, top: 470, fontSize: size.label + 6, fontWeight: 600, color: C.text, opacity: fade(f, at("are the same thing"), 15) }}>Normalized → dot product = cosine.</div>
    </div>
  );
});

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {f >= 0 && <Dial value={1} at={0} cx={560} cy={560} r={150} label="recall" />}
    {f >= at("deploying approximate search") - 5 && <Dial value={0.81} at={at("deploying approximate search")} cx={1360} cy={560} r={150} label="recall" />}
    <div style={{ position: "absolute", left: 360, width: 400, textAlign: "center", top: 680, fontSize: size.minText, color: C.text }}>exact search in testing</div>
    <div style={{ position: "absolute", left: 1160, width: 400, textAlign: "center", top: 680, fontSize: size.minText, color: C.text, opacity: fade(f, at("deploying approximate search"), 15) }}>default ANN in production</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label + 6, fontWeight: 600, color: C.secondary, opacity: fade(f, at("Always measure ANN recall"), 15) }}>Test recall on your own data.</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.minText, color: C.muted }}>(example values)</div>
  </div>
));

export const ep25: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Approximate: a little recall lost", "IVF clusters, HNSW graphs", "PQ compresses 32×"],
  citations: { s03: "Aumüller et al., 2020 (ANN-Benchmarks)", s04: "Jégou, Douze & Schmid, 2011", s05: "Malkov & Yashunin, 2020", s06: "Malkov & Yashunin, 2020", s07: "Jégou, Douze & Schmid, 2011", s08: ["Johnson et al., 2019", "Douze et al., 2024 (Faiss)"] },
  thumbnailWords: "A Billion Vectors",
};
