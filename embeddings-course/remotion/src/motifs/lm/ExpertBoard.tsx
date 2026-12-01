// The Expert Board (LM guide 3.B): a row of expert blocks behind a router; each token lights
// only a few experts.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../../lib/anim";
import { color, font } from "../../style";

export const ExpertBoard: React.FC<{
  experts: number | string[];
  /** experts lit for the current token */
  active: number[];
  token?: string;
  at?: number;
  activeAt?: number;
  top?: number;
  routerLabel?: string;
}> = ({ experts, active, token, at = 0, activeAt, top = 300, routerLabel = "router" }) => {
  const f = useCurrentFrame();
  const names = typeof experts === "number" ? Array.from({ length: experts }, (_, i) => `E${i + 1}`) : experts;
  const n = names.length;
  const w = Math.min(160, (1600 - (n - 1) * 18) / n);
  const total = n * w + (n - 1) * 18;
  const L = (1920 - total) / 2;
  const rx = 960, ry = top + 300;
  const lit = progress(f, activeAt ?? at + 30, 15);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {names.map((_, i) => {
          const x = L + i * (w + 18) + w / 2;
          const on = active.includes(i);
          return <line key={i} x1={rx} y1={ry} x2={x} y2={top + w * 0.9} stroke={on ? color.secondary : color.panelBorder} strokeWidth={on ? 5 : 2} opacity={on ? lit : fade(f, at, 15) * 0.6} />;
        })}
      </svg>
      {names.map((nm, i) => {
        const on = active.includes(i);
        return <div key={i} style={{ position: "absolute", left: L + i * (w + 18), top, width: w, height: w * 0.9, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
          border: `3px solid ${on && lit > 0.5 ? color.secondary : color.panelBorder}`, background: on ? `rgba(246,173,85,${0.25 * lit})` : color.panel,
          boxShadow: on ? `0 0 ${26 * lit}px ${color.secondary}aa` : "none", fontSize: Math.min(34, w * 0.3), color: color.text, opacity: fade(f, at + i * 3, 10) }}>{nm}</div>;
      })}
      <div style={{ position: "absolute", left: rx - 130, top: ry - 10, width: 260, height: 80, borderRadius: 40, border: `3px solid ${color.primary}`, background: color.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: color.text, opacity: fade(f, at, 12) }}>{routerLabel}</div>
      {token && <div style={{ position: "absolute", left: rx - 150, width: 300, textAlign: "center", top: ry + 130, fontFamily: font.mono, fontSize: 40, color: color.secondary, opacity: fade(f, at + 10, 12) }}>“{token}”</div>}
    </div>
  );
};
