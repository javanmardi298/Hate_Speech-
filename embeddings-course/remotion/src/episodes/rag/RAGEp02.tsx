// RAG 2 · The Research Lineage: REALM, RAG, FiD, RETRO and Atlas
// Numbers in s01/s07/s08 are the papers' reported results; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { Dial, Library } from "../../motifs";
import { EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, usePanelFull, useReveal, OnScreenText } from "./util";

const Scales: React.FC<{ f: number; at: number; tip: number }> = ({ f, at, tip }) => {
  const t = lerp(0, 9, progress(f, tip, 30));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      <div style={{ position: "absolute", left: 950, top: 300, width: 20, height: 520, background: C.panelBorder }} />
      <div style={{ position: "absolute", left: 360, top: 300, width: 1200, height: 10, background: C.muted, transform: `rotate(${-t}deg)`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: 40, top: -260, width: 300, height: 250, borderRadius: 20, background: `${C.tertiary}55`, border: `3px solid ${C.tertiary}` }} />
        <div style={{ position: "absolute", left: 0, top: 30, width: 380, textAlign: "center", fontSize: 34, color: C.text }}>540 billion parameters</div>
        <div style={{ position: "absolute", left: 900, top: -120, width: 90, height: 110, borderRadius: 14, background: `${C.primary}55`, border: `3px solid ${C.primary}` }} />
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 1010 + i * 34, top: -100, width: 26, height: 90, borderRadius: 4, background: C.secondary, opacity: 0.8 }} />)}
        <div style={{ position: "absolute", left: 820, top: 30, width: 380, textAlign: "center", fontSize: 34, color: C.text }}>11 billion + documents</div>
      </div>
    </div>
  );
};

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Scales f={f} at={0} tip={at("beat a model")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 44, color: C.secondary, opacity: fade(f, at("Fifty times smaller"), 12) }}>50× smaller · 64 examples</div>
  </div>
));

const YEARS = ["2017", "2020", "2021", "2022", "2023"];
const Timeline: React.FC<{ f: number; lit: number[]; at?: number }> = ({ f, lit, at = 0 }) => (
  <div style={{ position: "absolute", left: 200, right: 200, top: 900, height: 80, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 20, height: 4, background: C.panelBorder }} />
    {YEARS.map((y, i) => (
      <div key={y} style={{ position: "absolute", left: `${i * 25}%`, top: 0, transform: "translateX(-50%)", textAlign: "center" }}>
        <div style={{ width: 24, height: 24, margin: "8px auto 0", borderRadius: 12, background: lit.includes(i) ? C.primary : C.panelBorder }} />
        <div style={{ fontSize: 30, color: lit.includes(i) ? C.text : C.muted, marginTop: 6 }}>{y}</div>
      </div>
    ))}
  </div>
);

const Box: React.FC<{ label: string; left: number; top: number; w?: number; c?: string; at: number; f: number }> = ({ label, left, top, w = 360, c = C.primary, at, f }) => (
  <div style={{ position: "absolute", left, top, width: w, padding: "26px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${c}`, background: `${c}22`, fontFamily: font.sans, fontSize: 36, color: C.text, opacity: fade(f, at, 12) }}>{label}</div>
);

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Timeline f={f} lit={[0]} />
    <Box f={f} label="retriever (TF-IDF)" left={380} top={360} w={460} at={at("classic keyword search")} />
    <div style={{ position: "absolute", left: 880, top: 380, fontSize: 60, color: C.muted, opacity: fade(f, at("neural reader"), 12) }}>→</div>
    <Box f={f} label="reader" left={1000} top={360} w={420} c={C.secondary} at={at("neural reader")} />
    <div style={{ position: "absolute", left: 380, top: 540, fontSize: 32, color: C.muted, opacity: fade(f, at("trained separately"), 12) }}>two parts, trained separately</div>
    <div style={{ position: "absolute", left: 380, top: 620, fontSize: 34, color: C.negative, opacity: fade(f, at("weak link"), 12) }}>miss here → the reader never has a chance</div>
  </div>
));

const S04 = custom((f, at) => {
  const pull = at("before predicting a masked word");
  const back = at("the retriever is rewarded");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Timeline f={f} lit={[0, 1]} />
      <div style={{ position: "absolute", left: 140, top: 160, fontFamily: font.mono, fontSize: 44, color: C.text }}>The <span style={{ padding: "4px 14px", borderRadius: 8, background: progress(f, at("fill the blank"), 10) ? `${C.primary}44` : C.panelBorder }}>{f > at("fill the blank") ? "pound" : "[MASK]"}</span> is the currency of the UK.</div>
      <div style={{ position: "absolute", left: 1150, top: 320, transform: "scale(0.6)", transformOrigin: "0 0" }}><Library cards={Array.from({ length: 12 }, (_, i) => `wiki ${i + 1}`)} at={pull} perShelf={4} /></div>
      <EvidenceCard id="pound-sterling" title="Pound sterling" meta="Wikipedia" text="The pound sterling is the currency of the United Kingdom." left={240} top={360} width={640} at={pull + 20} />
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, back, 12) }}>
        <path d="M 520 230 Q 1100 260 1220 340" fill="none" stroke={C.secondary} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-f * 2} />
      </svg>
      <div style={{ position: "absolute", left: 240, top: 600, fontSize: 32, color: C.secondary, opacity: fade(f, back, 12) }}>gradient → retriever · no relevance labels</div>
      <div style={{ position: "absolute", left: 240, top: 680, fontSize: 30, color: C.muted, opacity: fade(f, at("goes stale"), 12) }}>index rebuilt asynchronously during training</div>
      <div style={{ position: "absolute", left: 240, top: 760, fontSize: 32, color: C.primary, opacity: fade(f, at("four to sixteen"), 12) }}>+4 to +16 points on open-domain QA</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const fan = at("average over it");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Timeline f={f} lit={[1]} />
      <Box f={f} label="question encoder (DPR)" left={100} top={300} w={420} at={at("dense retriever")} />
      <div style={{ position: "absolute", left: 600, top: 240, transform: "scale(0.5)", transformOrigin: "0 0" }}><Library cards={Array.from({ length: 12 }, (_, i) => `p${i}`)} at={at("twenty-one million")} perShelf={4} /></div>
      <div style={{ position: "absolute", left: 600, top: 600, fontSize: 28, color: C.muted, opacity: fade(f, at("twenty-one million"), 12) }}>21M Wikipedia passages</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 1130, top: 250 + i * 80, width: 200, height: 60, borderRadius: 10, border: `2px solid ${C.secondary}`, background: C.panel, opacity: fade(f, fan + i * 5, 10), transform: `rotate(${(i - 1.5) * 4 * progress(f, fan, 12)}deg)` }} />)}
      <Box f={f} label="generator (BART)" left={1420} top={300} w={400} c={C.secondary} at={at("BART")} />
      <div style={{ position: "absolute", left: 100, top: 660, fontSize: 32, color: C.text, opacity: fade(f, at("RAG-Sequence uses"), 12) }}>RAG-Sequence: same documents for the whole answer</div>
      <div style={{ position: "absolute", left: 100, top: 720, fontSize: 32, color: C.text, opacity: fade(f, at("RAG-Token can"), 12) }}>RAG-Token: documents can change per token</div>
      <div style={{ position: "absolute", left: 100, top: 800, fontSize: 30, color: C.primary, opacity: fade(f, at("swap in a newer"), 12) }}>swap the index → knowledge updates, no retraining</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const dialAt = at("kept climbing");
  const v = lerp(10, 100, progress(f, dialAt, 45));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Timeline f={f} lit={[2]} />
      {Array.from({ length: 5 }).map((_, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 120, top: 180 + i * 120, width: 360, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("encodes each passage") + i * 4, 10) }}>question + passage {i + 1}</div>
          <div style={{ position: "absolute", left: 520, top: 180 + i * 120, width: 160, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.primary}`, fontSize: 26, color: C.primary, opacity: fade(f, at("encodes each passage") + 10 + i * 4, 10) }}>encoder</div>
        </React.Fragment>
      ))}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("single decoder"), 12) }}>
        {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={680} y1={210 + i * 120} x2={840} y2={450} stroke={C.secondary} strokeWidth={3} />)}
      </svg>
      <Box f={f} label="one decoder" left={840} top={410} w={280} c={C.secondary} at={at("single decoder")} />
      <div style={{ position: "absolute", left: 1300, top: 220 }}><Dial value={v} min={0} max={100} digits={0} label="passages" at={dialAt} /></div>
      <div style={{ position: "absolute", left: 1720, top: 700 - lerp(60, 300, progress(f, dialAt, 45)), width: 70, height: lerp(60, 300, progress(f, dialAt, 45)), borderRadius: "8px 8px 0 0", background: C.primary, opacity: fade(f, dialAt, 10) }} />
      <div style={{ position: "absolute", left: 1640, top: 720, width: 240, textAlign: "center", fontSize: 28, color: C.muted, opacity: fade(f, dialAt, 10) }}>accuracy</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const bars = at("performed comparably");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Timeline f={f} lit={[3]} />
      <div style={{ position: "absolute", left: 120, top: 160, width: 700, height: 300, borderRadius: 20, border: `3px solid ${C.tertiary}`, background: `${C.tertiary}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, color: C.text, opacity: fade(f, at("two trillion tokens"), 12) }}>2 trillion tokens</div>
      <div style={{ position: "absolute", left: 120, top: 520, display: "flex", gap: 12, opacity: fade(f, at("special cross-attention"), 12) }}>
        {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ width: 100, height: 70, borderRadius: 8, border: `2px solid ${C.primary}`, background: `${C.primary}22` }} />)}
      </div>
      <div style={{ position: "absolute", left: 120, top: 610, fontSize: 30, color: C.primary, opacity: fade(f, at("special cross-attention"), 12) }}>chunked cross-attention: neighbors per chunk</div>
      {[["7.5B RETRO", C.primary, 300], ["175B GPT-3", C.tertiary, 310]].map(([l, c, h], i) => (
        <React.Fragment key={l as string}>
          <div style={{ position: "absolute", left: 1150 + i * 300, top: 780 - lerp(0, h as number, progress(f, bars + i * 8, 20)), width: 160, height: lerp(0, h as number, progress(f, bars + i * 8, 20)), borderRadius: "10px 10px 0 0", background: c as string }} />
          <div style={{ position: "absolute", left: 1090 + i * 300, top: 800, width: 280, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, bars, 10) }}>{l}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1080, top: 300, fontSize: 32, color: C.secondary, opacity: fade(f, at("twenty-five times fewer"), 12) }}>comparable on the Pile · 25× fewer parameters</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Scales f={f} at={0} tip={4} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 40, color: C.secondary, opacity: fade(f, at("forty-two percent"), 12) }}>Atlas: &gt; 42% on Natural Questions · ≈ 3 points above the 540B model</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Timeline f={f} lit={[4]} />
    <div style={{ position: "absolute", left: 1200, top: 260, width: 420, height: 420, borderRadius: 30, border: `3px solid ${C.tertiary}`, background: `${C.tertiary}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, opacity: fade(f, at("frozen language model"), 12) }}>🔒</div>
    <div style={{ position: "absolute", left: 1200, top: 700, width: 420, textAlign: "center", fontSize: 32, color: C.text, opacity: fade(f, at("frozen language model"), 12) }}>frozen model</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: lerp(100, 300, progress(f, at("simply prepend") + i * 6, 15)), top: 300 + i * 100, width: 600, padding: "18px 22px", borderRadius: 12, border: `2px solid ${C.secondary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("simply prepend") + i * 6, 10) }}>retrieved passage {i + 1}</div>)}
    <div style={{ position: "absolute", left: 300, top: 620, width: 600, padding: "18px 22px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("simply prepend") + 20, 10) }}>question</div>
    <div style={{ position: "absolute", left: 300, top: 760, fontSize: 32, color: C.primary, opacity: fade(f, at("in-context RALM"), 12) }}>in-context RALM: no training</div>
    <div style={{ position: "absolute", left: 300, top: 820, fontSize: 30, color: C.secondary, opacity: fade(f, at("REPLUG"), 12) }}>REPLUG: train only the retriever, from the model's feedback</div>
  </div>
));

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <OnScreenText text="RAG wasn't born with chatbots." at={0} />
    <Timeline f={f} lit={[1, 2, 3].filter((i) => f > at(["original RAG", "REALM and RETRO", "In-context RAG"][i - 1]))} at={6} />
  </div>
));

const Mix: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const m = out.match(/55 EUR'?\s*:\s*(?:np\.float64\()?([0-9.]+).*?40 EUR'?\s*:\s*(?:np\.float64\()?([0-9.]+)/);
  const pd = [0.6, 0.3, 0.1], pa = [[0.9, 0.1], [0.2, 0.8], [0.5, 0.5]];
  return (
    <div style={{ position: "absolute", left: 1240, top: 170, width: 640, fontFamily: font.sans }}>
      {pd.map((p, i) => (
        <div key={i} style={{ position: "relative", height: 120, opacity: fade(f, 6 + i * 6, 10) }}>
          <div style={{ position: "absolute", left: 0, top: 10, width: 200, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text }}>doc {i + 1} · {p}</div>
          {pa[i].map((v, k) => <div key={k} style={{ position: "absolute", left: 240, top: 14 + k * 38, height: 28, width: 300 * v, borderRadius: 6, background: k === 0 ? C.primary : C.secondary }} />)}
        </div>
      ))}
      <div style={{ fontSize: 26, color: C.muted, marginTop: 10 }}><span style={{ color: C.primary }}>■</span> 55 EUR  <span style={{ color: C.secondary }}>■</span> 40 EUR</div>
      {m && (
        <div style={{ marginTop: 40, opacity: fade(f, a, 12) }}>
          {[["55 EUR", Number(m[1]), C.primary], ["40 EUR", Number(m[2]), C.secondary]].map(([l, v, c], i) => (
            <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
              <div style={{ width: 130, fontSize: 30, color: C.text }}>{l}</div>
              <div style={{ height: 40, width: lerp(0, 420 * (v as number), progress(f, a + i * 6, 18)), borderRadius: 8, background: c as string }} />
              <div style={{ fontFamily: font.mono, fontSize: 30, color: C.text }}>{(v as number).toFixed(2)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const S11 = notebookWith(Mix, { width: 1150 });

const Posterior: React.FC = () => {
  const full = usePanelFull("s12");
  const f = useCurrentFrame();
  const a = useReveal();
  const post = (full.match(/\[([^\]]+)\]/)?.[1] ?? "").trim().split(/\s+/).map(Number).filter((x) => !Number.isNaN(x));
  if (post.length !== 3) return null;
  const prior = [0.6, 0.3, 0.1];
  return (
    <div style={{ position: "absolute", left: 1260, top: 220, width: 600, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted, marginBottom: 24 }}>retriever share · prior → posterior</div>
      {prior.map((p, i) => {
        const v = lerp(p, post[i], progress(f, a + i * 4, 30));
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
            <div style={{ width: 100, fontSize: 30, color: C.text }}>doc {i + 1}</div>
            <div style={{ height: 46, width: 400 * v, borderRadius: 8, background: i === 0 ? C.primary : C.muted }} />
            <div style={{ fontFamily: font.mono, fontSize: 30, color: C.text }}>{v.toFixed(2)}</div>
          </div>
        );
      })}
    </div>
  );
};
const S12 = notebookWith(Posterior, { width: 1150 });

export const ragEp02: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12 },
  keyScene: "s05",
  recapLabels: ["Retrieval as a learned hidden choice", "More evidence can beat a bigger model", "In-context RAG: frozen models, easy"],
  citations: { s01: "Izacard et al., 2023", s03: "Chen et al., 2017", s04: "Guu et al., 2020", s05: "Lewis et al., 2020", s06: "Izacard & Grave, 2021", s07: "Borgeaud et al., 2022", s08: "Izacard et al., 2023", s09: ["Ram et al., 2023", "Shi et al., 2024"] },
  thumbnailWords: "RAG's Origins",
};
