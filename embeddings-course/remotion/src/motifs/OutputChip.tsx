// Output chip (bible 3.9 item 16, 3.10): names the model behind a Notebook output,
// for example "Qwen3-1.7B · temperature 0".
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color, font } from "../style";

export const OutputChip: React.FC<{ text: string; at?: number; left?: number; top?: number }> = ({ text, at = 0, left = 40, top = 1000 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left, top, padding: "6px 18px", borderRadius: 999, border: `2px solid ${color.tertiary}`, background: "rgba(15,20,32,0.9)",
      color: color.tertiary, fontFamily: font.mono, fontSize: 28, opacity: fade(f, at, 12) }}>{text}</div>
  );
};
