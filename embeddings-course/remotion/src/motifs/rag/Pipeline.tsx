// The Pipeline (RAG guide 3.B): a horizontal track of stations. A glowing token travels left to right;
// the active station lights up and can expand into sub-stations. Cracks mark failure points.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../../lib/anim";
import { color, font } from "../../style";

export const STATIONS = ["Query", "Retrieve", "Assemble", "Generate", "Verify", "Log"];

export const Pipeline: React.FC<{
  stations?: string[];
  active?: string | string[];
  activeAt?: number;
  expand?: { station: string; children: string[]; at?: number };
  cracks?: { station: string; at: number; label?: string }[];
  insert?: { after: string; label: string; at: number };
  label?: string;
  top?: number;
  left?: number;
  width?: number;
  at?: number;
  token?: boolean;
  dim?: number;
  stain?: { from: string; at: number };
}> = ({ stations = STATIONS, active, activeAt = 0, expand, cracks = [], insert, label, top = 420, left = 120, width = 1680, at = 0, token = true, dim = 0, stain }) => {
  const f = useCurrentFrame();
  const list = [...stations];
  if (insert && f >= insert.at - 1) list.splice(list.indexOf(insert.after) + 1, 0, insert.label);
  const n = list.length;
  const gap = width / n;
  const bw = Math.min(250, gap - 24);
  const act = Array.isArray(active) ? active : active ? [active] : [];
  const tokP = token ? ((f - at) % 150) / 150 : -1;
  const stainIdx = stain ? list.indexOf(stain.from) : -1;
  return (
    <div style={{ position: "absolute", left, top, width, height: 300, fontFamily: font.sans, opacity: fade(f, at, 12) * (1 - dim * 0.65) }}>
      {label && <div style={{ position: "absolute", left: 0, top: -70, fontSize: 30, color: color.muted }}>{label}</div>}
      <div style={{ position: "absolute", left: gap / 2, right: gap / 2, top: 48, height: 4, background: color.panelBorder }} />
      {stainIdx >= 0 && (
        <div style={{ position: "absolute", left: gap * stainIdx + gap / 2, top: 44, height: 12, width: lerp(0, gap * (n - 1 - stainIdx), progress(f, stain!.at, 45)), borderRadius: 6, background: `${color.negative}aa`, filter: "blur(2px)" }} />
      )}
      {token && tokP >= 0 && <div style={{ position: "absolute", left: gap / 2 + tokP * gap * (n - 1) - 10, top: 40, width: 20, height: 20, borderRadius: 10, background: color.primary, boxShadow: `0 0 18px ${color.primary}` }} />}
      {list.map((s, i) => {
        const on = act.includes(s) ? progress(f, activeAt, 12) : 0;
        const isNew = insert && s === insert.label;
        const crack = cracks.find((c) => c.station === s);
        const stained = stainIdx >= 0 && i >= stainIdx ? progress(f, stain!.at + (i - stainIdx) * 9, 10) : 0;
        return (
          <div key={s} style={{ position: "absolute", left: gap * i + gap / 2 - bw / 2, top: 0, width: bw, opacity: isNew ? fade(f, insert!.at, 12) : 1 }}>
            <div style={{ height: 100, borderRadius: 16, border: `3px solid ${on ? color.primary : stained ? color.negative : color.panelBorder}`, background: on ? `${color.primary}33` : stained ? `${color.negative}22` : color.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: on ? 700 : 500, color: on ? color.text : color.muted, boxShadow: on ? `0 0 ${24 * on}px ${color.primary}88` : "none" }}>{s}</div>
            {crack && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 108, textAlign: "center", opacity: fade(f, crack.at, 10) }}>
                <svg width={60} height={50}><path d="M30 0 L22 18 L36 26 L26 50" stroke={color.negative} strokeWidth={5} fill="none" /></svg>
                {crack.label && <div style={{ fontSize: 26, color: color.negative }}>{crack.label}</div>}
              </div>
            )}
            {expand && expand.station === s && expand.children.map((c, k) => (
              <div key={c} style={{ marginTop: 14, padding: "10px 6px", borderRadius: 10, border: `2px solid ${color.secondary}`, textAlign: "center", fontSize: 26, color: color.text, opacity: fade(f, (expand.at ?? activeAt) + k * 6, 10) }}>{c}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
};
