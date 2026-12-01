// RAG 13 · Citations and Attribution: Making Every Claim Checkable
// s03 numbers are the audit's reported averages; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { EvidenceCard, Pipeline, Scoreboard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => {
  const tone: ("good" | "dim" | "bad")[] = ["good", "dim", "bad"];
  const cues = ["the first source supports", "the second is about something else", "the third says the opposite"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 200, width: 780, padding: "24px 28px", borderRadius: 18, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text, lineHeight: 1.6 }}>
        Robots have a 24-month warranty [1]. It covers misuse [2]. Batteries are covered for 24 months [3].
      </div>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at(cues[i]), 10) }}><path d={`M 920 ${260 + i * 40} C 1000 ${260 + i * 40}, 1000 ${220 + i * 220}, 1080 ${220 + i * 220}`} fill="none" stroke={[C.primary, C.muted, C.negative][i]} strokeWidth={4} /></svg>
          <EvidenceCard id={`[${i + 1}]`} title={["Warranty", "Company history", "Warranty: batteries 12 months"][i]} meta={`[${i + 1}]`} left={1080} top={160 + i * 220} width={620} at={i * 4} tone={f > at(cues[i]) ? tone[i] : "normal"} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 140, top: 820, fontSize: 38, color: C.secondary, opacity: fade(f, at("They don't make it checked"), 12) }}>looks checked ≠ is checked</div>
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Scoreboard top={240} left={360} width={1200} height={460} at={at("only about half")} metrics={[{ name: "sentences fully supported by citations", value: 0.515, text: "51.5%" }, { name: "citations that support their sentence", value: 0.745, text: "74.5%" }]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 34, color: C.secondary, opacity: fade(f, at("Polish and faithfulness"), 12) }}>more fluent answers tended to have worse citations</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, padding: "20px 26px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 34, color: C.text }}>“The battery warranty lasts 12 months”</div>
    <EvidenceCard id="warranty" title="Warranty" text="Batteries are covered for 12 months." highlight="12 months" left={1080} top={200} width={620} at={6} hiAt={at("generic reader")} />
    <div style={{ position: "absolute", left: 160, top: 440, width: 1200, fontSize: 36, color: C.text, opacity: fade(f, at("generic reader"), 12) }}>“According to the source, is it true that…?” <span style={{ color: C.primary, opacity: fade(f, at("Fully supported"), 10) }}>✓</span></div>
    <div style={{ position: "absolute", left: 160, top: 600, fontSize: 30, color: C.muted, opacity: fade(f, at("about the source, not the world"), 12) }}>about the source, not the world</div>
    <div style={{ position: "absolute", left: 160, top: 680, fontSize: 30, color: C.negative, opacity: fade(f, at("two ways to fail"), 12) }}>fail 1: no supporting source · fail 2: wrong source cited</div>
  </div>
));

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Scoreboard top={240} left={360} width={1200} height={420} at={at("Citation recall asks")} metrics={[{ name: "citation recall: claims fully supported?", value: 0.6, text: "recall" }, { name: "citation precision: each citation needed?", value: 0.75, text: "precision" }]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: font.sans, fontSize: 32, color: C.muted, opacity: fade(f, at("natural language inference"), 12) }}>judged by an NLI (entailment) model — check it against humans</div>
  </div>
));

const S06 = custom((f, at) => {
  const lanes: [string, string, string][] = [["Cite while generating", "cite while generating", "claim [id]. claim [id]."], ["Quote first", "quote first", "“exact quote” → answer"], ["Attribute after", "attribute after", "answer → sentence → passage or ⚑"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {lanes.map(([n, cue, demo], i) => (
        <div key={n} style={{ position: "absolute", left: 140, top: 180 + i * 250, width: 1640, height: 200, borderRadius: 16, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
          <div style={{ position: "absolute", left: 30, top: 30, fontSize: 38, fontWeight: 700, color: C.text }}>{n}</div>
          <div style={{ position: "absolute", left: 860, top: 70, fontFamily: font.mono, fontSize: 32, color: C.muted }}>{demo}</div>
        </div>
      ))}
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.8)", transformOrigin: "50% 0" }}><Pipeline active="Verify" activeAt={at("add a verification step")} top={100} token={false} /></div>
    {["Robots: 24 months [warranty]", "Batteries: 24 months [warranty]", "Covers defects [warranty]"].map((s, i) => {
      const bad = i === 1;
      const a = at("fully supports the sentence") + i * 15;
      return <div key={i} style={{ position: "absolute", left: 360, top: 440 + i * 110, width: 1000, padding: "18px 24px", borderRadius: 12, border: `3px solid ${f > a ? (bad ? C.negative : C.primary) : C.panelBorder}`, background: bad && f > a ? `${C.negative}22` : C.panel, fontSize: 30, color: C.text, opacity: fade(f, a - 10, 10) }}>{s}<span style={{ float: "right", color: bad ? C.negative : C.primary, opacity: fade(f, a, 8) }}>{bad ? "✗" : "✓"}</span></div>;
    })}
    <div style={{ position: "absolute", left: 360, top: 800, fontSize: 30, color: C.secondary, opacity: fade(f, at("show the supporting span"), 12) }}>show the supporting span, not just a link</div>
    <div style={{ position: "absolute", left: 360, top: 860, fontSize: 28, color: C.muted, opacity: fade(f, at("one extra check per sentence"), 12) }}>one check per sentence · verify all customer-facing answers</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="A citation is a claim, too." at={0} />
    <div style={{ position: "absolute", left: 300, top: 500, fontSize: 34, color: C.text }}>Batteries are covered for 24 months</div>
    <div style={{ position: "absolute", left: 300 + 900 * progress(f, at("presence of citations"), 40), top: 500 - 120 * Math.sin(Math.PI * progress(f, at("presence of citations"), 40)), fontFamily: font.mono, fontSize: 40, color: C.secondary }}>[3]</div>
    <div style={{ position: "absolute", left: 1200, top: 580, width: 400, padding: "18px 22px", borderRadius: 12, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.muted }}>Company history</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 32, color: C.primary, opacity: fade(f, at("Report citation recall"), 12) }}>report citation recall and precision with accuracy</div>
  </div>
));

const Cited: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.includes("|"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1230, top: 160, width: 660, fontFamily: font.sans }}>
      {out.slice(0, 6).map((l, i) => {
        const [c, s] = l.split("|");
        const ids = [...c.matchAll(/'([\w-]+)'/g)].map((m) => m[1]);
        return (
          <div key={i} style={{ marginBottom: 16, padding: "12px 16px", borderRadius: 12, border: `2px solid ${ids.length ? C.panelBorder : C.negative}`, background: C.panel, opacity: fade(f, a + i * 8, 10) }}>
            <div style={{ fontSize: 24, color: C.text }}>{s?.trim()}</div>
            <div style={{ marginTop: 6 }}>{ids.length ? ids.map((id) => <span key={id} style={{ marginRight: 8, padding: "2px 10px", borderRadius: 6, background: `${C.primary}33`, fontFamily: font.mono, fontSize: 20, color: C.primary }}>{id}</span>) : <span style={{ fontSize: 22, color: C.negative }}>no citation</span>}</div>
          </div>
        );
      })}
    </div>
  );
};
const S09 = notebookWith(Cited, { width: 1130 });

const Verified: React.FC = () => {
  const out = usePanelOutput().filter((l) => /^(SUPPORTED|FLAG)/.test(l));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      {out.slice(0, 6).map((l, i) => {
        const ok = l.startsWith("SUPPORTED");
        return <div key={i} style={{ marginBottom: 16, padding: "12px 16px", borderRadius: 12, border: `2px solid ${ok ? C.primary : C.negative}`, background: C.panel, fontSize: 24, color: C.text, opacity: fade(f, a + i * 10, 10) }}><span style={{ fontWeight: 700, color: ok ? C.primary : C.negative, marginRight: 12 }}>{ok ? "SUPPORTED" : "FLAG"}</span>{l.replace(/^(SUPPORTED|FLAG)\s*/, "")}</div>;
      })}
    </div>
  );
};
const S10 = notebookWith(Verified, { width: 1130 });

export const ragEp13: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s07",
  recapLabels: ["Attributable = fully supported", "Citation recall and precision", "Cite or quote, then verify"],
  citations: { s03: "Liu, Zhang & Liang, 2023", s04: "Rashkin et al., 2023 (AIS)", s05: ["Gao et al., 2023 (ALCE)", "Honovich et al., 2022"] },
  thumbnailWords: "Fake Citations",
};
void progress;
