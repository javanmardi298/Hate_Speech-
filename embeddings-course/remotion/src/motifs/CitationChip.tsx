// Small chip, bottom-left, while the cited idea is on screen (3.2, 3.6).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color, font, safeArea, size } from "../style";

export const CitationChip: React.FC<{ text: string; at?: number; out?: number }> = ({ text, at = 0, out }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: safeArea.left,
        bottom: safeArea.top,
        padding: "8px 18px",
        borderRadius: 999,
        border: `2px solid ${color.muted}`,
        background: "rgba(15,20,32,0.85)",
        color: color.text,
        fontFamily: font.sans,
        fontSize: size.minText,
        opacity: fade(frame, at, 15, out),
      }}
    >
      {text}
    </div>
  );
};
