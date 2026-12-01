// Scene templates: the motifs from 3.2 wrapped as configurable scenes, so an episode file
// is a short, readable spec. Every time is a Cue resolved against timing.json:
//   "phrase"            -> estimated moment the phrase is spoken (useCues().whenWord)
//   { seg: "k03" }      -> start of a segment
//   { after: "phrase", by: 20 } -> 20 frames after the phrase
//   0                   -> scene start (only small literal offsets are used)
import React from "react";
import katex from "katex";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useCues } from "../lib/episode";
import { fade, inOut, lerp, progress } from "../lib/anim";
import { Arrow, Dial, Grid, Library, Loop, MeaningMap, OnScreenText, Window, type MapPoint } from "../motifs";
import type { LoopStep } from "../motifs/Loop";
import { color, font, safeArea, size } from "../style";

export type Cue = string | number | { seg: string; by?: number } | { after: string; by?: number };
type Cues = ReturnType<typeof useCues>;
export const resolve = (c: Cues, cue: Cue | undefined): number => {
  if (cue === undefined) return c.firstSpeech;
  if (typeof cue === "number") return cue;
  if (typeof cue === "string") return c.whenWord(cue);
  if ("seg" in cue) return c.cue(cue.seg) + (cue.by ?? 0);
  return c.whenWord(cue.after) + (cue.by ?? 0);
};
const useAt = () => {
  const c = useCues();
  return { c, at: (q: Cue | undefined) => resolve(c, q) };
};

export type Note = { text: string; at: Cue; color?: keyof typeof color; size?: number };
export const C = color;

/** On-screen strings along the bottom (or a given top), one after another. */
const Notes: React.FC<{ notes?: Note[]; top?: number }> = ({ notes, top = 820 }) => {
  const { at } = useAt();
  if (!notes?.length) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {notes.map((n, i) => <OnScreenText key={i} text={n.text} at={at(n.at)} colorName={n.color ?? "text"} fontSize={n.size ?? size.label + 6} />)}
    </div>
  );
};

const Title: React.FC<{ text?: string; at?: Cue }> = ({ text, at: q }) => {
  const { at } = useAt();
  const f = useCurrentFrame();
  if (!text) return null;
  return <div style={{ position: "absolute", left: safeArea.left, top: safeArea.top, fontFamily: font.sans, fontSize: size.label + 4, color: color.muted, fontWeight: 600, opacity: fade(f, q === undefined ? 0 : at(q), 15) }}>{text}</div>;
};

export const Tex: React.FC<{ tex: string; style?: React.CSSProperties }> = ({ tex, style }) => (
  <span style={style} dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false }) }} />
);

const Chip: React.FC<{ text: string; c?: string; big?: boolean; style?: React.CSSProperties }> = ({ text, c = color.primary, big, style }) => (
  <div style={{ padding: big ? "22px 34px" : "14px 26px", borderRadius: 18, background: color.panel, border: `3px solid ${c}`, boxShadow: `0 0 22px ${c}33`, fontFamily: font.sans, fontSize: big ? size.label + 8 : size.label, color: color.text, whiteSpace: "nowrap", ...style }}>{text}</div>
);

const enter = (f: number, a: number, dy = 18) => ({ opacity: fade(f, a, 16), translate: `0px ${(1 - progress(f, a, 20)) * dy}px` });

// ------------------------------------------------------------------ statement
export const statement = (items: Note[], opts: { title?: string } = {}): React.FC => () => {
  const { at } = useAt();
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 60 }}>
        {items.map((n, i) => <OnScreenText key={i} text={n.text} at={at(n.at)} colorName={n.color ?? (i === 0 ? "text" : "secondary")} fontSize={n.size ?? size.heading} />)}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ labels (chips) in a row, column or grid
export type Item = { text: string; at: Cue; color?: string; dim?: Cue; mark?: Cue };
export const labels = (items: Item[], opts: { layout?: "row" | "column" | "grid"; title?: string; notes?: Note[]; cols?: number; big?: boolean; top?: number } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const layout = opts.layout ?? "row";
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ position: "absolute", left: safeArea.left, right: safeArea.left, top: opts.top ?? (layout === "column" ? 200 : 360), display: layout === "grid" ? "grid" : "flex", gridTemplateColumns: `repeat(${opts.cols ?? 3}, auto)`, flexDirection: layout === "column" ? "column" : "row", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 34 }}>
        {items.map((it, i) => {
          const dim = it.dim !== undefined ? progress(f, at(it.dim), 15) : 0;
          const mark = it.mark !== undefined ? progress(f, at(it.mark), 15) : 0;
          return (
            <div key={i} style={{ ...enter(f, at(it.at)), opacity: fade(f, at(it.at), 16) * (1 - 0.65 * dim), scale: 1 + 0.06 * mark }}>
              <Chip text={it.text} c={mark > 0 ? color.secondary : it.color} big={opts.big} />
            </div>
          );
        })}
      </div>
      <Notes notes={opts.notes} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ pipeline: boxes joined by arrows
export const pipeline = (steps: Item[], opts: { title?: string; notes?: Note[]; top?: number; vertical?: boolean } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ position: "absolute", left: 0, right: 0, top: opts.top ?? 400, display: "flex", flexDirection: opts.vertical ? "column" : "row", alignItems: "center", justifyContent: "center", gap: 0 }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            {i > 0 && (
              <div style={{ width: opts.vertical ? 6 : 90 * progress(f, at(s.at) - 8, 12), height: opts.vertical ? 50 * progress(f, at(s.at) - 8, 12) : 6, background: color.muted, margin: opts.vertical ? "8px 0" : "0 10px", borderRadius: 3 }} />
            )}
            <div style={enter(f, at(s.at), 0)}>
              <Chip text={s.text} c={s.mark !== undefined && f >= at(s.mark) ? color.secondary : s.color} big />
            </div>
          </React.Fragment>
        ))}
      </div>
      <Notes notes={opts.notes} top={opts.vertical ? 900 : 700} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ tokens with a sliding window and highlights
export const tokens = (toks: string[], opts: { window?: { size: number; start: number; moves?: { at: Cue; start: number }[]; at?: Cue }; center?: number; highlights?: { index: number; at: Cue; color?: string; label?: string }[]; title?: string; notes?: Note[]; top?: number } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const top = opts.top ?? 420;
  const tokenW = Math.min(200, 1700 / toks.length);
  const left0 = (size.width - tokenW * toks.length) / 2;
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ opacity: fade(f, 0, 15) }}>
        {opts.window && f >= at(opts.window.at ?? 0) ? (
          <Window tokens={toks} start={opts.window.start} size={opts.window.size} center={opts.center} top={top}
            moves={(opts.window.moves ?? []).map((m) => ({ at: at(m.at), start: m.start }))} />
        ) : (
          <div style={{ position: "absolute", left: 0, top, width: size.width }}>
            {toks.map((t, i) => <div key={i} style={{ position: "absolute", left: left0 + i * tokenW, width: tokenW, top: 30, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: color.text }}>{t}</div>)}
          </div>
        )}
      </div>
      {(opts.highlights ?? []).map((h, i) => {
        const a = at(h.at);
        return (
          <div key={i} style={{ position: "absolute", left: left0 + h.index * tokenW, width: tokenW, top: top + 100, textAlign: "center", opacity: fade(f, a, 15) }}>
            <div style={{ height: 8, margin: "0 18px", borderRadius: 4, background: h.color ?? color.secondary, boxShadow: `0 0 16px ${h.color ?? color.secondary}` }} />
            {h.label && <div style={{ marginTop: 14, fontFamily: font.sans, fontSize: size.minText, color: h.color ?? color.secondary, whiteSpace: "nowrap" }}>{h.label}</div>}
          </div>
        );
      })}
      <Notes notes={opts.notes} top={top + 260} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ grid (matrix of values)
export const grid = (rows: string[], cols: string[], values: number[][], opts: { at?: Cue; highlights?: { cells: [number, number][]; at: Cue }[]; fill?: string; title?: string; notes?: Note[]; cell?: number; showValues?: boolean; top?: number; notesTop?: number } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const hl = (opts.highlights ?? []).filter((h) => f >= at(h.at)).flatMap((h) => h.cells);
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <Grid rows={rows} cols={cols} values={values} at={at(opts.at ?? 0)} highlight={hl} fill={opts.fill} cell={opts.cell ?? 110} showValues={opts.showValues ?? true} top={opts.top ?? 230} />
      <Notes notes={opts.notes} top={opts.notesTop ?? 780} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ meaning map with hand-placed or real points
export const map = (points: MapPoint[], opts: { at?: Cue; highlights?: { labels: string[]; at: Cue }[]; links?: { pair: [string, string]; at: Cue }[]; title?: string; notes?: Note[]; box?: { left: number; top: number; width: number; height: number } } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const hl = (opts.highlights ?? []).filter((h) => f >= at(h.at)).flatMap((h) => h.labels);
  const links = (opts.links ?? []).filter((l) => f >= at(l.at));
  const linkAt = opts.links?.length ? Math.min(...opts.links.map((l) => at(l.at))) : undefined;
  return (
    <AbsoluteFill>
      <MeaningMap points={points} at={at(opts.at ?? 0)} highlight={hl} links={links.map((l) => l.pair)} linkAt={linkAt} box={opts.box} />
      <Title text={opts.title} />
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ bar chart
export const bars = (items: { label: string; value: number; at?: Cue; color?: string; text?: string }[], opts: { title?: string; max?: number; at?: Cue; notes?: Note[]; unit?: string; horizontal?: boolean } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const max = opts.max ?? Math.max(...items.map((i) => Math.abs(i.value)));
  const W = 1500, H = 440, x0 = (size.width - W) / 2, y0 = 690;
  const bw = Math.min(180, (W / items.length) * 0.6);
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={x0} x2={x0 + W} y1={y0} y2={y0} stroke={color.muted} strokeWidth={3} opacity={fade(f, 0, 15)} />
      </svg>
      {items.map((it, i) => {
        const a = at(it.at ?? opts.at ?? 0);
        const t = progress(f, a, 25);
        const h = (Math.abs(it.value) / max) * H * t;
        const cx = x0 + (W / items.length) * (i + 0.5);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: cx - bw / 2, top: y0 - h, width: bw, height: h, borderRadius: "10px 10px 0 0", background: it.color ?? color.primary, opacity: 0.9 }} />
            <div style={{ position: "absolute", left: cx - 160, width: 320, top: y0 + 16, textAlign: "center", fontFamily: font.sans, fontSize: size.minText, color: color.text, opacity: fade(f, a, 15) }}>{it.label}</div>
            <div style={{ position: "absolute", left: cx - 160, width: 320, top: y0 - h - 56, textAlign: "center", fontFamily: font.mono, fontSize: size.minText, color: color.text, fontWeight: 600, opacity: fade(f, a + 15, 12) }}>{it.text ?? `${it.value}${opts.unit ?? ""}`}</div>
          </React.Fragment>
        );
      })}
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ vectors on a plane
export const vectors = (arrows: { to: [number, number]; from?: [number, number]; label?: string; color?: string; at: Cue }[], opts: { unit?: number; origin?: [number, number]; xr?: [number, number]; yr?: [number, number]; title?: string; notes?: Note[]; grid?: boolean; dial?: { value: number; at: Cue; label?: string } } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const u = opts.unit ?? 120;
  const [ox, oy] = opts.origin ?? [760, 640];
  const P = ([x, y]: [number, number]): [number, number] => [ox + x * u, oy - y * u];
  const xr = opts.xr ?? [-1, 5], yr = opts.yr ?? [-1, 4];
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      {opts.grid !== false && (
        <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: fade(f, 0, 15) }}>
          {Array.from({ length: xr[1] - xr[0] + 1 }, (_, i) => xr[0] + i).map((x) => <line key={`x${x}`} x1={P([x, 0])[0]} x2={P([x, 0])[0]} y1={P([0, yr[0]])[1]} y2={P([0, yr[1]])[1]} stroke={color.muted} strokeOpacity={x === 0 ? 0.8 : 0.15} strokeWidth={x === 0 ? 3 : 1} />)}
          {Array.from({ length: yr[1] - yr[0] + 1 }, (_, i) => yr[0] + i).map((y) => <line key={`y${y}`} y1={P([0, y])[1]} y2={P([0, y])[1]} x1={P([xr[0], 0])[0]} x2={P([xr[1], 0])[0]} stroke={color.muted} strokeOpacity={y === 0 ? 0.8 : 0.15} strokeWidth={y === 0 ? 3 : 1} />)}
        </svg>
      )}
      {arrows.map((a, i) => <Arrow key={i} from={P(a.from ?? [0, 0])} to={P(a.to)} color={a.color ?? (i % 2 ? color.secondary : color.primary)} label={a.label} growAt={at(a.at)} />)}
      {opts.dial && f >= at(opts.dial.at) - 5 && <Dial value={opts.dial.value} at={at(opts.dial.at)} cx={1560} cy={860} r={130} label={opts.dial.label ?? "cos"} />}
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ formula, term by term
export const formula = (terms: { tex: string; at: Cue; color?: string }[], opts: { notes?: Note[]; fontSize?: number; title?: string; parts?: { tex: string; label: string; at: Cue; color?: string }[] } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontSize: opts.fontSize ?? 84, color: color.text }}>
        {terms.map((t, i) => <span key={i} style={{ color: t.color ?? color.text, opacity: fade(f, at(t.at), 15), translate: `0px ${(1 - progress(f, at(t.at), 18)) * 14}px` }}><Tex tex={t.tex} /></span>)}
      </div>
      {opts.parts && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 70 }}>
          {opts.parts.map((p, i) => (
            <div key={i} style={{ textAlign: "center", ...enter(f, at(p.at)) }}>
              <div style={{ fontSize: 54, color: p.color ?? color.primary }}><Tex tex={p.tex} /></div>
              <div style={{ fontFamily: font.sans, fontSize: size.minText, color: color.text, marginTop: 10 }}>{p.label}</div>
            </div>
          ))}
        </div>
      )}
      <Notes notes={opts.notes} top={860} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ the Loop
export const loop = (steps: { step: LoopStep; at: Cue }[], opts: { notes?: Note[]; title?: string } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const active = [...steps].reverse().find((s) => f >= at(s.at))?.step ?? steps[0].step;
  return (
    <AbsoluteFill style={{ opacity: fade(f, 0, 15) }}>
      <Title text={opts.title} />
      <Loop step={active} cy={480} r={230} />
      <Notes notes={opts.notes} top={880} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ the Library
export const library = (cards: string[], opts: { at?: Cue; highlights?: { indexes: number[]; at: Cue }[]; query?: { text: string; at: Cue }; notes?: Note[]; title?: string; perShelf?: number } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const live = (opts.highlights ?? []).filter((h) => f >= at(h.at));
  const last = live[live.length - 1];
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ translate: "0px 10px" }}>
        <Library cards={cards} at={at(opts.at ?? 0)} highlight={last?.indexes ?? []} highlightAt={last ? at(last.at) : 0} perShelf={opts.perShelf ?? 5} />
      </div>
      {opts.query && <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", ...enter(f, at(opts.query.at)) }}><Chip text={opts.query.text} c={color.secondary} big /></div>}
      <Notes notes={opts.notes} top={790} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ timeline
export const timeline = (events: { year: string; label: string; at: Cue }[], opts: { title?: string; notes?: Note[] } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const y = 520, x0 = safeArea.left + 80, x1 = safeArea.left + safeArea.width - 80;
  const xOf = (i: number) => (events.length === 1 ? (x0 + x1) / 2 : x0 + (i * (x1 - x0)) / (events.length - 1));
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={x0 - 60} y1={y} x2={lerp(x0 - 60, x1 + 60, progress(f, 0, 40))} y2={y} stroke={color.muted} strokeWidth={4} />
        {events.map((e, i) => <circle key={i} cx={xOf(i)} cy={y} r={lerp(6, 16, progress(f, at(e.at), 15))} fill={f >= at(e.at) ? color.primary : color.muted} />)}
      </svg>
      {events.map((e, i) => (
        <div key={i} style={{ position: "absolute", left: xOf(i) - 160, width: 320, top: i % 2 ? y + 40 : y - 160, textAlign: "center", fontFamily: font.sans, ...enter(f, at(e.at), i % 2 ? -14 : 14) }}>
          <div style={{ color: color.primary, fontSize: size.label + 4, fontWeight: 700 }}>{e.year}</div>
          <div style={{ color: color.text, fontSize: size.minText, lineHeight: 1.2 }}>{e.label}</div>
        </div>
      ))}
      <Notes notes={opts.notes} top={860} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ two columns, compared
export const compare = (left: { title: string; items: Item[]; color?: string; at?: Cue }, right: { title: string; items: Item[]; color?: string; at?: Cue }, opts: { notes?: Note[]; vs?: string } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const col = (side: typeof left, x: number, def: string) => (
    <div style={{ position: "absolute", left: x, top: 200, width: 760, fontFamily: font.sans }}>
      <div style={{ fontSize: size.heading - 6, fontWeight: 700, color: side.color ?? def, ...enter(f, at(side.at ?? side.items[0]?.at ?? 0)) }}>{side.title}</div>
      <div style={{ height: 4, width: 200 * progress(f, at(side.at ?? side.items[0]?.at ?? 0), 20), background: side.color ?? def, margin: "18px 0 30px", borderRadius: 2 }} />
      {side.items.map((it, i) => (
        <div key={i} style={{ fontSize: size.label + 2, color: color.text, marginBottom: 26, display: "flex", gap: 18, ...enter(f, at(it.at)) }}>
          <span style={{ color: it.color ?? side.color ?? def }}>●</span><span>{it.text}</span>
        </div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      {col(left, 150, color.primary)}
      {col(right, 1010, color.secondary)}
      <div style={{ position: "absolute", left: 958, top: 210, width: 4, height: 560 * progress(f, 0, 30), background: color.panelBorder }} />
      {opts.vs && <div style={{ position: "absolute", left: 900, top: 120, width: 120, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: color.muted }}>{opts.vs}</div>}
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ layered network (neural nets, encoders)
export const network = (layers: { label: string; nodes: number; at: Cue; color?: string; names?: string[] }[], opts: { edgesAt?: Cue[]; highlight?: { layer: number; node: number; at: Cue }[]; notes?: Note[]; title?: string; flowAt?: Cue } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const W = 1500, x0 = (size.width - W) / 2, top = 200, H = 520;
  const lx = (i: number) => x0 + (layers.length === 1 ? W / 2 : (i * W) / (layers.length - 1));
  const ny = (n: number, k: number) => top + (n === 1 ? H / 2 : (k * H) / (n - 1));
  const flow = opts.flowAt !== undefined ? (f - at(opts.flowAt)) / 30 : -1;
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {layers.slice(1).map((L, i) => {
          const P = layers[i];
          const a = at(opts.edgesAt?.[i] ?? L.at);
          return Array.from({ length: P.nodes }).flatMap((_, p) => Array.from({ length: L.nodes }).map((__, q) => (
            <line key={`${i}-${p}-${q}`} x1={lx(i)} y1={ny(P.nodes, p)} x2={lx(i + 1)} y2={ny(L.nodes, q)} stroke={color.muted}
              strokeOpacity={0.25 * progress(f, a, 20) + (flow > 0 && Math.abs((flow % layers.length) - (i + 0.5)) < 0.5 ? 0.35 : 0)} strokeWidth={2} />
          )));
        })}
        {layers.map((L, i) => Array.from({ length: L.nodes }).map((_, k) => {
          const hot = (opts.highlight ?? []).some((h) => h.layer === i && h.node === k && f >= at(h.at));
          return <circle key={`${i}-${k}`} cx={lx(i)} cy={ny(L.nodes, k)} r={hot ? 22 : 16} fill={hot ? color.secondary : L.color ?? color.primary} opacity={progress(f, at(L.at) + k * 2, 12)} />;
        }))}
      </svg>
      {layers.map((L, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: lx(i) - 170, width: 340, top: top + H + 40, textAlign: "center", fontFamily: font.sans, fontSize: size.minText, color: color.text, ...enter(f, at(L.at)) }}>{L.label}</div>
          {L.names?.map((nm, k) => <div key={k} style={{ position: "absolute", left: lx(i) - 230, width: 200, top: ny(L.nodes, k) - 22, textAlign: "right", fontFamily: font.sans, fontSize: size.minText, color: color.muted, opacity: fade(f, at(L.at), 15) }}>{nm}</div>)}
        </React.Fragment>
      ))}
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ matrix blocks (X = U Σ Vᵀ, shapes, tables)
export const blocks = (items: { label: string; w: number; h: number; at: Cue; color?: string; sub?: string; op?: string }[], opts: { notes?: Note[]; title?: string; shrinkAt?: { index: number; w: number; h: number; at: Cue }[] } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, height: 520, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
        {items.map((b, i) => {
          const sh = (opts.shrinkAt ?? []).find((s) => s.index === i);
          const t = sh ? progress(f, at(sh.at), 30) : 0;
          const w = lerp(b.w, sh?.w ?? b.w, t), h = lerp(b.h, sh?.h ?? b.h, t);
          return (
            <React.Fragment key={i}>
              {b.op && <div style={{ fontFamily: font.sans, fontSize: 70, color: color.muted, opacity: fade(f, at(b.at), 15) }}>{b.op}</div>}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, ...enter(f, at(b.at), 24) }}>
                <div style={{ width: w, height: h, borderRadius: 14, border: `3px solid ${b.color ?? color.primary}`, background: `${b.color ?? color.primary}22`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font.sans, fontSize: size.label + 8, color: color.text, fontWeight: 700 }}>{b.label}</div>
                {b.sub && <div style={{ fontFamily: font.sans, fontSize: size.minText, color: color.muted, whiteSpace: "nowrap" }}>{b.sub}</div>}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <Notes notes={opts.notes} top={860} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ graph of nodes with a path (HNSW, trees, hierarchies)
export const graph = (nodes: { id: string; x: number; y: number; label?: string; at?: Cue; color?: string }[], edges: { a: string; b: string; at?: Cue }[], opts: { path?: { ids: string[]; at: Cue; step?: number }; notes?: Note[]; title?: string; layers?: { y: number; label: string; at: Cue }[] } = {}): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const pathStart = opts.path ? at(opts.path.at) : 0;
  const step = opts.path?.step ?? 18;
  const onPath = (id: string) => opts.path && opts.path.ids.indexOf(id) >= 0 && f >= pathStart + opts.path.ids.indexOf(id) * step;
  return (
    <AbsoluteFill>
      <Title text={opts.title} />
      {(opts.layers ?? []).map((L, i) => <div key={i} style={{ position: "absolute", left: safeArea.left, top: L.y - 24, fontFamily: font.sans, fontSize: size.minText, color: color.muted, opacity: fade(f, at(L.at), 15) }}>{L.label}</div>)}
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {edges.map((e, i) => {
          const A = pos[e.a], B = pos[e.b];
          const t = progress(f, at(e.at ?? A.at ?? 0), 15);
          const hot = opts.path && (() => { const k = opts.path!.ids.indexOf(e.a); return k >= 0 && opts.path!.ids[k + 1] === e.b && f >= pathStart + (k + 1) * step; })();
          return <line key={i} x1={A.x} y1={A.y} x2={lerp(A.x, B.x, t)} y2={lerp(A.y, B.y, t)} stroke={hot ? color.secondary : color.muted} strokeWidth={hot ? 6 : 2.5} strokeOpacity={hot ? 1 : 0.45} />;
        })}
        {nodes.map((n) => <circle key={n.id} cx={n.x} cy={n.y} r={onPath(n.id) ? 18 : 13} fill={onPath(n.id) ? color.secondary : n.color ?? color.primary} opacity={progress(f, at(n.at ?? 0), 12)} />)}
      </svg>
      {nodes.filter((n) => n.label).map((n) => <div key={n.id} style={{ position: "absolute", left: n.x + 20, top: n.y - 52, fontFamily: font.sans, fontSize: size.minText, color: color.text, opacity: fade(f, at(n.at ?? 0), 15) }}>{n.label}</div>)}
      <Notes notes={opts.notes} top={830} />
    </AbsoluteFill>
  );
};

/** Several templates in one scene, drawn in order (e.g. a grid plus notes, a map plus labels). */
export const layer = (...parts: React.FC[]): React.FC => () => (
  <AbsoluteFill>{parts.map((P, i) => <AbsoluteFill key={i}><P /></AbsoluteFill>)}</AbsoluteFill>
);

/** A free-form element that appears at a cue: for the occasional custom picture. */
export const custom = (render: (f: number, at: (q: Cue) => number) => React.ReactNode): React.FC => () => {
  const f = useCurrentFrame();
  const { at } = useAt();
  return <AbsoluteFill>{render(f, at)}</AbsoluteFill>;
};

export { interpolate, inOut, progress, fade, lerp };

// ------------------------------------------------------------------ Notebook panel with something beside it
import { useEpisode as _useEpisode, useScene as _useScene } from "../lib/episode";
import { Notebook as _Notebook } from "../motifs";
/** The default Notebook (code + real output from handson.json), narrower, with a side picture. */
export const notebookWith = (Side: React.FC, opts: { width?: number } = {}): React.FC => () => {
  const ep = _useEpisode();
  const scene = _useScene();
  const c = useCues();
  const out = ep.handson?.panels.find((p) => p.scene === scene.id);
  const firstPause = c.silences.find((s) => s.kind === "pause" || s.kind === "predict");
  const predict = c.silences.find((s) => s.kind === "predict");
  const typeTo = Math.max(c.firstSpeech + 30, (firstPause?.from ?? c.duration - 15) - 6);
  return (
    <AbsoluteFill>
      <_Notebook lines={scene.code?.lines ?? []} output={out?.status === "ok" ? out.output ?? [] : []} typeFrom={c.firstSpeech} typeTo={typeTo}
        highlightTo={predict?.from} predict={Boolean(predict)} predictFrom={predict?.from} predictTo={predict?.to}
        width={opts.width ?? 1150} left={40} top={100} title={`${ep.series === "emb" ? "Episode" : ep.series.toUpperCase()} ${ep.script.episode} · panel ${scene.panel}`} />
      <Side />
    </AbsoluteFill>
  );
};
