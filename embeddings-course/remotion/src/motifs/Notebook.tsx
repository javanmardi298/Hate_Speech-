// The Notebook: a dark code panel with a soft border. Lines type in one at a time and
// the current line glows; during a predict pause a Predict badge with a countdown ring
// shows; then the real output (data/handson.json) animates in (3.2, 3.10 Step 4).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../lib/anim";
import { color, font, limits, size } from "../style";

const KEYWORDS = /\b(import|from|as|def|return|for|in|if|else|elif|with|lambda|class|not|and|or|None|True|False|print|while|yield)\b/;
const TOKEN = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d[\d_.]*(?:e-?\d+)?\b)|(\b[A-Za-z_]\w*\b)|(\s+)|(.)/g;

const highlightPython = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    const [tok, comment, str, num, word] = m;
    const c = comment ? color.muted : str ? color.secondary : num ? color.tertiary : word && KEYWORDS.test(word) ? color.primary : color.text;
    out.push(<span key={i++} style={{ color: c, fontStyle: comment ? "italic" : undefined }}>{tok}</span>);
  }
  return out;
};

export type NotebookProps = {
  lines: string[];
  output: string[];
  /** frame range over which the lines type in (speech before the first pause) */
  typeFrom: number;
  typeTo: number;
  /** current highlighted line; default: follows typing, then steps through the lines until `highlightTo` */
  highlightLine?: number;
  highlightTo?: number;
  predict: boolean;
  predictFrom?: number;
  predictTo?: number;
  /** frame at which the output appears (default: end of the predict pause or end of typing) */
  outputAt?: number;
  width?: number;
  left?: number;
  top?: number;
  title?: string;
};

export const Notebook: React.FC<NotebookProps> = ({
  lines, output, typeFrom, typeTo, highlightLine, highlightTo, predict, predictFrom = 0, predictTo = 0, outputAt,
  width = 1240, left = 120, top = 110, title,
}) => {
  const frame = useCurrentFrame();
  if (lines.length > limits.codeLines) console.warn(`Notebook panel over ${limits.codeLines} lines`);
  const nonEmpty = lines.map((l, i) => (l.trim() ? i : -1)).filter((i) => i >= 0);
  const per = (typeTo - typeFrom) / Math.max(1, nonEmpty.length);
  const typedAt = (i: number) => typeFrom + Math.max(0, nonEmpty.indexOf(i)) * per;
  // highlighted line: the one being typed, then a slow walk until highlightTo
  let current = highlightLine;
  if (current === undefined) {
    if (frame < typeTo) {
      current = nonEmpty.filter((i) => typedAt(i) <= frame).pop() ?? nonEmpty[0];
    } else if (highlightTo && frame < highlightTo) {
      const k = Math.floor(((frame - typeTo) / (highlightTo - typeTo)) * nonEmpty.length);
      current = nonEmpty[Math.min(nonEmpty.length - 1, k)];
    } else current = -1;
  }
  const outAt = outputAt ?? (predict ? predictTo : typeTo + 10);
  const lineH = size.code * 1.55;
  const ring = predict ? progress(frame, predictFrom, Math.max(1, predictTo - predictFrom), (t) => t) : 0;
  const showBadge = predict && frame >= predictFrom && frame < predictTo + 6;
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: font.mono, opacity: fade(frame, 0, 15) }}>
      <div style={{ background: color.panel, border: `2px solid ${color.panelBorder}`, borderRadius: 22, boxShadow: `0 0 40px ${color.primary}22`, padding: "26px 34px" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[color.negative, color.secondary, color.primary].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c, opacity: 0.7 }} />)}
          {title && <div style={{ marginLeft: 16, color: color.muted, fontFamily: font.sans, fontSize: size.minText }}>{title}</div>}
        </div>
        {lines.map((line, i) => {
          const at = typedAt(i);
          const shown = line.trim() ? Math.round(line.length * progress(frame, at, Math.max(6, per * 0.8), (t) => t)) : 0;
          const visible = !line.trim() ? frame >= at : frame >= at;
          const hot = i === current;
          return (
            <div key={i} style={{ height: lineH, fontSize: size.code, whiteSpace: "pre", color: color.text, opacity: visible ? 1 : 0, background: hot ? `${color.primary}1F` : "transparent", borderRadius: 8, padding: "0 10px", marginLeft: -10, boxShadow: hot ? `inset 4px 0 0 ${color.primary}` : undefined }}>
              {highlightPython(line.slice(0, shown))}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 22, background: "#0B0F18", border: `2px solid ${color.panelBorder}`, borderRadius: 18, padding: "18px 30px", minHeight: lineH, opacity: fade(frame, outAt, 15) }}>
        {output.slice(0, limits.outputLines).map((o, i) => (
          <div key={i} style={{ fontSize: size.code, color: color.primary, whiteSpace: "pre", opacity: progress(frame, outAt + i * 6, 10), translate: `0px ${(1 - progress(frame, outAt + i * 6, 10)) * 10}px` }}>{o}</div>
        ))}
      </div>
      {showBadge && <PredictBadge ring={ring} left={width + 40} top={60} />}
    </div>
  );
};

export const PredictBadge: React.FC<{ ring: number; left: number; top: number }> = ({ ring, left, top }) => {
  const r = 54, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "absolute", left, top, width: 300, textAlign: "center", fontFamily: font.sans }}>
      <svg width={140} height={140} viewBox="0 0 140 140">
        <circle cx={70} cy={70} r={r} stroke={color.panelBorder} strokeWidth={10} fill="none" />
        <circle cx={70} cy={70} r={r} stroke={color.secondary} strokeWidth={10} fill="none" strokeDasharray={c} strokeDashoffset={c * ring} transform="rotate(-90 70 70)" strokeLinecap="round" />
        <text x={70} y={86} textAnchor="middle" fill={color.text} fontSize={44} fontWeight={700}>?</text>
      </svg>
      <div style={{ color: color.secondary, fontSize: size.label, fontWeight: 700, marginTop: 6 }}>Predict</div>
    </div>
  );
};
