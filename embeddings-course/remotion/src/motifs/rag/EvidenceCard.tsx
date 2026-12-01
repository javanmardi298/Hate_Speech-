// The Evidence Card (RAG guide 3.B): a passage card with title, a source chip (id, date, trust) and
// highlighted spans. Optional thread dot on the left edge for citation threads.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../../lib/anim";
import { color, font } from "../../style";

export const EvidenceCard: React.FC<{
  id: string;
  title?: string;
  text?: string;
  meta?: string;
  highlight?: string;
  left: number;
  top: number;
  width?: number;
  at?: number;
  hiAt?: number;
  tone?: "normal" | "good" | "bad" | "warn" | "dim";
  stamp?: string;
  fontSize?: number;
}> = ({ id, title, text, meta, highlight, left, top, width = 520, at = 0, hiAt, tone = "normal", stamp, fontSize = 26 }) => {
  const f = useCurrentFrame();
  const border = { normal: color.panelBorder, good: color.primary, bad: color.negative, warn: color.secondary, dim: color.panelBorder }[tone];
  const hp = hiAt !== undefined ? progress(f, hiAt, 12) : 0;
  const parts = highlight && text && text.includes(highlight) ? text.split(highlight) : null;
  return (
    <div style={{ position: "absolute", left, top, width, padding: "18px 22px", borderRadius: 14, border: `3px solid ${border}`, background: color.panel, fontFamily: font.sans, opacity: fade(f, at, 12) * (tone === "dim" ? 0.45 : 1), transform: `translateY(${(1 - progress(f, at, 12)) * 20}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div style={{ fontSize: fontSize + 2, fontWeight: 700, color: color.text }}>{title ?? id}</div>
        <div style={{ fontFamily: font.mono, fontSize: fontSize - 6, color: color.muted, padding: "3px 10px", borderRadius: 8, border: `2px solid ${color.panelBorder}`, whiteSpace: "nowrap" }}>{meta ?? id}</div>
      </div>
      {text && (
        <div style={{ marginTop: 10, fontSize, lineHeight: 1.35, color: color.muted }}>
          {parts ? <>{parts[0]}<span style={{ color: color.text, background: `rgba(246,173,85,${0.35 * hp})`, borderRadius: 4 }}>{highlight}</span>{parts.slice(1).join(highlight)}</> : text}
        </div>
      )}
      {stamp && <div style={{ position: "absolute", right: -14, top: -18, padding: "4px 12px", borderRadius: 8, background: tone === "bad" ? color.negative : tone === "good" ? color.primary : color.secondary, color: color.background, fontSize: 24, fontWeight: 700 }}>{stamp}</div>}
    </div>
  );
};
