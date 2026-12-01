// The Dice (LM guide 3.B): a horizontal bar chart of the most likely next tokens with their
// probabilities. A cutoff line can slide across it; a temperature reshapes the bars; a chosen
// token can glow. Every model in the series is a way of shaping this distribution.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export type DiceToken = { text: string; p: number; color?: string };

export const Dice: React.FC<{
  tokens: DiceToken[];
  /** probability mass or rank cutoff, drawn as a vertical line after token index `cutoff` */
  cutoff?: number;
  cutoffLabel?: string;
  /** temperature applied to the probabilities (1 = unchanged) */
  temperature?: number;
  chosen?: number;
  left?: number;
  top?: number;
  width?: number;
  barH?: number;
  at?: number;
  stagger?: number;
  showP?: boolean;
  title?: string;
  /** bars dimmed below this index ("out" after the cutoff) */
  dimFrom?: number;
  labelW?: number;
}> = ({ labelW: labelW0, tokens, cutoff, cutoffLabel, temperature = 1, chosen, left = 560, top = 260, width = 800, barH = 58, at = 0, stagger = 5, showP = true, title, dimFrom }) => {
  const f = useCurrentFrame();
  const raw = tokens.map((t) => Math.pow(Math.max(t.p, 1e-9), 1 / temperature));
  const z = raw.reduce((a, b) => a + b, 0) / Math.max(1e-9, tokens.reduce((a, t) => a + t.p, 0));
  const ps = raw.map((r) => r / z);
  const maxP = Math.max(...ps, 1e-6);
  const labelW = labelW0 ?? 230;
  const barW = width - labelW - 130;
  const gap = Math.round(barH * 0.38);
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: font.sans }}>
      {title && <div style={{ fontSize: 36, color: color.muted, marginBottom: 18, opacity: fade(f, at, 12) }}>{title}</div>}
      {tokens.map((t, i) => {
        const g = progress(f, at + i * stagger, 18);
        const dim = dimFrom !== undefined && i >= dimFrom;
        const isChosen = chosen === i;
        const c = t.color ?? (isChosen ? color.secondary : color.primary);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", height: barH, marginBottom: gap, opacity: fade(f, at + i * stagger, 10) * (dim ? 0.3 : 1) }}>
            <div style={{ width: labelW, textAlign: "right", paddingRight: 22, fontFamily: font.mono, fontSize: Math.min(38, barH * 0.62), color: isChosen ? color.secondary : color.text, whiteSpace: "pre" }}>{t.text}</div>
            <div style={{ width: lerp(0, barW * (ps[i] / maxP), g), height: barH * 0.72, borderRadius: 8, background: c, boxShadow: isChosen ? `0 0 24px ${color.secondary}aa` : "none" }} />
            {showP && <div style={{ marginLeft: 16, fontFamily: font.mono, fontSize: Math.min(34, barH * 0.56), color: color.muted }}>{ps[i] < 0.01 ? ps[i].toFixed(3) : ps[i].toFixed(2)}</div>}
          </div>
        );
      })}
      {cutoff !== undefined && (
        <div style={{ position: "absolute", left: 0, right: 0, top: (title ? 64 : 0) + cutoff * (barH + gap) - gap / 2 - 2, height: 4, borderRadius: 2, background: color.negative, opacity: fade(f, at + tokens.length * stagger, 12) }}>
          {cutoffLabel && <div style={{ position: "absolute", right: 0, top: 8, fontSize: 30, color: color.negative }}>{cutoffLabel}</div>}
        </div>
      )}
    </div>
  );
};
