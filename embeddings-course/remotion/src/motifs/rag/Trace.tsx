// The Trace (RAG guide 3.B): a waterfall of horizontal spans with durations and nesting.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export type Span = { name: string; start: number; end: number; depth?: number; color?: string; at?: number; label?: string; bad?: boolean };

export const Trace: React.FC<{ spans: Span[]; total?: number; left?: number; top?: number; width?: number; rowH?: number; at?: number; stagger?: number; unit?: string; title?: string }> = ({ spans, total, left = 160, top = 220, width = 1600, rowH = 84, at = 0, stagger = 8, unit = "ms", title }) => {
  const f = useCurrentFrame();
  const T = total ?? Math.max(...spans.map((s) => s.end));
  const nameW = 380;
  const W = width - nameW - 160;
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      {title && <div style={{ fontSize: 32, color: color.muted, marginBottom: 20 }}>{title}</div>}
      {spans.map((s, i) => {
        const a = s.at ?? at + i * stagger;
        const p = progress(f, a, 16);
        return (
          <div key={i} style={{ position: "relative", height: rowH, opacity: fade(f, a, 10) }}>
            <div style={{ position: "absolute", left: (s.depth ?? 0) * 30, top: rowH / 2 - 20, fontSize: 30, color: color.text }}>{s.name}</div>
            <div style={{ position: "absolute", left: nameW + (s.start / T) * W, top: rowH / 2 - 22, width: lerp(0, Math.max(6, ((s.end - s.start) / T) * W), p), height: 44, borderRadius: 8, background: s.bad ? color.negative : s.color ?? [color.primary, color.secondary, color.tertiary][(s.depth ?? 0) % 3] }} />
            <div style={{ position: "absolute", left: nameW + (s.end / T) * W + 14, top: rowH / 2 - 18, fontFamily: font.mono, fontSize: 26, color: color.muted, opacity: fade(f, a + 14, 8) }}>{s.label ?? `${Math.round(s.end - s.start)} ${unit}`}</div>
          </div>
        );
      })}
    </div>
  );
};
