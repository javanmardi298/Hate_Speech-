// All sources again at the end of the episode (owner rule): visual only, one line per source.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fade, progress } from "../lib/anim";
import { color, font, safeArea, size } from "../style";

/** "Harris, Z. (1954). Distributional Structure. *Word* 10(2–3). [doi…](…)" -> plain text */
export const plainSource = (s: string) =>
  s.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, "").replace(/[*`]/g, "").replace(/\s+\.\s*$/, "").replace(/\s{2,}/g, " ").trim().replace(/[.,;:]$/, "");

export const SourcesCard: React.FC<{ sources: string[] }> = ({ sources }) => {
  const f = useCurrentFrame();
  const items = sources.map(plainSource);
  const two = items.length > 6;
  const fs = items.length > 10 ? size.minText - 4 : size.minText;
  return (
    <AbsoluteFill style={{ padding: `${safeArea.top + 10}px ${safeArea.left}px`, fontFamily: font.sans }}>
      <div style={{ color: color.primary, fontSize: size.heading, fontWeight: 700, opacity: fade(f, 0, 15) }}>Sources</div>
      <div style={{ width: 240 * progress(f, 4, 18), height: 4, background: color.primary, borderRadius: 2, margin: "18px 0 36px" }} />
      <div style={{ display: "grid", gridTemplateColumns: two ? "1fr 1fr" : "1fr", columnGap: 70, rowGap: 22 }}>
        {items.map((s, i) => (
          <div key={i} style={{ color: color.text, fontSize: Math.max(32, fs), lineHeight: 1.3, opacity: fade(f, 10 + i * 5, 14), display: "flex", gap: 16 }}>
            <span style={{ color: color.muted }}>{i + 1}.</span><span>{s}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
