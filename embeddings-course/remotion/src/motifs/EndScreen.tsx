// End screen: 20 s, visual only. The right half stays empty for YouTube's end-screen
// elements (next video, playlist, subscribe), which are placed in YouTube Studio.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color, font, safeArea, size } from "../style";

export const EndScreen: React.FC<{ next: string | null; playlist: string }> = ({ next, playlist }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: color.background }}>
      <div style={{ position: "absolute", left: safeArea.left + 40, top: 330, width: 760, fontFamily: font.sans, opacity: fade(frame, 0, 20) }}>
        {next && <div style={{ color: color.muted, fontSize: size.minText }}>Next episode</div>}
        {next && <div style={{ color: color.text, fontSize: size.heading - 8, fontWeight: 700, marginTop: 14, lineHeight: 1.15 }}>{next}</div>}
        <div style={{ color: color.primary, fontSize: size.label, marginTop: 60 }}>{playlist}</div>
      </div>
    </AbsoluteFill>
  );
};
