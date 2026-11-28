// A calm living background shared by every scene: two very soft glows drifting slowly and a
// sparse field of faint dots. Low contrast on purpose, so it never competes with the content.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { color, size } from "../style";

const DOTS = Array.from({ length: 46 }, (_, i) => ({
  x: random(`x${i}`) * size.width,
  y: random(`y${i}`) * size.height,
  r: 1.2 + random(`r${i}`) * 1.8,
  speed: 0.08 + random(`s${i}`) * 0.18,
  phase: random(`p${i}`) * Math.PI * 2,
}));

export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const g1x = 30 + 8 * Math.sin(t / 23), g1y = 35 + 6 * Math.cos(t / 29);
  const g2x = 72 + 7 * Math.cos(t / 31), g2y = 68 + 6 * Math.sin(t / 19);
  return (
    <AbsoluteFill style={{ background: color.background }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${g1x}% ${g1y}%, ${color.primary}14 0%, transparent 42%), radial-gradient(circle at ${g2x}% ${g2y}%, ${color.tertiary}10 0%, transparent 40%)` }} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {DOTS.map((d, i) => (
          <circle key={i} cx={(d.x + t * d.speed * 12) % size.width} cy={d.y + 10 * Math.sin(t * d.speed + d.phase)} r={d.r}
            fill={color.muted} opacity={0.10 + 0.08 * Math.sin(t * 0.5 + d.phase)} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)" }} />
    </AbsoluteFill>
  );
};
