// The Dial: a semicircle gauge from −1 to 1 for cosine similarity. Meaning is also
// carried by position and the printed number, not by color alone (3.9 item 6).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { inOut } from "../lib/anim";
import { color, font, size } from "../style";

export const Dial: React.FC<{
  value: number;
  label?: string;
  at?: number;
  from?: number;
  cx?: number;
  cy?: number;
  r?: number;
  keys?: { at: number; value: number }[]; // a moving needle (e.g. while b rotates)
}> = ({ value, label, at = 0, from = 0, cx = size.width / 2, cy = 860, r = 200, keys }) => {
  const frame = useCurrentFrame();
  const v = keys && keys.length > 1
    ? interpolate(frame, keys.map((k) => k.at), keys.map((k) => k.value), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut })
    : interpolate(frame, [at, at + 30], [from, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const ang = Math.PI * (1 - (v + 1) / 2);
  const nx = cx + r * 0.9 * Math.cos(ang), ny = cy - r * 0.9 * Math.sin(ang);
  const arc = (a0: number, a1: number) => `M ${cx + r * Math.cos(a0)} ${cy - r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy - r * Math.sin(a1)}`;
  return (
    <svg width={size.width} height={size.height} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={arc(Math.PI, Math.PI / 2)} stroke={color.negative} strokeWidth={14} fill="none" opacity={0.6} />
      <path d={arc(Math.PI / 2, 0)} stroke={color.primary} strokeWidth={14} fill="none" opacity={0.6} />
      {[-1, 0, 1].map((t) => {
        const a = Math.PI * (1 - (t + 1) / 2);
        return <text key={t} x={cx + (r + 44) * Math.cos(a)} y={cy - (r + 44) * Math.sin(a) + 12} fill={color.muted} fontFamily={font.sans} fontSize={size.minText} textAnchor="middle">{t}</text>;
      })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={color.text} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={color.text} />
      <text x={cx} y={cy + 64} fill={color.text} fontFamily={font.sans} fontSize={size.label + 4} fontWeight={700} textAnchor="middle">
        {label ? `${label} ` : ""}{v.toFixed(2)}
      </text>
    </svg>
  );
};
