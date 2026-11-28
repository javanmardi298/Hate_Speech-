// The Meaning Map: dark canvas, words as glowing labeled dots (3.2).
// Positions come from data/*.json (real projections of real embeddings).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../lib/anim";
import { color, font, safeArea, size, timing } from "../style";

export type MapPoint = { label: string; x: number; y: number; color?: string };

export const MeaningMap: React.FC<{
  points: MapPoint[];
  highlight?: string[];
  links?: [string, string][];
  at?: number; // frame when points start flying in
  stagger?: number; // frames between points
  grid?: boolean;
  box?: { left: number; top: number; width: number; height: number };
  linkAt?: number;
  children?: React.ReactNode;
}> = ({ points, highlight = [], links = [], at = 0, stagger, grid = true, box = safeArea, linkAt, children }) => {
  const frame = useCurrentFrame();
  const st = stagger ?? Math.round(timing.staggerSec * 30);
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const pad = 0.15;
  const px = (x: number) => box.left + box.width * (pad + (1 - 2 * pad) * ((x - x0) / (x1 - x0 || 1)));
  const py = (y: number) => box.top + box.height * (pad + (1 - 2 * pad) * (1 - (y - y0) / (y1 - y0 || 1)));
  const pos = Object.fromEntries(points.map((p) => [p.label, [px(p.x), py(p.y)]]));
  // Label placement: if two labels would overlap, push the later one down (dots stay exact).
  const labelDy: Record<string, number> = {};
  const placed: [number, number][] = [];
  [...points].sort((a, b) => pos[a.label][1] - pos[b.label][1]).forEach((p) => {
    const [x, y] = pos[p.label];
    let dy = 0;
    while (placed.some(([qx, qy]) => Math.abs(qx - x) < 30 + p.label.length * 20 && Math.abs(qy - (y + dy)) < 46)) dy += 46;
    labelDy[p.label] = dy;
    placed.push([x, y + dy]);
  });
  return (
    <AbsoluteFill>
      {grid && (
        <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: 0.25 * fade(frame, 0, 20) }}>
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={box.left + (box.width * i) / 12} x2={box.left + (box.width * i) / 12} y1={box.top} y2={box.top + box.height} stroke={color.muted} strokeWidth={1} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} y1={box.top + (box.height * i) / 7} y2={box.top + (box.height * i) / 7} x1={box.left} x2={box.left + box.width} stroke={color.muted} strokeWidth={1} />
          ))}
        </svg>
      )}
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {links.map(([a, b], i) => {
          const t = progress(frame, linkAt ?? at, 25);
          const [ax, ay] = pos[a] ?? [0, 0];
          const [bx, by] = pos[b] ?? [0, 0];
          return <line key={i} x1={ax} y1={ay} x2={lerp(ax, bx, t)} y2={lerp(ay, by, t)} stroke={color.secondary} strokeWidth={3} strokeDasharray="10 8" />;
        })}
      </svg>
      {points.map((p, i) => {
        const t = progress(frame, at + i * st, 30);
        const [tx, ty] = pos[p.label];
        const sx = size.width / 2, sy = size.height + 80; // fly in from below centre
        const hot = highlight.includes(p.label);
        const c = p.color ?? color.primary;
        return (
          <div key={p.label} style={{ position: "absolute", left: lerp(sx, tx, t), top: lerp(sy, ty, t), opacity: t }}>
            <div style={{ width: hot ? 26 : 20, height: hot ? 26 : 20, borderRadius: 99, background: c, translate: "-50% -50%", boxShadow: `0 0 ${hot ? 34 : 16}px ${c}` }} />
            {labelDy[p.label] > 0 && <div style={{ position: "absolute", left: 4, top: 4, width: 2, height: labelDy[p.label] - 14, background: color.muted, opacity: 0.6 }} />}
            <div style={{ position: "absolute", left: 22, top: -30 + labelDy[p.label], fontFamily: font.sans, fontSize: size.label, color: color.text, whiteSpace: "nowrap", fontWeight: hot ? 700 : 500 }}>{p.label}</div>
          </div>
        );
      })}
      {children}
    </AbsoluteFill>
  );
};
