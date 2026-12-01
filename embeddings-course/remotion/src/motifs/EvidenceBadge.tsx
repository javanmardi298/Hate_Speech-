// Evidence badge (bible 3.2 rule 7, 3.11): a small pill in the top-right corner for the whole
// scene. "Established" solid, "Strong evidence" half-filled, "Debated" outline with a split line.
// The first badge of an episode shows a one-second legend underneath.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fade } from "../lib/anim";
import { color, font, safeArea } from "../style";

export type EvidenceLevel = "established" | "strong" | "debated";
const LABEL: Record<EvidenceLevel, string> = { established: "Established", strong: "Strong evidence", debated: "Debated" };

const Pill: React.FC<{ level: EvidenceLevel; small?: boolean }> = ({ level, small }) => {
  const h = small ? 34 : 50, fs = small ? 22 : 36;
  const accent = color.primary;
  const bg = level === "established" ? accent : level === "strong" ? `linear-gradient(90deg, ${accent} 50%, transparent 50%)` : "transparent";
  return (
    <div style={{ position: "relative", height: h, padding: `0 ${small ? 14 : 24}px`, borderRadius: h / 2, border: `3px solid ${accent}`, background: "rgba(15,20,32,0.85)",
      display: "flex", alignItems: "center", gap: 12, fontFamily: font.sans, fontSize: fs, fontWeight: 600, color: color.text, overflow: "hidden" }}>
      <div style={{ position: "relative", width: h * 0.42, height: h * 0.42, borderRadius: "50%", border: `3px solid ${accent}`, background: bg, overflow: "hidden" }}>
        {level === "debated" && <div style={{ position: "absolute", left: "50%", top: -2, bottom: -2, width: 3, background: accent, transform: "translateX(-50%) rotate(20deg)" }} />}
      </div>
      {LABEL[level]}
    </div>
  );
};

export const EvidenceBadge: React.FC<{ level: EvidenceLevel; legend?: boolean; at?: number; out?: number }> = ({ level, legend, at = 0, out }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const legendIn = at + 10, legendOut = at + 10 + fps * 1.4;
  return (
    <div style={{ position: "absolute", right: safeArea.left, top: safeArea.top, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, opacity: fade(f, at, 12, out) }}>
      <Pill level={level} />
      {legend && (
        <div style={{ display: "flex", gap: 10, opacity: fade(f, legendIn, 8) * (1 - fade(f, legendOut, 10)) }}>
          {(["established", "strong", "debated"] as EvidenceLevel[]).map((l) => <Pill key={l} level={l} small />)}
        </div>
      )}
    </div>
  );
};
