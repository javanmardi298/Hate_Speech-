// The Graph (RAG guide 3.B): entity nodes and relation edges; communities tinted and summarized as cards.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../../lib/anim";
import { color, font } from "../../style";

export type GNode = { id: string; x: number; y: number; label?: string; at?: number; community?: number };
export type GEdge = { a: string; b: string; label?: string; at?: number };

export const Graph: React.FC<{ nodes: GNode[]; edges: GEdge[]; communities?: { id: number; label: string; at: number; x: number; y: number }[]; path?: { ids: string[]; at: number; step?: number }; at?: number }> = ({ nodes, edges, communities = [], path, at = 0 }) => {
  const f = useCurrentFrame();
  const tint = [color.primary, color.secondary, color.tertiary, color.muted];
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const onPath = (a: string, b: string) => {
    if (!path) return -1;
    for (let i = 0; i < path.ids.length - 1; i++) if ((path.ids[i] === a && path.ids[i + 1] === b) || (path.ids[i] === b && path.ids[i + 1] === a)) return i;
    return -1;
  };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {communities.map((c) => {
          const ms = nodes.filter((n) => n.community === c.id);
          if (!ms.length) return null;
          const cx = ms.reduce((s, n) => s + n.x, 0) / ms.length, cy = ms.reduce((s, n) => s + n.y, 0) / ms.length;
          const r = Math.max(...ms.map((n) => Math.hypot(n.x - cx, n.y - cy))) + 90;
          return <circle key={c.id} cx={cx} cy={cy} r={r} fill={`${tint[c.id % 4]}18`} stroke={`${tint[c.id % 4]}66`} strokeWidth={3} opacity={fade(f, c.at, 15)} />;
        })}
        {edges.map((e, i) => {
          const A = pos[e.a], B = pos[e.b];
          const k = onPath(e.a, e.b);
          const lit = k >= 0 ? progress(f, path!.at + k * (path!.step ?? 15), 10) : 0;
          return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={lit ? color.secondary : color.panelBorder} strokeWidth={lit ? 7 : 4} opacity={fade(f, e.at ?? at, 10)} />;
        })}
      </svg>
      {edges.filter((e) => e.label).map((e, i) => {
        const A = pos[e.a], B = pos[e.b];
        return <div key={i} style={{ position: "absolute", left: (A.x + B.x) / 2 - 110, top: (A.y + B.y) / 2 - 22, width: 220, textAlign: "center", fontSize: 22, color: color.muted, opacity: fade(f, (e.at ?? at) + 6, 10) }}>{e.label}</div>;
      })}
      {nodes.map((n) => {
        const lit = path && path.ids.includes(n.id) ? progress(f, path.at + path.ids.indexOf(n.id) * (path.step ?? 15), 10) : 0;
        const c = n.community !== undefined ? tint[n.community % 4] : color.primary;
        return (
          <div key={n.id} style={{ position: "absolute", left: n.x - 110, top: n.y - 34, width: 220, height: 68, borderRadius: 34, border: `3px solid ${lit ? color.secondary : c}`, background: lit ? `${color.secondary}33` : color.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: color.text, opacity: fade(f, n.at ?? at, 10) }}>{n.label ?? n.id}</div>
        );
      })}
      {communities.map((c) => (
        <div key={`c${c.id}`} style={{ position: "absolute", left: c.x, top: c.y, width: 380, padding: "12px 16px", borderRadius: 12, border: `2px solid ${tint[c.id % 4]}`, background: color.panel, fontSize: 24, color: color.text, opacity: fade(f, c.at + 10, 12) }}>{c.label}</div>
      ))}
    </div>
  );
};
