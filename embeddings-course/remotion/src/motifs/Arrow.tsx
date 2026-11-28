// The Arrow: a vector from the origin (or from a point), teal by default (3.2).
// Coordinates are in pixels inside the parent; `growAt` is the frame it starts growing.
import React from "react";
import { useCurrentFrame } from "remotion";
import { lerp, progress } from "../lib/anim";
import { color as palette, font, size } from "../style";

export const Arrow: React.FC<{
  from: [number, number];
  to: [number, number];
  color?: string;
  label?: string;
  growAt: number;
  growFrames?: number;
  width?: number;
}> = ({ from, to, color = palette.primary, label, growAt, growFrames = 30, width = 6 }) => {
  const frame = useCurrentFrame();
  const t = progress(frame, growAt, growFrames);
  const x = lerp(from[0], to[0], t), y = lerp(from[1], to[1], t);
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = 22;
  const p1 = [x - head * Math.cos(ang - 0.4), y - head * Math.sin(ang - 0.4)];
  const p2 = [x - head * Math.cos(ang + 0.4), y - head * Math.sin(ang + 0.4)];
  return (
    <svg width={size.width} height={size.height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={color} strokeWidth={width} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />
      {t > 0.05 && <polygon points={`${x},${y} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={color} />}
      {label && t > 0.9 && (
        <text x={to[0] + 14} y={to[1] - 14} fill={palette.text} fontFamily={font.sans} fontSize={size.label} opacity={(t - 0.9) * 10}>
          {label}
        </text>
      )}
    </svg>
  );
};
