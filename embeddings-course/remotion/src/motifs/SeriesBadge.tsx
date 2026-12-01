// Series badge (bible 3.2): series code and episode number, for example "RAG · 07".
// Used by the title sting, the thumbnail corner and the end screen.
import React from "react";
import { color, font, seriesInfo } from "../style";

export const SeriesBadge: React.FC<{ series: string; episode: number; scale?: number; style?: React.CSSProperties }> = ({ series, episode, scale = 1, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14 * scale, padding: `${10 * scale}px ${26 * scale}px`, borderRadius: 999,
    background: color.primary, color: color.background, fontFamily: font.sans, fontWeight: 800, fontSize: 40 * scale, letterSpacing: 1, ...style }}>
    <span>{seriesInfo[series]?.code ?? series.toUpperCase()}</span>
    <span style={{ opacity: 0.55 }}>·</span>
    <span>{String(episode).padStart(2, "0")}</span>
  </div>
);
