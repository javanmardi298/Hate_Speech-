// End screen: 20 s, visual only. No mention of the next video (owner rule). The right half
// stays empty for the end-screen elements placed in YouTube Studio.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color, font, safeArea, size } from "../style";
import { SeriesBadge } from "./SeriesBadge";

export const EndScreen: React.FC<{ series: string; playlist: string; code?: string; episode?: number }> = ({ series, playlist, code, episode }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: safeArea.left + 40, top: 330, width: 760, fontFamily: font.sans, opacity: fade(frame, 0, 20) }}>
        {code && code !== "emb" && episode && <div style={{ marginBottom: 36 }}><SeriesBadge series={code} episode={episode} /></div>}
        <div style={{ color: color.text, fontSize: size.heading + 8, fontWeight: 700, lineHeight: 1.15 }}>{series}</div>
        <div style={{ color: color.primary, fontSize: size.label, marginTop: 60 }}>{playlist}</div>
      </div>
    </AbsoluteFill>
  );
};
