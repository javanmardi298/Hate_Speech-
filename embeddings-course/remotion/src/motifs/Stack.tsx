// The Stack (bible 3.2, shared): a vertical column of layer blocks beside a glowing vertical
// highway (the residual stream). Blocks read from the highway and write back to it.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../lib/anim";
import { color, font } from "../style";

export type StackProps = {
  /** layer labels, bottom to top (or a count) */
  layers: string[] | number;
  /** index of the block that glows (bottom = 0) */
  active?: number;
  /** labels written onto the highway by a layer */
  writes?: { layer: number; label: string; color?: string }[];
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  /** frame at which blocks start lighting (one by one) */
  at?: number;
  stagger?: number;
  highwayLabel?: string;
};

export const Stack: React.FC<StackProps> = ({ layers, active, writes = [], left = 700, top = 140, width = 520, height = 800, at = 0, stagger = 8, highwayLabel = "residual stream" }) => {
  const f = useCurrentFrame();
  const labels = typeof layers === "number" ? Array.from({ length: layers }, (_, i) => `layer ${i + 1}`) : layers;
  const n = labels.length;
  const gap = 16;
  const bh = Math.min(90, (height - gap * (n - 1)) / n);
  const hx = left + width - 60; // highway x
  const blockW = width - 160;
  const yOf = (i: number) => top + height - (i + 1) * bh - i * gap;
  const flow = progress(f, at, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: hx - 9, top, width: 18, height, borderRadius: 9, background: `linear-gradient(0deg, ${color.primary}22, ${color.primary}cc)`,
        boxShadow: `0 0 30px ${color.primary}66`, opacity: fade(f, at, 15), clipPath: `inset(${(1 - flow) * 100}% 0 0 0)` }} />
      <div style={{ position: "absolute", left: hx + 26, top: top + height - 40, fontSize: 30, color: color.primary, opacity: fade(f, at + 10, 15), whiteSpace: "nowrap" }}>{highwayLabel}</div>
      {labels.map((l, i) => {
        const y = yOf(i);
        const on = fade(f, at + i * stagger, 12);
        const glow = active === i;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left, top: y, width: blockW, height: bh, borderRadius: 12, border: `3px solid ${glow ? color.secondary : color.panelBorder}`,
              background: color.panel, boxShadow: glow ? `0 0 26px ${color.secondary}88` : "none", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: Math.min(34, bh * 0.45), color: color.text, opacity: on }}>{l}</div>
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: on }}>
              <line x1={left + blockW} y1={y + bh * 0.7} x2={hx - 12} y2={y + bh * 0.7} stroke={color.muted} strokeWidth={3} />
              <line x1={hx - 12} y1={y + bh * 0.3} x2={left + blockW} y2={y + bh * 0.3} stroke={glow ? color.secondary : color.muted} strokeWidth={3} markerEnd="" />
            </svg>
          </React.Fragment>
        );
      })}
      {writes.map((w, k) => (
        <div key={k} style={{ position: "absolute", left: hx + 26, top: yOf(w.layer) + bh * 0.15, fontSize: 30, color: w.color ?? color.secondary, whiteSpace: "nowrap",
          opacity: fade(f, at + n * stagger + k * 10, 12) }}>← {w.label}</div>
      ))}
    </div>
  );
};
