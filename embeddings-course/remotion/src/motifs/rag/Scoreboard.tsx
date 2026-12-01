// The Scoreboard (RAG guide 3.B): a row of bars for named metrics, each with a threshold line and ✓ / ✗.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export type Metric = { name: string; value: number; threshold?: number; max?: number; text?: string; lowerIsBetter?: boolean };

export const Scoreboard: React.FC<{ metrics: Metric[]; left?: number; top?: number; width?: number; height?: number; at?: number; stagger?: number; title?: string }> = ({ metrics, left = 160, top = 220, width = 1600, height = 520, at = 0, stagger = 8, title }) => {
  const f = useCurrentFrame();
  const col = width / metrics.length;
  const bw = Math.min(160, col * 0.45);
  return (
    <div style={{ position: "absolute", left, top, width, height: height + 160, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      {title && <div style={{ position: "absolute", left: 0, right: 0, top: -70, textAlign: "center", fontSize: 36, color: color.text }}>{title}</div>}
      {metrics.map((m, i) => {
        const max = m.max ?? 1;
        const p = progress(f, at + i * stagger, 22);
        const h = lerp(0, (Math.min(m.value, max) / max) * height, p);
        const ok = m.threshold === undefined ? undefined : m.lowerIsBetter ? m.value <= m.threshold : m.value >= m.threshold;
        const cx = col * i + col / 2;
        return (
          <React.Fragment key={m.name}>
            <div style={{ position: "absolute", left: cx - bw / 2, top: height - h, width: bw, height: h, borderRadius: "10px 10px 0 0", background: ok === false ? color.negative : color.primary, opacity: 0.9 }} />
            {m.threshold !== undefined && <div style={{ position: "absolute", left: cx - bw / 2 - 20, top: height - (m.threshold / max) * height, width: bw + 40, borderTop: `3px dashed ${color.secondary}`, opacity: fade(f, at + i * stagger, 10) }} />}
            <div style={{ position: "absolute", left: cx - 140, width: 280, top: height - h - 52, textAlign: "center", fontFamily: font.mono, fontSize: 32, color: color.text, opacity: fade(f, at + i * stagger + 14, 10) }}>{m.text ?? m.value.toFixed(2)}{ok !== undefined && <span style={{ color: ok ? color.primary : color.negative, marginLeft: 10 }}>{ok ? "✓" : "✗"}</span>}</div>
            <div style={{ position: "absolute", left: cx - col / 2 + 8, width: col - 16, top: height + 18, textAlign: "center", fontSize: 28, color: color.muted, lineHeight: 1.25 }}>{m.name}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: height, borderTop: `3px solid ${color.panelBorder}` }} />
    </div>
  );
};
