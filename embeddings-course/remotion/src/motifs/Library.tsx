// The Library: shelves of glowing cards (document collections and retrieval).
import React from "react";
import { useCurrentFrame } from "remotion";
import { progress } from "../lib/anim";
import { color, font, size } from "../style";

export const Library: React.FC<{ cards: string[]; highlight?: number[]; at?: number; highlightAt?: number; perShelf?: number }> = ({ cards, highlight = [], at = 0, highlightAt = 0, perShelf = 6 }) => {
  const frame = useCurrentFrame();
  const w = 250, h = 150, gap = 26;
  const shelves = Math.ceil(cards.length / perShelf);
  const left0 = (size.width - perShelf * (w + gap)) / 2;
  const top0 = (size.height - shelves * (h + 60)) / 2;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: shelves }, (_, s) => (
        <div key={s} style={{ position: "absolute", left: left0 - 20, top: top0 + s * (h + 60) + h + 12, width: perShelf * (w + gap) + 20, height: 6, background: color.muted, opacity: 0.5, borderRadius: 3 }} />
      ))}
      {cards.map((c, i) => {
        const s = Math.floor(i / perShelf), k = i % perShelf;
        const t = progress(frame, at + i * 2, 15);
        const lift = highlight.includes(i) ? progress(frame, highlightAt, 20) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: left0 + k * (w + gap), top: top0 + s * (h + 60) - lift * 40, width: w, height: h, borderRadius: 14, background: color.panel,
            border: `3px solid ${lift > 0 ? color.secondary : color.panelBorder}`, boxShadow: lift > 0 ? `0 0 30px ${color.secondary}88` : `0 0 12px ${color.primary}22`, opacity: t, padding: 14, boxSizing: "border-box",
            fontFamily: font.sans, fontSize: size.minText, color: color.text, overflow: "hidden" }}>
            {c}
          </div>
        );
      })}
    </div>
  );
};
