// Episode 1 · What Is an Embedding? (pilot, guide 3.10 review gate 0)
// Every time below comes from timing.json through useCues(); no hard-coded frames.
// Choices where a VISUAL line left room (noted for the commit message):
//   s02  the "list of numbers" the narration describes is shown as a number strip;
//   s05  the timeline labels alternate above/below the line so each stays ≤ 8 words and readable.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useCues, useEpisode, visual } from "../lib/episode";
import { fade, lerp, progress } from "../lib/anim";
import { MeaningMap, Notebook, OnScreenText, type MapPoint } from "../motifs";
import { color, font, safeArea, size } from "../style";
import type { EpisodeDefinition } from "./Episode";

const Bg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>{children}</AbsoluteFill>
);

// s01 · Three words fade in one after another.
const S01: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const words = ["cat", "dog", "carburetor"];
  const step = Math.round(c.firstSpeech / 3);
  const apart = progress(frame, c.when("To a machine"), 40); // "no closer to dog than to carburetor"
  return (
    <Bg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: lerp(140, 220, apart) }}>
        {words.map((w, i) => (
          <div key={w} style={{ fontFamily: font.sans, fontSize: 110, fontWeight: 600, color: color.text, opacity: fade(frame, i * step, 20) }}>{w}</div>
        ))}
      </div>
    </Bg>
  );
};

// s02 · The list of numbers the narration defines (the title itself now opens the episode).
const S02: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const nums = ["0.21", "−0.73", "0.05", "0.88", "−0.12", "0.40", "−0.31", "0.67", "…"];
  const at = c.firstSpeech;
  return (
    <Bg>
      <div style={{ position: "absolute", top: 440, width: "100%", display: "flex", justifyContent: "center", gap: 26, fontFamily: font.mono, fontSize: 56, color: color.primary }}>
        <span style={{ color: color.muted, opacity: fade(frame, at, 15) }}>[</span>
        {nums.map((n, i) => (
          <span key={i} style={{ opacity: fade(frame, at + 10 + i * 6, 12) }}>{n}</span>
        ))}
        <span style={{ color: color.muted, opacity: fade(frame, at, 15) }}>]</span>
      </div>
      <div style={{ position: "absolute", top: 600, width: "100%", display: "flex", justifyContent: "center" }}>
        <OnScreenText text="300 … 1,000 numbers" at={c.when("Maybe three hundred")} colorName="muted" />
      </div>
    </Bg>
  );
};

const useMapPoints = (): MapPoint[] => {
  const ep = useEpisode();
  const pts = visual<MapPoint[]>(ep, "meaning_map");
  const animals = ["cat", "dog", "puppy"];
  return pts.map((p) => ({ ...p, color: animals.includes(p.label) ? color.primary : color.secondary }));
};

// s03 · The Meaning Map: animals cluster together, engine parts far away (real MiniLM positions).
const S03: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const points = useMapPoints();
  const hiAnimals = frame >= c.when('On this map, "cat"');
  const hiParts = frame >= c.whenWord('"Engine" and "carburetor"');
  const highlight = [...(hiAnimals ? ["cat", "dog"] : []), ...(hiParts ? ["engine", "carburetor"] : [])];
  return (
    <Bg>
      <MeaningMap points={points} at={0} highlight={highlight} />
    </Bg>
  );
};

const Card: React.FC<{ text: string; x: number; y: number; opacity: number; w?: number }> = ({ text, x, y, opacity, w = 560 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, padding: "22px 28px", borderRadius: 18, background: color.panel, border: `3px solid ${color.primary}`, boxShadow: `0 0 26px ${color.primary}44`,
    fontFamily: font.sans, fontSize: size.label, color: color.text, opacity }}>{text}</div>
);

// s04 · The two tire cards land next to each other; a thin line connects them.
const S04: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const points = useMapPoints();
  const a = progress(frame, 0, 30), b = progress(frame, 12, 30);
  return (
    <Bg>
      <div style={{ opacity: 0.35 }}><MeaningMap points={points} at={-1000} /></div>
      <Card text="How do I fix a flat tire?" x={lerp(-600, 300, a)} y={300} opacity={a} />
      <Card text="Repairing a punctured bike wheel" x={lerp(1920, 1000, b)} y={470} opacity={b} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={860} y1={370} x2={lerp(860, 1000, progress(frame, c.firstSpeech, 20))} y2={lerp(370, 520, progress(frame, c.firstSpeech, 20))} stroke={color.secondary} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center" }}>
        <OnScreenText text="No shared keywords. Still close." at={c.when("A keyword search would miss")} colorName="secondary" fontSize={size.heading - 8} />
      </div>
    </Bg>
  );
};

const EVENTS: { year: string; label: string; cue: string }[] = [
  { year: "1954", label: "Harris", cue: "nineteen-fifties" },
  { year: "1957", label: "Firth", cue: "Firth's famous words" },
  { year: "1990", label: "LSA", cue: "In nineteen ninety" },
  { year: "2003", label: "Neural language model", cue: "In two thousand three" },
  { year: "2013", label: "word2vec", cue: "In two thousand thirteen" },
  { year: "2018", label: "ELMo, BERT", cue: "In two thousand eighteen" },
  { year: "2019", label: "Sentence-BERT", cue: "From two thousand nineteen" },
  { year: "2022+", label: "General-purpose embedders", cue: "a question lands near its answer" },
  { year: "2024+", label: "LLM-based embedders", cue: "And today" },
];
const lineY = 540;
const xOf = (i: number) => safeArea.left + 70 + (i * (safeArea.width - 140)) / (EVENTS.length - 1);

const Timeline: React.FC<{ lit: (i: number) => number; grow: number; dim?: number }> = ({ lit, grow, dim = 1 }) => (
  <>
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
      <line x1={safeArea.left} y1={lineY} x2={lerp(safeArea.left, safeArea.left + safeArea.width, grow)} y2={lineY} stroke={color.muted} strokeWidth={4} />
      {EVENTS.map((e, i) => (
        <circle key={e.year} cx={xOf(i)} cy={lineY} r={lerp(6, 16, lit(i))} fill={lit(i) > 0 ? color.primary : color.muted} opacity={grow > i / EVENTS.length ? 1 : 0} />
      ))}
    </svg>
    {EVENTS.map((e, i) => (
      <div key={e.year} style={{ position: "absolute", left: xOf(i) - 120, width: 240, top: i % 2 ? lineY + 40 : lineY - 150, textAlign: "center", fontFamily: font.sans, opacity: lit(i) * dim }}>
        <div style={{ color: color.primary, fontSize: size.label, fontWeight: 700 }}>{e.year}</div>
        <div style={{ color: color.text, fontSize: size.minText, lineHeight: 1.15 }}>{e.label}</div>
      </div>
    ))}
  </>
);

// s05 · The timeline grows left to right; each point lights up when the voice reaches it.
const S05: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const at = EVENTS.map((e) => c.whenWord(e.cue));
  return (
    <Bg>
      <Timeline grow={progress(frame, 0, c.firstSpeech + 20)} lit={(i) => progress(frame, at[i], 15)} />
    </Bg>
  );
};

const ERAS = [
  { label: "Counting", span: [0, 3], c: color.muted, cue: "Counting." },
  { label: "Static word vectors", span: [3, 5], c: color.primary, cue: "Static word vectors" },
  { label: "Contextual vectors", span: [5, 6], c: color.secondary, cue: "Contextual vectors" },
  { label: "Sentence and retrieval embedders", span: [6, 9], c: color.tertiary, cue: "general-purpose embedders" },
];

// s06 · The timeline folds into four colored bands; each band is also labeled (not color alone).
const S06: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const fold = progress(frame, 0, c.firstSpeech);
  return (
    <Bg>
      <Timeline grow={1} lit={() => 1} dim={1 - fold} />
      {ERAS.map((e, i) => {
        // each band starts over its own stretch of the timeline and settles into one of four equal columns
        const colW = (safeArea.width - 3 * 30) / 4;
        const x0 = lerp(xOf(e.span[0]) - 60, safeArea.left + i * (colW + 30), fold);
        const x1 = lerp(xOf(e.span[1] - 1) + 60, safeArea.left + i * (colW + 30) + colW, fold);
        const t = progress(frame, c.whenWord(e.cue), 18);
        return (
          <div key={e.label} style={{ position: "absolute", left: x0, width: x1 - x0, top: lerp(lineY - 8, 400, fold), height: lerp(16, 280, fold), borderRadius: 20, background: e.c, opacity: 0.3 + 0.7 * t }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: font.sans, fontSize: size.label + 4, fontWeight: 700, color: color.background, opacity: t, padding: 18 }}>{e.label}</div>
          </div>
        );
      })}
    </Bg>
  );
};

// s07 · One dot with its numbers; a magnifier hovers over −0.73.
const S07: React.FC = () => {
  const frame = useCurrentFrame();
  const c = useCues();
  const hover = progress(frame, 0, c.firstSpeech);
  return (
    <Bg>
      <div style={{ position: "absolute", left: 520, top: 470, width: 34, height: 34, borderRadius: 17, background: color.primary, boxShadow: `0 0 30px ${color.primary}`, opacity: fade(frame, 0, 15) }} />
      <div style={{ position: "absolute", left: 500, top: 400, fontFamily: font.sans, fontSize: size.label, color: color.text }}>cat</div>
      <div style={{ position: "absolute", left: 640, top: 450, fontFamily: font.mono, fontSize: 64, color: color.text, opacity: fade(frame, 8, 15) }}>0.21, <span style={{ color: color.secondary }}>−0.73</span>, 0.05, …</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <g style={{ opacity: hover }} transform={`translate(${lerp(1300, 1000, hover)}, ${lerp(300, 480, hover)})`}>
          <circle r={90} stroke={color.text} strokeWidth={8} fill="none" />
          <line x1={64} y1={64} x2={150} y2={150} stroke={color.text} strokeWidth={14} strokeLinecap="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center" }}>
        <OnScreenText text="Is number 2 ‘animal-ness’? Usually not." at={c.when("People often assume")} fontSize={size.heading - 8} />
      </div>
    </Bg>
  );
};

// s08 · The Notebook slides in from the right while the two tire cards shrink into the corner.
const S08: React.FC = () => {
  const frame = useCurrentFrame();
  const ep = useEpisode();
  const c = useCues();
  const scene = ep.script.scenes.find((s) => s.id === "s08")!;
  const out = ep.handson?.panels.find((p) => p.scene === "s08");
  const predict = c.silences.find((s) => s.kind === "predict")!;
  const slide = progress(frame, 0, Math.min(c.firstSpeech, 40));
  const shrink = progress(frame, 0, 40);
  return (
    <Bg>
      <div style={{ position: "absolute", left: lerp(300, 1370, shrink), top: lerp(300, 640, shrink), scale: lerp(1, 0.8, shrink), transformOrigin: "0 0", display: "flex", flexDirection: "column", gap: 24 }}>
        {["How do I fix a flat tire?", "Repairing a punctured bike wheel"].map((t) => (
          <div key={t} style={{ width: 520, padding: "18px 24px", borderRadius: 16, background: color.panel, border: `3px solid ${color.primary}`, fontFamily: font.sans, fontSize: 46, color: color.text }}>{t}</div>
        ))}
      </div>
      <div style={{ translate: `${lerp(1400, 0, slide)}px 0px` }}>
        <Notebook
          lines={scene.code!.lines}
          output={out?.status === "ok" ? out.output ?? [] : ["(run tools/run_handson.py)"]}
          typeFrom={c.firstSpeech}
          typeTo={predict.from - 30}
          highlightTo={predict.from}
          predict
          predictFrom={predict.from}
          predictTo={predict.to}
          width={1240}
          left={90}
          top={90}
          title="Episode 1 · panel 1"
        />
      </div>
    </Bg>
  );
};

export const ep01: EpisodeDefinition = {
  scenes: { s01: S01, s02: S02, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08 },
  keyScene: "s03",
  recapLabels: ["A list of numbers", "Similar meanings, nearby points", "Learned from real text"],
  citations: {
    s02: "Jurafsky & Martin, SLP3, Ch. 5",
    s03: "Jurafsky & Martin, SLP3, Ch. 5",
    s05: ["Harris, 1954", "Firth, 1957"],
    s06: "Nie et al., 2024–25 (survey)",
    s07: "Pilehvar & Camacho-Collados, 2020",
  },
  thumbnailWords: "Meaning = Distance",
};
