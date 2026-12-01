// The Gate (RAG guide 3.B): a checkpoint arch; items pass through, blocked items bounce off with ✗ and a reason.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export const Gate: React.FC<{ items: { label: string; at: number; blocked?: string }[]; rule: string; left?: number; top?: number; width?: number; at?: number; glow?: number }> = ({ items, rule, left = 160, top = 200, width = 1600, at = 0, glow }) => {
  const f = useCurrentFrame();
  const gx = width / 2;
  const g = glow !== undefined ? progress(f, glow, 15) : 0;
  return (
    <div style={{ position: "absolute", left, top, width, height: 640, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      <svg width={width} height={640} style={{ position: "absolute" }}>
        <path d={`M ${gx - 130} 600 L ${gx - 130} 180 Q ${gx} 40 ${gx + 130} 180 L ${gx + 130} 600`} fill="none" stroke={color.secondary} strokeWidth={10} style={{ filter: `drop-shadow(0 0 ${30 * g}px ${color.secondary})` }} />
      </svg>
      <div style={{ position: "absolute", left: gx - 300, width: 600, top: 0, textAlign: "center", fontSize: 32, color: color.secondary }}>{rule}</div>
      {items.map((it, i) => {
        const p = progress(f, it.at, 40);
        const y = 220 + (i % 4) * 95;
        const x = it.blocked ? (p < 0.55 ? lerp(40, gx - 330, p / 0.55) : lerp(gx - 330, gx - 470, (p - 0.55) / 0.45)) : lerp(40, width - 330, p);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 300, padding: "12px 16px", borderRadius: 12, border: `3px solid ${it.blocked && p > 0.55 ? color.negative : color.panelBorder}`, background: color.panel, fontSize: 26, color: color.text, opacity: fade(f, it.at, 8) }}>
            {it.label}
            {it.blocked && p > 0.55 && <span style={{ position: "absolute", right: -50, top: 4, fontSize: 36, color: color.negative }}>✗</span>}
            {it.blocked && p > 0.55 && <div style={{ position: "absolute", left: 0, top: 62, fontSize: 24, color: color.negative }}>{it.blocked}</div>}
          </div>
        );
      })}
    </div>
  );
};
