// The Context Window (RAG guide 3.B): a tall rectangle (the prompt) that fills with cards from top to
// bottom, a token-budget meter on its side and an optional faint attention curve.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export const ContextWindow: React.FC<{
  cards: { label: string; at: number; tone?: "normal" | "good" | "bad" | "dim" }[];
  budget?: number;
  used?: number;
  usedAt?: number;
  curve?: number;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  at?: number;
  title?: string;
}> = ({ cards, budget, used, usedAt = 0, curve, left = 700, top = 140, width = 520, height = 800, at = 0, title = "prompt" }) => {
  const f = useCurrentFrame();
  const ch = Math.min(110, (height - 40) / Math.max(1, cards.length) - 14);
  const u = used !== undefined && budget ? (used / budget) * progress(f, usedAt, 25) : 0;
  return (
    <div style={{ position: "absolute", left, top, width: width + 90, height, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width, height, borderRadius: 18, border: `3px solid ${color.panelBorder}`, background: `${color.panel}cc` }} />
      <div style={{ position: "absolute", left: 18, top: -46, fontSize: 28, color: color.muted }}>{title}</div>
      {cards.map((c, i) => (
        <div key={i} style={{ position: "absolute", left: 20, top: 20 + i * (ch + 14), width: width - 40, height: ch, borderRadius: 12, border: `2px solid ${c.tone === "good" ? color.primary : c.tone === "bad" ? color.negative : color.panelBorder}`, background: c.tone === "good" ? `${color.primary}22` : color.background, display: "flex", alignItems: "center", paddingLeft: 18, fontSize: Math.min(28, ch * 0.42), color: c.tone === "dim" ? color.muted : color.text, opacity: fade(f, c.at, 10) * (c.tone === "dim" ? 0.5 : 1), transform: `translateY(${(1 - progress(f, c.at, 10)) * -30}px)` }}>{c.label}</div>
      ))}
      {curve !== undefined && (
        <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, opacity: 0.85 }}>
          <path d={`M ${width - 30} 30 Q ${width - 30 - 260} ${height / 2} ${width - 30} ${height - 30}`} fill="none" stroke={color.secondary} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, curve, 40)} />
        </svg>
      )}
      {budget !== undefined && (
        <>
          <div style={{ position: "absolute", left: width + 30, top: 0, width: 34, height, borderRadius: 10, border: `2px solid ${color.panelBorder}` }} />
          <div style={{ position: "absolute", left: width + 32, top: height - 2 - lerp(0, height - 4, Math.min(1, u)), width: 30, height: lerp(0, height - 4, Math.min(1, u)), borderRadius: 8, background: u > 0.9 ? color.negative : color.primary }} />
          <div style={{ position: "absolute", left: width + 6, top: height + 10, width: 90, textAlign: "center", fontSize: 22, color: color.muted }}>budget</div>
        </>
      )}
    </div>
  );
};
