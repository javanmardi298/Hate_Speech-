// Episode 2 · From One-Hot to Similarity: Vectors, Dot Products and Cosine
// Every time comes from timing.json through useCues(); no hard-coded frames.
// Choices where a VISUAL line left room (noted for the commit message):
//   s04  after "right angles", three small perpendicular axes (cat, dog, democracy) show the geometry the voice names;
//   s06  three mini arrows show "same way / right angle / opposite" as the voice lists them;
//   s07  before the rotation, arrow a stretches to show "it also grows with length";
//   s09  the notation card moves to the corner and stays there through s10, as the VISUAL line says.
import React from "react";
import katex from "katex";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useCues, useEpisode } from "../lib/episode";
import { fade, inOut, lerp, progress } from "../lib/anim";
import { Arrow, Dial, Notebook, OnScreenText } from "../motifs";
import { color, font, size } from "../style";
import type { EpisodeDefinition } from "./Episode";

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill>{children}</AbsoluteFill>;

// ------------------------------------------------------------------ a small coordinate plane
type Plane = { ox: number; oy: number; unit: number };
const px = (p: Plane, [x, y]: [number, number]): [number, number] => [p.ox + x * p.unit, p.oy - y * p.unit];

const Axes: React.FC<{ plane: Plane; xr: [number, number]; yr: [number, number]; at?: number }> = ({ plane, xr, yr, at = 0 }) => {
  const f = useCurrentFrame();
  const o = fade(f, at, 18);
  const [x0, y0] = px(plane, [xr[0], 0]);
  const [x1] = px(plane, [xr[1], 0]);
  const [, ya] = px(plane, [0, yr[0]]);
  const [, yb] = px(plane, [0, yr[1]]);
  return (
    <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: o }}>
      {Array.from({ length: xr[1] - xr[0] + 1 }, (_, i) => xr[0] + i).map((x) => (
        <line key={`gx${x}`} x1={px(plane, [x, 0])[0]} x2={px(plane, [x, 0])[0]} y1={yb} y2={ya} stroke={color.muted} strokeOpacity={0.18} />
      ))}
      {Array.from({ length: yr[1] - yr[0] + 1 }, (_, i) => yr[0] + i).map((y) => (
        <line key={`gy${y}`} y1={px(plane, [0, y])[1]} y2={px(plane, [0, y])[1]} x1={x0} x2={x1} stroke={color.muted} strokeOpacity={0.18} />
      ))}
      <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={color.muted} strokeWidth={3} />
      <line x1={plane.ox} x2={plane.ox} y1={ya} y2={yb} stroke={color.muted} strokeWidth={3} />
    </svg>
  );
};

const Label: React.FC<{ x: number; y: number; text: string; at: number; c?: string; fs?: number }> = ({ x, y, text, at, c = color.text, fs = size.label }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, fontFamily: font.sans, fontSize: fs, color: c, fontWeight: 600, whiteSpace: "nowrap", opacity: fade(f, at, 15), translate: `0px ${(1 - progress(f, at, 18)) * 10}px` }}>{text}</div>;
};

const Tex: React.FC<{ tex: string; style?: React.CSSProperties }> = ({ tex, style }) => (
  <span style={style} dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false }) }} />
);

// ------------------------------------------------------------------ s01 · vocabulary gets index numbers
const VOCAB: [string, string][] = [["aardvark", "1"], ["aback", "2"], ["abacus", "3"], ["…", ""], ["cat", "9,041"], ["catalog", "9,042"], ["…", ""], ["dog", "11,000"], ["dogma", "11,001"], ["…", ""], ["zebra", "50,000"]];
const S01: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const scroll = interpolate(f, [0, c.cue("k03")], [260, -120], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const hot = (w: string) => (w === "cat" ? f >= c.whenWord('"Cat" is word') : w === "dog" ? f >= c.whenWord('"Dog" is word') : w === "aardvark" ? f >= c.whenWord('"Aardvark"') : false);
  const mistake = progress(f, c.whenWord("made a mistake"), 20);
  return (
    <Scene>
      <div style={{ position: "absolute", left: 640, top: 0, width: 640, translate: `0px ${scroll}px` }}>
        {VOCAB.map(([w, n], i) => (
          <div key={i} style={{ height: 86, display: "flex", alignItems: "center", gap: 40, fontFamily: font.sans, fontSize: 52, opacity: fade(f, i * 3, 12) }}>
            <span style={{ width: 230, textAlign: "right", fontFamily: font.mono, color: hot(w) ? (mistake > 0 ? color.negative : color.secondary) : color.muted, fontWeight: 600 }}>{n}</span>
            <span style={{ color: hot(w) ? color.text : color.muted, fontWeight: hot(w) ? 700 : 400 }}>{w}</span>
          </div>
        ))}
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s03 · the Arrow to (3, 2)
const P3: Plane = { ox: 620, oy: 820, unit: 150 };
const S03: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const grow = c.whenWord("draw it as an arrow");
  const comps = progress(f, c.whenWord("Three to the right"), 30);
  const ld = c.whenWord("length and direction");
  const [tx, ty] = px(P3, [3, 2]);
  const [ax] = px(P3, [3, 0]);
  return (
    <Scene>
      <Axes plane={P3} xr={[0, 5]} yr={[0, 4]} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={P3.ox} y1={P3.oy} x2={lerp(P3.ox, ax, comps)} y2={P3.oy} stroke={color.secondary} strokeWidth={5} strokeDasharray="12 10" />
        <line x1={ax} y1={P3.oy} x2={ax} y2={lerp(P3.oy, ty, progress(f, c.whenWord("two up"), 20))} stroke={color.secondary} strokeWidth={5} strokeDasharray="12 10" />
        <path d={`M ${P3.ox + 110} ${P3.oy} A 110 110 0 0 0 ${P3.ox + 110 * Math.cos(Math.atan2(2, 3))} ${P3.oy - 110 * Math.sin(Math.atan2(2, 3))}`} stroke={color.tertiary} strokeWidth={5} fill="none" opacity={fade(f, ld, 18)} />
      </svg>
      <Arrow from={[P3.ox, P3.oy]} to={[tx, ty]} growAt={grow} />
      <Label x={tx + 20} y={ty - 70} text="(3, 2)" at={grow + 25} />
      <Label x={(P3.ox + tx) / 2 - 150} y={(P3.oy + ty) / 2 - 90} text="length" at={ld} c={color.primary} />
      <Label x={P3.ox + 130} y={P3.oy - 80} text="direction" at={c.whenWord("direction. Hold")} c={color.tertiary} fs={size.minText} />
    </Scene>
  );
};

// ------------------------------------------------------------------ s04 · one-hot: 50,000 slots
const SLOTS = 34;
const Strip: React.FC<{ y: number; lit: number | null; litAt: number; label: string; at: number; c?: string; w?: number; x?: number }> = ({ y, lit, litAt, label, at, c = color.primary, w = 40, x = 260 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: fade(f, at, 15) }}>
      <div style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: SLOTS }, (_, i) => {
          const on = i === lit && f >= litAt;
          return <div key={i} style={{ width: w, height: w * 1.4, borderRadius: 6, border: `2px solid ${on ? c : color.panelBorder}`, background: on ? c : "transparent", boxShadow: on ? `0 0 22px ${c}` : undefined,
            fontFamily: font.mono, fontSize: Math.max(18, w * 0.5), color: on ? color.background : color.muted, display: "flex", alignItems: "center", justifyContent: "center", opacity: i === SLOTS - 2 ? 0.4 : 1 }}>{i === SLOTS - 2 ? "…" : on ? 1 : 0}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: -200, top: w * 0.2, width: 170, textAlign: "right", fontFamily: font.sans, fontSize: size.label, color: color.text, opacity: fade(f, litAt, 15) }}>{label}</div>
    </div>
  );
};

const S04: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const cat = c.whenWord('For "cat"'), dog = c.whenWord('For "dog"');
  const geo = c.whenWord("Geometrically");
  const o = { x: 1180, y: 860 };
  const ax: [string, [number, number], string][] = [["cat", [o.x + 420, o.y], color.primary], ["dog", [o.x, o.y - 420], color.secondary], ["democracy", [o.x - 250, o.y + 150], color.tertiary]];
  const stripsOut = progress(f, geo - 10, 20);
  return (
    <Scene>
      <div style={{ opacity: 1 - 0.75 * stripsOut, translate: `0px ${-120 * stripsOut}px` }}>
        <Label x={260} y={230} text="50,000 slots" at={0} c={color.muted} />
        <Strip y={330} lit={7} litAt={cat} label="cat" at={0} />
        <Strip y={480} lit={21} litAt={dog} label="dog" at={dog - 10} c={color.secondary} />
      </div>
      {ax.map(([name, to, col], i) => (
        <React.Fragment key={name}>
          <Arrow from={[o.x, o.y]} to={to} color={col} growAt={geo + i * 8} />
          <Label x={to[0] + (i === 2 ? -140 : 16)} y={to[1] + (i === 2 ? 10 : -60)} text={name} at={geo + 20 + i * 8} c={col} />
        </React.Fragment>
      ))}
      <Label x={o.x + 30} y={o.y - 90} text="90°" at={geo + 40} c={color.muted} fs={size.minText} />
    </Scene>
  );
};

// ------------------------------------------------------------------ s05 · two on-screen statements
const S05: React.FC = () => {
  const c = useCues();
  return (
    <Scene>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 70 }}>
        <OnScreenText text="Every word equally different." at={0} fontSize={size.heading} />
        <OnScreenText text="50,000 numbers. One is useful." at={c.whenWord("Fifty thousand numbers")} fontSize={size.heading} colorName="secondary" />
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s06 · the dot product
const A: [number, number] = [3, 2];
const B: [number, number] = [1, 2.5];
const P6: Plane = { ox: 220, oy: 820, unit: 130 };
const MiniPair: React.FC<{ x: number; y: number; deg: number; at: number; label: string; c: string }> = ({ x, y, deg, at, label, c }) => {
  const r = 110, t = (deg * Math.PI) / 180;
  return (
    <>
      <Arrow from={[x, y]} to={[x + r, y]} growAt={at} width={5} />
      <Arrow from={[x, y]} to={[x + r * Math.cos(t), y - r * Math.sin(t)]} color={color.secondary} growAt={at + 6} width={5} />
      <Label x={x - 20} y={y + 30} text={label} at={at + 12} c={c} fs={size.label} />
    </>
  );
};
const S06: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const mult = c.whenWord("Multiply the two vectors");
  const add = c.whenWord("add up the results");
  const slide = progress(f, add, 30);
  const k03 = c.cue("k03");
  const oneHot = c.cue("k05");
  const [atx, aty] = px(P6, A), [btx, bty] = px(P6, B);
  return (
    <Scene>
      <Axes plane={P6} xr={[0, 4]} yr={[0, 3]} />
      <Arrow from={[P6.ox, P6.oy]} to={[atx, aty]} label="a" growAt={0} />
      <Arrow from={[P6.ox, P6.oy]} to={[btx, bty]} label="b" color={color.secondary} growAt={8} />
      <div style={{ position: "absolute", left: 900, top: 260, fontFamily: font.mono, fontSize: 54, color: color.text, opacity: 1 - progress(f, k03 - 15, 15) }}>
        {[["3", "1", "3"], ["2", "2.5", "5"]].map(([x, y, p], i) => (
          <div key={i} style={{ opacity: fade(f, mult + i * 12, 15), translate: `0px ${slide * (i === 0 ? 45 : -45)}px`, marginBottom: 30 }}>
            <span style={{ color: color.primary }}>{x}</span> × <span style={{ color: color.secondary }}>{y}</span> = {p}
          </div>
        ))}
        <div style={{ borderTop: `3px solid ${color.muted}`, paddingTop: 20, opacity: fade(f, add + 25, 15) }}>a · b = <b>8</b></div>
      </div>
      <div style={{ opacity: 1 - progress(f, oneHot - 15, 15) }}>
        <MiniPair x={900} y={420} deg={20} at={c.whenWord("point the same way")} label="large +" c={color.primary} />
        <MiniPair x={1220} y={420} deg={90} at={c.whenWord("stand at right angles")} label="0" c={color.muted} />
        <MiniPair x={1540} y={420} deg={180} at={c.whenWord("opposite directions")} label="negative" c={color.negative} />
      </div>
      <div style={{ position: "absolute", left: 880, top: 360 }}>
        <OnScreenText text="Two one-hot vectors: always 0" at={oneHot + 10} fontSize={size.heading - 8} colorName="negative" />
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s07 · cosine: the Dial
const P7: Plane = { ox: 960, oy: 560, unit: 120 };
const S07: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const stretch = progress(f, c.whenWord("It also grows with length"), 30) * (1 - progress(f, c.whenWord("The fix is"), 25));
  const rot = c.cue("k03");
  const same = c.whenWord("one for the same direction");
  const zero = c.whenWord("zero for unrelated");
  const opp = c.whenWord("minus one for opposite");
  const angA = Math.atan2(A[1], A[0]);
  // b starts on a, then rotates to 90° and 180° as the voice reaches each value
  const theta = interpolate(f, [rot, same, zero, opp], [Math.atan2(B[1], B[0]) - angA, 0, Math.PI / 2, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const lenA = Math.hypot(...A) * (1 + stretch);
  const lenB = Math.hypot(...B);
  const aTip = px(P7, [lenA * Math.cos(angA), lenA * Math.sin(angA)]);
  const bAng = angA + theta;
  const bTip = px(P7, [lenB * Math.cos(bAng), lenB * Math.sin(bAng)]);
  return (
    <Scene>
      <Arrow from={[P7.ox, P7.oy]} to={aTip} label="a" growAt={-30} />
      <Arrow from={[P7.ox, P7.oy]} to={bTip} label="b" color={color.secondary} growAt={-30} />
      <Label x={1240} y={180} text="longer → bigger dot product" at={c.whenWord("It also grows with length") + 10} c={color.muted} fs={size.minText} />
      <Dial value={Math.cos(theta)} from={Math.cos(theta)} at={-100} cx={960} cy={960} r={150} label="cos" />
    </Scene>
  );
};

// ------------------------------------------------------------------ s08 · the formula, term by term
const S08: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const t0 = 0, step = Math.max(12, Math.round((c.firstSpeech + 30) / 4));
  const a = `\\color{${color.primary}}{\\mathbf{a}}`, b = `\\color{${color.secondary}}{\\mathbf{b}}`;
  return (
    <Scene>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, fontSize: 96, color: color.text }}>
        <Tex tex={`\\cos(${a}, ${b}) =`} style={{ opacity: fade(f, t0, 15) }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Tex tex={`${a} \\cdot ${b}`} style={{ opacity: fade(f, t0 + step, 15) }} />
          <div style={{ width: 420 * progress(f, t0 + 2 * step, 15), height: 6, background: color.text, margin: "12px 0" }} />
          <Tex tex={`\\lVert ${a} \\rVert \\, \\lVert ${b} \\rVert`} style={{ opacity: fade(f, t0 + 3 * step, 15) }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center" }}>
        <OnScreenText text="Our ruler for the whole series" at={c.whenWord("our ruler")} colorName="primary" />
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s09/s10 · notation card
const NOTATION: [string, string, string][] = [["v", "a word's vector", "a word's vector"], ["d", "dimensions", "number of dimensions"], ["V", "vocabulary size", "capital V"]];
const NotationCard: React.FC<{ corner: number; at?: (cue: string) => number }> = ({ corner, at }) => {
  const f = useCurrentFrame();
  const x = lerp(560, 1340, corner), y = lerp(330, 60, corner), s = lerp(1, 0.62, corner);
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: s, transformOrigin: "0 0", padding: "30px 44px", borderRadius: 22, background: color.panel, border: `2px solid ${color.panelBorder}`, fontFamily: font.sans, fontSize: 58, whiteSpace: "nowrap" }}>
      {NOTATION.map(([sym, label, cue]) => (
        <div key={sym} style={{ display: "flex", gap: 28, alignItems: "baseline", opacity: at ? fade(f, at(cue), 15) : 1, marginBottom: 10 }}>
          <span style={{ fontFamily: "KaTeX_Main, serif", fontStyle: "italic", color: color.primary, width: 60 }}>{sym}</span>
          <span style={{ color: color.text }}>= {label}</span>
        </div>
      ))}
    </div>
  );
};

const S09: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const goal = c.cue("k03");
  const corner = progress(f, goal - 20, 25);
  const dense = progress(f, c.whenWord("short, dense vector"), 25);
  return (
    <Scene>
      <NotationCard corner={corner} at={(cue) => c.whenWord(cue)} />
      <div style={{ opacity: fade(f, goal, 20) }}>
        <Strip y={430} lit={11} litAt={goal} label="one-hot" at={goal} w={30} x={420} />
        <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
          <path d="M 960 560 L 960 650" stroke={color.muted} strokeWidth={5} markerEnd="url(#hd)" opacity={dense} />
          <defs><marker id="hd" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={color.muted} /></marker></defs>
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: font.mono, fontSize: 56, color: color.primary, opacity: dense }}>
          [0.21, −0.73, 0.05, …, 0.40] <span style={{ color: color.muted, fontFamily: font.sans, fontSize: size.label }}> d ≈ 300</span>
        </div>
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s10 · cosine ignores length
const P10: Plane = { ox: 480, oy: 700, unit: 120 };
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const norm = progress(f, c.whenWord("scale every vector to length one"), 40);
  const dir: [number, number] = [Math.cos(0.5), Math.sin(0.5)];
  const lenShort = lerp(2, 2.6, norm) , lenLong = lerp(7, 2.6, norm);
  const tipS = px(P10, [dir[0] * lenShort, dir[1] * lenShort]);
  const tipL = px(P10, [dir[0] * lenLong, dir[1] * lenLong]);
  const unitR = 2.6 * P10.unit;
  const gap = Math.hypot(tipL[0] - tipS[0], tipL[1] - tipS[1]);
  return (
    <Scene>
      <NotationCard corner={1} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <circle cx={P10.ox} cy={P10.oy} r={unitR} stroke={color.muted} strokeWidth={3} strokeDasharray="8 10" fill="none" opacity={fade(f, c.whenWord("scale every vector"), 20)} />
        {gap > 6 && <line x1={tipS[0]} y1={tipS[1]} x2={tipL[0]} y2={tipL[1]} stroke={color.negative} strokeWidth={5} strokeDasharray="12 10" opacity={fade(f, c.whenWord("tips are far apart"), 15)} />}
      </svg>
      <Arrow from={[P10.ox, P10.oy]} to={tipL} color={color.secondary} growAt={0} />
      <Arrow from={[P10.ox, P10.oy]} to={tipS} growAt={10} width={9} />
      <div style={{ position: "absolute", left: 1040, top: 560 }}>
        <OnScreenText text="Cosine ignores length." at={0} fontSize={size.heading} />
      </div>
      <div style={{ position: "absolute", left: 1040, top: 680 }}>
        <OnScreenText text="Distance does not." at={c.whenWord("does care about length")} fontSize={size.label + 6} colorName="negative" />
      </div>
      <div style={{ position: "absolute", left: 1040, top: 780 }}>
        <OnScreenText text="Length one: dot product = cosine" at={c.whenWord("the plain dot product")} fontSize={size.label + 6} colorName="primary" />
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s11 · Notebook panel 1, arrows and Dial beside it
const P11: Plane = { ox: 1480, oy: 560, unit: 80 };
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const ep = useEpisode();
  const c = useCues();
  const scene = ep.script.scenes.find((s) => s.id === "s11")!;
  const out = ep.handson?.panels.find((p) => p.scene === "s11");
  const output = out?.status === "ok" ? out.output ?? [] : ["(run tools/run_handson.py)"];
  const cosVal = parseFloat(output[1] ?? "0.824");
  const typeTo = c.duration - 60;
  const per = (typeTo - c.firstSpeech) / scene.code!.lines.filter((l) => l.trim()).length;
  const aAt = c.firstSpeech + per * 1, bAt = c.firstSpeech + per * 2;
  return (
    <Scene>
      <Notebook lines={scene.code!.lines} output={output} typeFrom={c.firstSpeech} typeTo={typeTo} predict={false} outputAt={typeTo + 6} width={1330} left={40} top={90} title="Episode 2 · panel 1" />
      <Axes plane={P11} xr={[0, 4]} yr={[0, 3]} at={aAt - 10} />
      <Arrow from={[P11.ox, P11.oy]} to={px(P11, A)} label="a" growAt={aAt} />
      <Arrow from={[P11.ox, P11.oy]} to={px(P11, B)} label="b" color={color.secondary} growAt={bAt} />
      <div style={{ opacity: fade(f, typeTo + 6, 15) }}>
        <Dial value={cosVal} at={typeTo + 6} cx={1640} cy={880} r={110} label="cos" />
      </div>
    </Scene>
  );
};

// ------------------------------------------------------------------ s12 · Notebook panel 2, two one-hot strips
const S12: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const scene = ep.script.scenes.find((s) => s.id === "s12")!;
  const out = ep.handson?.panels.find((p) => p.scene === "s12");
  const predict = c.silences.find((s) => s.kind === "predict")!;
  const typeTo = predict.from - 20;
  return (
    <Scene>
      <Notebook lines={scene.code!.lines} output={out?.status === "ok" ? out.output ?? [] : ["(run tools/run_handson.py)"]} typeFrom={c.firstSpeech} typeTo={typeTo}
        highlightTo={predict.from} predict predictFrom={predict.from} predictTo={predict.to} width={1330} left={40} top={90} title="Episode 2 · panel 2" />
      <div style={{ scale: 0.33, transformOrigin: "0 0", position: "absolute", left: 1270, top: 900 }}>
        <Strip y={0} lit={6} litAt={c.firstSpeech + 20} label="cat" at={c.firstSpeech} />
        <Strip y={120} lit={20} litAt={c.firstSpeech + 40} label="dog" at={c.firstSpeech} c={color.secondary} />
      </div>
    </Scene>
  );
};

export const ep02: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12 },
  keyScene: "s07",
  recapLabels: ["Length and direction", "One-hot: all equally unrelated", "Cosine measures the angle"],
  citations: {
    s04: ["Goldberg, 2016", "Zhang et al., d2l 15.1"],
    s05: "Goldberg, 2016",
    s06: "Manning, Raghavan & Schütze, 2008, Ch. 6",
    s07: "Jurafsky & Martin, SLP3, Ch. 5",
    s08: ["Jurafsky & Martin, SLP3, Ch. 5", "Manning et al., 2008, Ch. 6"],
    s10: "Manning et al., 2008, Ch. 6",
  },
  thumbnailWords: "Why Cosine?",
};
