// On-screen text: labels and short phrases only, at most 8 words (3.2 rule 3).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, progress } from "../lib/anim";
import { color, font, limits, size } from "../style";

export const OnScreenText: React.FC<{
  text: string;
  at: number;
  out?: number;
  fontSize?: number;
  colorName?: keyof typeof color;
  style?: React.CSSProperties;
}> = ({ text, at, out, fontSize = size.label, colorName = "text", style }) => {
  const frame = useCurrentFrame();
  if (text.split(/\s+/).length > limits.words && !/[=≈≠Σ]/.test(text)) {
    console.warn(`On-screen text over ${limits.words} words: "${text}"`);
  }
  return (
    <div
      style={{
        fontFamily: font.sans,
        fontSize: Math.max(size.minText, fontSize),
        fontWeight: 600,
        color: color[colorName],
        opacity: fade(frame, at, 18, out),
        translate: `0px ${(1 - progress(frame, at, 18)) * 16}px`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
