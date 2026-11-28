// Topic title card: 2.5 s between main topics (owner rule). A short line draws in, the title
// rises into place, the subtitle follows; everything fades before the next scene.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fade, progress } from "../lib/anim";
import { color, font, size } from "../style";

export const SectionTitle: React.FC<{ title: string; subtitle?: string; index: number; of: number }> = ({ title, subtitle, index, of }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const out = durationInFrames - 12;
  const line = progress(f, 0, 18);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: font.sans, opacity: 1 - progress(f, out, 12) }}>
      <div style={{ color: color.primary, fontSize: size.minText, fontWeight: 600, letterSpacing: 4, opacity: fade(f, 2, 14) }}>
        {String(index).padStart(2, "0")} / {String(of).padStart(2, "0")}
      </div>
      <div style={{ width: 520 * line, height: 4, borderRadius: 2, background: color.primary, margin: "22px 0 30px", boxShadow: `0 0 18px ${color.primary}` }} />
      <div style={{ color: color.text, fontSize: 92, fontWeight: 700, opacity: fade(f, 6, 16), translate: `0px ${(1 - progress(f, 6, 20)) * 28}px` }}>{title}</div>
      {subtitle && <div style={{ color: color.muted, fontSize: size.label + 4, marginTop: 18, opacity: fade(f, 14, 16) }}>{subtitle}</div>}
    </AbsoluteFill>
  );
};
