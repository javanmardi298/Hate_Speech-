// The Scaling Plot (LM guide 3.B): log-log axes with loss against compute (or parameters, or
// tokens), points for training runs and a fitted frontier line.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../../lib/anim";
import { color, font } from "../../style";

export type ScalePoint = { x: number; y: number; color?: string; label?: string };

export const ScalingPlot: React.FC<{
  points?: ScalePoint[];
  /** frontier: y = a * x^-b (in data units), drawn from xMin to xMax */
  fit?: { a: number; b: number; floor?: number; color?: string; label?: string; at?: number };
  lines?: { pts: [number, number][]; color?: string; label?: string; at?: number; dashed?: boolean }[];
  axes: { x: string; y: string; xMin: number; xMax: number; yMin: number; yMax: number; logY?: boolean };
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  at?: number;
  stagger?: number;
}> = ({ points = [], fit, lines = [], axes, left = 260, top = 140, width = 1400, height = 760, at = 0, stagger = 3 }) => {
  const f = useCurrentFrame();
  const lx = (v: number) => (Math.log10(v) - Math.log10(axes.xMin)) / (Math.log10(axes.xMax) - Math.log10(axes.xMin));
  const ly = (v: number) => (axes.logY !== false ? (Math.log10(v) - Math.log10(axes.yMin)) / (Math.log10(axes.yMax) - Math.log10(axes.yMin)) : (v - axes.yMin) / (axes.yMax - axes.yMin));
  const X = (v: number) => left + lx(v) * width;
  const Y = (v: number) => top + height - ly(v) * height;
  const fitPts: string[] = [];
  if (fit) for (let k = 0; k <= 60; k++) {
    const x = axes.xMin * Math.pow(axes.xMax / axes.xMin, k / 60);
    const y = fit.a * Math.pow(x, -fit.b) + (fit.floor ?? 0);
    if (y >= axes.yMin && y <= axes.yMax) fitPts.push(`${X(x)},${Y(y)}`);
  }
  const draw = (a: number | undefined) => progress(f, a ?? at + 20, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at, 15) }}>
        <line x1={left} y1={top + height} x2={left + width} y2={top + height} stroke={color.muted} strokeWidth={3} />
        <line x1={left} y1={top} x2={left} y2={top + height} stroke={color.muted} strokeWidth={3} />
        {fit && fitPts.length > 1 && <polyline points={fitPts.join(" ")} fill="none" stroke={fit.color ?? color.secondary} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw(fit.at)} />}
        {lines.map((l, i) => <polyline key={i} points={l.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")} fill="none" stroke={l.color ?? color.tertiary} strokeWidth={4} strokeDasharray={l.dashed ? "12 10" : undefined}
          opacity={draw(l.at)} />)}
        {points.map((p, i) => <circle key={i} cx={X(p.x)} cy={Y(p.y)} r={11} fill={p.color ?? color.primary} opacity={fade(f, at + 10 + i * stagger, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: left + width - 600, width: 600, textAlign: "right", top: top + height + 18, fontSize: 34, color: color.muted, opacity: fade(f, at, 15) }}>{axes.x} (log scale) →</div>
      <div style={{ position: "absolute", left: left - 10, top: top - 56, fontSize: 34, color: color.muted, opacity: fade(f, at, 15) }}>↑ {axes.y}</div>
      {points.filter((p) => p.label).map((p, i) => <div key={i} style={{ position: "absolute", left: X(p.x) + 18, top: Y(p.y) - 22, fontSize: 30, color: p.color ?? color.text, whiteSpace: "nowrap", opacity: fade(f, at + 20, 12) }}>{p.label}</div>)}
      {fit?.label && fitPts.length > 1 && <div style={{ position: "absolute", left: left + width * 0.62, top: Y(fit.a * Math.pow(axes.xMin * Math.pow(axes.xMax / axes.xMin, 0.62), -fit.b) + (fit.floor ?? 0)) - 64, fontSize: 32, color: fit.color ?? color.secondary, opacity: draw(fit.at) }}>{fit.label}</div>}
      {lines.filter((l) => l.label).map((l, i) => { const [x, y] = l.pts[l.pts.length - 1]; return <div key={i} style={{ position: "absolute", left: X(x) - 320, width: 300, textAlign: "right", top: Y(y) - 50, fontSize: 30, color: l.color ?? color.tertiary, opacity: draw(l.at) }}>{l.label}</div>; })}
    </div>
  );
};
