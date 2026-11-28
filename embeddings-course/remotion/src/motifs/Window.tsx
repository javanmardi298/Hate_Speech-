// The Window: a rounded frame sliding over a token strip (3.2).
// `start` may change over time: pass positions with their frames in `moves`.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { inOut } from "../lib/anim";
import { color, font, size } from "../style";

export const Window: React.FC<{
  tokens: string[];
  start: number;
  size: number;
  moves?: { at: number; start: number }[];
  center?: number; // index of the centre word, highlighted in secondary color
  top?: number;
}> = ({ tokens, start, size: win, moves = [], center, top = 480 }) => {
  const frame = useCurrentFrame();
  const tokenW = Math.min(200, 1700 / tokens.length);
  const left0 = (size.width - tokenW * tokens.length) / 2;
  const keys = [{ at: 0, start }, ...moves];
  const pos = keys.length > 1
    ? interpolate(frame, keys.flatMap((k, i) => (i === 0 ? [k.at] : [k.at, k.at + 20])), keys.flatMap((k, i) => (i === 0 ? [k.start] : [keys[i - 1].start, k.start])), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut })
    : start;
  return (
    <div style={{ position: "absolute", left: 0, top, width: size.width, height: 120 }}>
      {tokens.map((t, i) => (
        <div key={i} style={{ position: "absolute", left: left0 + i * tokenW, width: tokenW, textAlign: "center", top: 30, fontFamily: font.sans, fontSize: size.label, color: i === center ? color.secondary : color.text }}>{t}</div>
      ))}
      <div style={{ position: "absolute", left: left0 + pos * tokenW - 6, width: win * tokenW + 12, top: 10, height: 96, borderRadius: 24, border: `4px solid ${color.primary}`, boxShadow: `0 0 24px ${color.primary}55` }} />
    </div>
  );
};
