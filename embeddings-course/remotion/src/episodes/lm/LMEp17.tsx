// LM 17 · Beyond Dense Transformers: Mixture of Experts and State-Space Models
// s10/s11 side pictures follow the real outputs (toy router choices; Mixtral parameter counts).
// Other pictures are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { ExpertBoard } from "../../motifs/lm";
import { Stack } from "../../motifs";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 200, fontSize: 56, fontWeight: 700, color: C.text, opacity: fade(f, 6, 12) }}>671 billion parameters</div>
    <div style={{ position: "absolute", left: 160, top: 290, fontSize: 48, color: C.secondary, opacity: fade(f, at("only about thirty-seven"), 12) }}>37 billion used per token</div>
    <div style={{ position: "absolute", left: 160, top: 430, display: "flex", flexWrap: "wrap", width: 1600, gap: 10 }}>
      {Array.from({ length: 96 }).map((_, i) => { const lit = [7, 23, 41, 58, 77].includes(i) && f > at("only about thirty-seven"); return <div key={i} style={{ width: 90, height: 50, borderRadius: 8, background: lit ? C.secondary : C.panel, border: `2px solid ${C.panelBorder}`, boxShadow: lit ? `0 0 20px ${C.secondary}` : "none", opacity: fade(f, i / 3, 8) }} />; })}
    </div>
  </div>
));

const S03 = custom((f, at) => (
  <>
    <ExpertBoard experts={8} active={[2, 5]} token="cabinet" at={at("replaces the single MLP")} activeAt={at("top few")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 36, color: C.text, opacity: fade(f, at("load-balancing"), 12) }}>load balancing spreads tokens across experts</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: font.sans, fontSize: 34, color: C.muted, opacity: fade(f, at("Switch Transformer"), 12) }}>Switch: one expert per token</div>
  </>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["Mixtral 8×7B", "47B total", "13B active", at("Mixtral eight")], ["DeepSeek-V3", "671B total", "37B active", at("DeepSeek-V3 reached")]].map(([n, t, a, cue], i) => (
      <div key={n as string} style={{ position: "absolute", left: 220 + i * 780, top: 240, width: 660, padding: 34, borderRadius: 18, border: `3px solid ${i ? C.tertiary : C.primary}`, background: C.panel, opacity: fade(f, cue as number, 12) }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: C.text }}>{n}</div>
        <div style={{ marginTop: 16, fontSize: 40, color: C.muted }}>{t} <span style={{ fontSize: 30 }}>· memory</span></div>
        <div style={{ fontSize: 40, color: C.secondary }}>{a} <span style={{ fontSize: 30 }}>· compute per token</span></div>
        {i === 1 && <div style={{ marginTop: 12, fontSize: 30, color: C.text }}>many small experts + shared expert</div>}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 36, color: C.negative, opacity: fade(f, at("The trade-offs"), 12) }}>all experts in memory · communication · unstable routing</div>
  </div>
));

const S05 = custom((f, at) => {
  const cols = [C.primary, C.secondary, C.tertiary];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["arXiv papers", "biology abstracts", "philosophy papers"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160, top: 260 + i * 100, fontSize: 34, color: cols[i], opacity: fade(f, at("no obvious assignment"), 12) }}>■ {t}</div>)}
      <div style={{ position: "absolute", left: 700, top: 240, display: "flex", gap: 14, opacity: fade(f, at("no obvious assignment"), 12) }}>
        {Array.from({ length: 8 }).map((_, e) => <div key={e} style={{ width: 110, height: 260, borderRadius: 12, border: `2px solid ${C.panelBorder}`, display: "flex", flexDirection: "column", justifyContent: "flex-end", overflow: "hidden" }}>{cols.map((c, k) => <div key={k} style={{ height: 70 + ((e * 7 + k * 3) % 20), background: `${c}99` }} />)}</div>)}
      </div>
      <div style={{ position: "absolute", left: 700, top: 520, fontSize: 32, color: C.muted, opacity: fade(f, at("no obvious assignment"), 12) }}>topics mix evenly across experts (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 680, fontFamily: font.mono, fontSize: 36, color: C.text, opacity: fade(f, at("indentation tokens"), 12) }}>␣␣␣␣return x  →  expert 3, every time</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("fixed-size state");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 160 + i * 200, top: 360, width: 120, height: 120, borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, opacity: fade(f, a + i * 6, 8) }} />
          <div style={{ position: "absolute", left: 200 + i * 200, top: 520, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, a + i * 6, 8) }}>x{i + 1}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 160, top: 300, fontSize: 32, color: C.primary, opacity: fade(f, a, 12) }}>fixed-size state, carried forward</div>
      <div style={{ position: "absolute", left: 160, top: 640, width: 1560, height: 40, borderRadius: 20, background: `linear-gradient(90deg, ${C.secondary}aa, ${C.secondary}22)`, opacity: fade(f, at("long con"), 12) }} />
      <div style={{ position: "absolute", left: 160, top: 700, fontSize: 32, color: C.secondary, opacity: fade(f, at("long con"), 12) }}>training: one long convolution, in parallel</div>
      <div style={{ position: "absolute", left: 160, top: 820, fontSize: 34, color: C.text, opacity: fade(f, at("long con") + 20, 12) }}>generation memory stays flat as the text grows</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("made them selective");
  const words = [["the", 0.1], ["meeting", 0.3], ["with", 0.1], ["Ada", 0.95], ["is", 0.1], ["at", 0.1], ["noon", 0.6]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {words.map(([w, g], i) => (
        <div key={i} style={{ position: "absolute", left: 160 + i * 230, top: 360, width: 200, textAlign: "center", opacity: fade(f, a + i * 6, 10) }}>
          <div style={{ fontFamily: font.mono, fontSize: 40, color: C.text }}>{w}</div>
          <div style={{ margin: "16px auto 0", width: 40, height: lerp(0, 240 * (g as number), progress(f, a + i * 6, 15)), background: C.secondary, borderRadius: 6 }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 260, fontSize: 32, color: C.secondary, opacity: fade(f, a, 12) }}>how strongly each token writes to the state (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 820, fontSize: 36, color: C.primary, opacity: fade(f, at("hardware-aware"), 12) }}>fast generation, linear-time training</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Stack layers={["Mamba", "Mamba", "attention", "Mamba", "Mamba + MoE", "attention", "Mamba"]} active={2} left={160} top={180} width={560} height={700} at={at("hybrid")} highwayLabel="" />
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("exact copying"), 12) }}>
      <line x1={1000} y1={800} x2={1760} y2={800} stroke={C.muted} strokeWidth={3} />
      <polyline points={Array.from({ length: 20 }, (_, i) => `${1000 + i * 40},${300}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} />
      <polyline points={Array.from({ length: 20 }, (_, i) => `${1000 + i * 40},${300 + 450 * (1 - Math.exp(-i / 8))}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
    </svg>
    <div style={{ position: "absolute", left: 1000, top: 240, fontSize: 30, color: C.primary, opacity: fade(f, at("exact copying"), 12) }}>transformer: copies</div>
    <div style={{ position: "absolute", left: 1450, top: 700, fontSize: 30, color: C.secondary, opacity: fade(f, at("exact copying"), 12) }}>fixed state</div>
    <div style={{ position: "absolute", left: 1000, top: 820, fontSize: 28, color: C.muted, opacity: fade(f, at("exact copying"), 12) }}>copy accuracy vs string length (schematic)</div>
  </div>
));

const S09 = statement([{ text: "Total parameters set memory; active set compute.", at: 0 }, { text: "47B MoE: 47B of memory, ~13B speed", at: "needs the memory", color: "secondary", size: size.label + 4 }]);

const SideRoute: React.FC = () => {
  const out = usePanelOutput();
  const idx: number[][] = (() => { try { return JSON.parse(out.join("")); } catch { return []; } })();
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1240, top: 230, fontFamily: font.sans, opacity: fade(f, at("Probably not"), 12) }}>
      {idx.map((pair, t) => (
        <div key={t} style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center" }}>
          <div style={{ width: 110, fontSize: 30, color: C.text }}>token {t + 1}</div>
          {Array.from({ length: 8 }).map((_, e) => <div key={e} style={{ width: 52, height: 52, borderRadius: 8, background: pair.includes(e) ? C.secondary : C.panel, border: `2px solid ${C.panelBorder}` }} />)}
        </div>
      ))}
      <div style={{ fontSize: 28, color: C.muted }}>top-2 of 8 experts per token</div>
    </div>
  ));
  return idx.length ? <Inner /> : null;
};
const SideCounts: React.FC = () => {
  const out = usePanelOutput();
  const m = (out[0] ?? "").match(/total (\d+)B, active per token (\d+)B/);
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1260, top: 260, fontFamily: font.sans, opacity: fade(f, at("About forty-six billion"), 12) }}>
      {[["total", Number(m![1]), C.muted], ["active per token", Number(m![2]), C.secondary]].map(([l, v, c], i) => (
        <div key={l as string} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 34, color: C.text }}>{l} · {v}B</div>
          <div style={{ marginTop: 8, height: 40, width: lerp(0, 12 * (v as number), progress(f, at("About forty-six billion") + i * 10, 18)), borderRadius: 8, background: c as string }} />
        </div>
      ))}
    </div>
  ));
  return m ? <Inner /> : null;
};
const S10 = notebookWith(SideRoute, { width: 1150 });
const S11 = notebookWith(SideCounts, { width: 1150 });

export const lmEp17: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s03",
  recapLabels: ["Experts: big total, small active", "Mamba: selective fixed-size state", "Hybrids, and copying limits"],
  citations: { s03: ["Shazeer et al., 2017", "Fedus et al., 2022"], s04: ["Jiang et al., 2024", "DeepSeek-AI, 2024"], s05: "Jiang et al., 2024", s06: ["Gu et al., 2022 (S4)", "Katharopoulos et al., 2020", "Peng et al., 2023"], s07: "Gu & Dao, 2024 (Mamba)", s08: ["Lieber et al., 2024", "Jelassi et al., 2024"], s11: "Jiang et al., 2024" },
  thumbnailWords: "Experts and States",
};
