// The Token Tape (LM guide 3.B): a strip of token tiles with a cursor at the next position;
// tiles can be tinted by surprisal in bits (teal = low, amber = high).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp } from "../../lib/anim";
import { color, font } from "../../style";

const mix = (a: string, b: string, t: number) => {
  const h = (s: string) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(",")})`;
};

export const TokenTape: React.FC<{
  tokens: string[];
  /** index of the next position (cursor drawn after tokens[cursor-1]) */
  cursor?: number;
  surprisal?: number[];
  maxBits?: number;
  showBits?: boolean;
  left?: number;
  top?: number;
  width?: number;
  tile?: number;
  at?: number;
  stagger?: number;
  highlight?: number[];
  cursorLabel?: string;
}> = ({ tokens, cursor, surprisal, maxBits = 12, showBits = true, left, top = 440, width = 1700, tile = 76, at = 0, stagger = 4, highlight = [], cursorLabel }) => {
  const f = useCurrentFrame();
  const fs = Math.round(tile * 0.46);
  return (
    <div style={{ position: "absolute", left: left ?? (1920 - width) / 2, top, width, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, fontFamily: font.mono }}>
      {tokens.map((t, i) => {
        const s = surprisal?.[i];
        const tint = s !== undefined ? mix(color.primary, color.secondary, Math.min(1, s / maxBits)) : color.panelBorder;
        const hl = highlight.includes(i);
        return (
          <React.Fragment key={i}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: fade(f, at + i * stagger, 10) }}>
              <div style={{ minWidth: tile * 0.8, height: tile, padding: "0 14px", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                border: `3px solid ${hl ? color.secondary : tint}`, background: s !== undefined ? `${tint}33` : color.panel, color: color.text, fontSize: fs, whiteSpace: "pre" }}>{t}</div>
              {showBits && s !== undefined && <div style={{ marginTop: 8, fontSize: 28, color: tint }}>{s.toFixed(1)}</div>}
            </div>
            {cursor === i + 1 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 6, height: tile, borderRadius: 3, background: color.secondary, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 9)) }} />
                {cursorLabel && <div style={{ marginTop: 8, fontSize: 28, color: color.secondary, fontFamily: font.sans }}>{cursorLabel}</div>}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
