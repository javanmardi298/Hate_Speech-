// The Loop: predict → compare → nudge, three pulsing arrows; the active step glows.
import React from "react";
import { useCurrentFrame } from "remotion";
import { color, font, size } from "../style";

const STEPS = ["predict", "compare", "nudge"] as const;
export type LoopStep = (typeof STEPS)[number];

/** Default labels predict → compare → nudge; any three labels per use (bible 3.2), e.g. think → act → observe. */
export const Loop: React.FC<{ step?: LoopStep; cx?: number; cy?: number; r?: number; labels?: [string, string, string]; active?: number; fontSize?: number }> = ({ step, cx = size.width / 2, cy = size.height / 2, r = 260, labels, active: activeIdx, fontSize }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin((frame / 30) * Math.PI); // one slow pulse per 2 s
  return (
    <svg width={size.width} height={size.height} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <marker id="loophead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={color.muted} />
        </marker>
      </defs>
      {(labels ?? STEPS).map((s, i) => {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / 3 + 0.35;
        const a1 = a0 + (2 * Math.PI) / 3 - 0.7;
        const active = activeIdx !== undefined ? i === activeIdx : s === step;
        const lx = cx + (r + 90) * Math.cos(a0 - 0.35), ly = cy + (r + 90) * Math.sin(a0 - 0.35);
        return (
          <g key={s}>
            <path d={`M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`}
              stroke={active ? color.primary : color.muted} strokeWidth={active ? 12 + 4 * pulse : 8} fill="none" markerEnd="url(#loophead)" opacity={active ? 1 : 0.6} />
            <text x={lx} y={ly + 14} textAnchor="middle" fill={active ? color.text : color.muted} fontFamily={font.sans} fontSize={fontSize ?? size.label + 4} fontWeight={active ? 700 : 500}>{s[0].toUpperCase() + s.slice(1)}</text>
          </g>
        );
      })}
    </svg>
  );
};
