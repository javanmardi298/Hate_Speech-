// Episode 29 · Efficient Embeddings: Matryoshka and Quantization
// Numbers on screen are the narration's own (sizes are arithmetic; 92.5 % / 96 % from Shakir et al., 2024).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, pipeline, progress, statement } from "../templates";
import { Dial } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const steps: [number, string][] = [[0, "≈ 410 GB"], [at("thirteen gigabytes") - 40, "102 GB"], [at("thirteen gigabytes"), "13 GB"], [at("or even three"), "3 GB"]];
  const cur = [...steps].reverse().find(([a]) => f >= a)![1];
  const fill = progress(f, at("about four hundred gigabytes") - 30, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: font.mono, fontSize: 52, color: C.text, opacity: fade(f, 0, 15) }}>100 M docs × 1,024 numbers × 4 bytes</div>
      <div style={{ position: "absolute", left: 560, top: 300, width: 800, height: 80, borderRadius: 40, border: `3px solid ${C.panelBorder}` }}>
        <div style={{ width: `${100 * fill * ({ "≈ 410 GB": 1, "102 GB": 0.25, "13 GB": 0.032, "3 GB": 0.008 } as Record<string, number>)[cur]}%`, minWidth: fill > 0 ? 20 : 0, height: "100%", borderRadius: 40, background: cur === "≈ 410 GB" ? C.negative : C.primary }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontFamily: font.mono, fontSize: 96, color: cur === "≈ 410 GB" ? C.negative : C.primary, opacity: fill }}>{cur}</div>
    </div>
  );
});

const S03 = labels([{ text: "memory", at: "Memory, because" }, { text: "search time", at: "Search time", color: C.secondary }, { text: "encoding time", at: "encoding time, because", color: C.tertiary }], { big: true, top: 340, notes: [{ text: "Let's shrink all three", at: "Let's shrink all three", color: "primary" }] });

const S04 = custom((f, at) => {
  const cut = progress(f, at("Cut the vector in half"), 20);
  const mat = at("Matryoshka Representation Learning");
  const nests = [64, 128, 256, 512, 1024];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 260, width: 1320, height: 70, display: "flex", gap: 2, opacity: fade(f, 0, 15) }}>
        {Array.from({ length: 64 }).map((_, i) => <div key={i} style={{ flex: 1, background: f >= mat ? `hsl(${175 - i * 1.8}, 60%, ${55 - i * 0.4}%)` : `${C.primary}88`, opacity: f < mat && i >= 16 ? 1 - 0.7 * cut : 1 }} />)}
      </div>
      <div style={{ position: "absolute", left: 300 + 1320 / 4, top: 230, width: 6, height: 130, background: C.negative, opacity: fade(f, at("Cut the vector in half"), 10) * (f < mat ? 1 : 0) }} />
      <div style={{ position: "absolute", left: 300, top: 360, fontSize: size.label, color: C.negative, opacity: fade(f, at("damage it badly"), 15) * (f < mat ? 1 : 0) }}>ordinary model: cut = damage</div>
      {nests.map((n, i) => <div key={n} style={{ position: "absolute", left: 300, top: 400 + i * 66, width: 1320 * (n / 1024), height: 50, borderRadius: 10, border: `3px solid ${C.secondary}`, opacity: fade(f, mat + 15 + i * 8, 12), display: "flex", alignItems: "center", paddingLeft: 14, fontFamily: font.mono, fontSize: 30, color: C.text }}>{n}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("packed into the front"), 15) }}>the important information goes to the front</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("fourteen times smaller"), 15) }}>up to 14× smaller · up to 14× faster retrieval</div>
    </div>
  );
});

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 260, width: 640, padding: "28px 30px", borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, 0, 15) }}>{"{ model: \"…-3-large\","}<br />{"  "}<span style={{ color: C.secondary }}>dimensions: 256</span>{" }"}</div>
    {[["3-large · 256 dims", 0.66, C.primary], ["ada-002 · 1,536", 0.61, C.muted]].map(([l, h, c], i) => (
      <React.Fragment key={l as string}>
        <div style={{ position: "absolute", left: 1050 + i * 330, top: 720 - 500 * (h as number) * progress(f, at("still beat the previous generation") + i * 10, 25), width: 200, height: 500 * (h as number) * progress(f, at("still beat the previous generation") + i * 10, 25), background: c as string, borderRadius: "10px 10px 0 0" }} />
        <div style={{ position: "absolute", left: 990 + i * 330, width: 320, textAlign: "center", top: 740, fontSize: size.minText, color: C.text }}>{l}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 1050, top: 820, fontSize: 30, color: C.muted }}>MTEB average (heights schematic)</div>
  </div>
));

const S06 = pipeline([{ text: "1,000,000 · 64 numbers", at: 0 }, { text: "top 1,000 · full vectors", at: 12, color: C.secondary }, { text: "top 10", at: 24, color: C.tertiary }], { notes: [{ text: "Short vectors first, full vectors for the finalists", at: "re-score only the best", color: "primary" }] });

const S07 = custom((f, at) => {
  const s8 = progress(f, at("Scalar quantization"), 25), s1 = progress(f, at("Binary quantization"), 25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 260, padding: "20px 30px", borderRadius: 14, border: `3px solid ${C.primary}`, fontFamily: font.mono, fontSize: 60, color: C.text, opacity: fade(f, 0, 15) }}>0.7183</div>
      <div style={{ position: "absolute", left: 300, top: 380, fontSize: size.minText, color: C.muted }}>32 bits</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: s8 }}>
        <line x1={800} x2={1300} y1={300} y2={300} stroke={C.muted} strokeWidth={3} />
        {Array.from({ length: 33 }).map((_, i) => <line key={i} x1={800 + i * 15.6} x2={800 + i * 15.6} y1={290} y2={310} stroke={C.muted} strokeWidth={2} />)}
        <circle cx={800 + 0.86 * 500} cy={300} r={12} fill={C.secondary} />
      </svg>
      <div style={{ position: "absolute", left: 800, top: 340, fontSize: size.minText, color: C.secondary, opacity: s8 }}>8 bits · 256 levels · 4× smaller</div>
      <div style={{ position: "absolute", left: 1450, top: 255, width: 280, whiteSpace: "nowrap", padding: "16px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.tertiary}`, fontFamily: font.mono, fontSize: 60, color: C.tertiary, opacity: s1 }}>+ → 1</div>
      <div style={{ position: "absolute", left: 1450, top: 390, fontSize: size.minText, color: C.tertiary, opacity: s1 }}>1 bit · 32× smaller</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: font.mono, fontSize: 56, color: C.text, opacity: fade(f, at("Binary quantization"), 15) }}>32 bits → 8 bits → 1 bit</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("counting the bits that differ"), 15) }}>compare = count differing bits (very fast)</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {f >= at("binary vectors alone") - 5 && <Dial value={0.85} at={at("binary vectors alone")} cx={560} cy={540} r={150} label="" />}
    {f >= at("Adding a rescoring step") - 5 && <Dial value={0.92} at={at("Adding a rescoring step")} cx={1360} cy={540} r={150} label="" />}
    <div style={{ position: "absolute", left: 360, width: 400, textAlign: "center", top: 660, fontSize: size.label, color: C.text, opacity: fade(f, at("binary vectors alone"), 15) }}>binary alone ≈ 92.5%</div>
    <div style={{ position: "absolute", left: 1160, width: 400, textAlign: "center", top: 660, fontSize: size.label, color: C.primary, opacity: fade(f, at("Adding a rescoring step"), 15) }}>with rescoring ≈ 96%</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("forty-five times"), 15) }}>of full retrieval performance · up to ~45× faster (dials schematic)</div>
  </div>
));

const S09 = custom((f, at) => {
  const shrink = progress(f, at("small models like EmbeddingGemma"), 30), table = progress(f, at("A lookup table"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: lerp(400, 820, shrink), top: lerp(200, 330, shrink), width: lerp(700, 280, shrink), height: lerp(500, 240, shrink), borderRadius: 20, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text, opacity: 1 - table }}>{shrink > 0.5 ? "small model" : "large model"}</div>
      <div style={{ position: "absolute", left: 760, top: 240, width: 400, opacity: table }}>
        {["the", "cat", "sat", "on", "mat"].map((w, i) => <div key={w} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14 }}><div style={{ width: 90, textAlign: "right", fontSize: size.minText, color: C.text }}>{w}</div><div style={{ flex: 1, height: 40, borderRadius: 8, background: `${C.secondary}88` }} /></div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("distillation"), 15) * (1 - table) }}>distillation</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.heading - 8, fontWeight: 600, color: C.secondary, opacity: fade(f, at("Model2Vec"), 15) }}>The lookup table is back.</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("No attention, no context"), 15) }}>no attention, no context: averaged token vectors</div>
    </div>
  );
});

const S10 = statement([{ text: "Truncate trained models only. Re-normalize.", at: 0, size: size.heading - 6 }, { text: "A cut vector is no longer length one", at: "no longer has length one", color: "secondary", size: size.label + 6 }]);

export const ep29: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["Matryoshka: cut vectors short", "Quantize, then rescore", "Static models encode fast"],
  citations: { s04: "Kusupati et al., 2022", s05: "OpenAI, 2024", s06: "sbert.net (Matryoshka)", s07: "Shakir, Aarsen & Lee, 2024", s08: "Shakir, Aarsen & Lee, 2024", s09: ["Schechter Vera et al., 2025", "MinishLab, 2024", "Aarsen, 2025"], s10: "sbert.net (Matryoshka)" },
  thumbnailWords: "Shrink Your Vectors",
};
