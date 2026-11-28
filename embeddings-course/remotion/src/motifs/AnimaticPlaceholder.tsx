// Placeholder for scenes not built yet: shows the VISUAL direction and on-screen strings.
// Allowed in an animatic only; check_episode.py --stage final rejects episodes that use it.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useScene } from "../lib/episode";
import { fade } from "../lib/anim";
import { color, font, safeArea, size } from "../style";

export const AnimaticPlaceholder: React.FC = () => {
  const scene = useScene();
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: color.background, padding: safeArea.left, fontFamily: font.sans }}>
      <div style={{ color: color.negative, fontSize: 30, fontWeight: 700 }}>ANIMATIC · {scene.id} · not built yet</div>
      <div style={{ color: color.muted, fontSize: size.minText, marginTop: 30, lineHeight: 1.35, maxWidth: 1500 }}>{scene.visual}</div>
      {[...scene.onscreen, ...scene.labels].slice(0, 6).map((s, i) => (
        <div key={i} style={{ color: color.text, fontSize: size.label, marginTop: 24, opacity: fade(frame, 15 + i * 8, 15) }}>“{s}”</div>
      ))}
    </AbsoluteFill>
  );
};
