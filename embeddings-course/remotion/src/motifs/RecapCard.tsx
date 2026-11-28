// The Recap card: the episode's key image at small size, with three short takeaway
// labels (at most 6 words each), one per recap sentence (3.10, Step 4).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade, lerp, progress } from "../lib/anim";
import { color, font, size } from "../style";

export const RecapCard: React.FC<{
  image: React.ReactNode;
  labels: [string, string, string];
  labelAt: [number, number, number];
  shrinkAt?: number;
}> = ({ image, labels, labelAt, shrinkAt = 0 }) => {
  const frame = useCurrentFrame();
  const t = progress(frame, shrinkAt, 30);
  labels.forEach((l) => l.split(/\s+/).length > 6 && console.warn(`Recap label over 6 words: ${l}`));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: lerp(0, 90, t), top: lerp(0, 240, t), width: size.width, height: size.height, scale: lerp(1, 0.38, t), transformOrigin: "0 0", borderRadius: 24, overflow: "hidden", outline: t > 0.5 ? `3px solid ${color.panelBorder}` : undefined }}>
        {image}
      </div>
      <div style={{ position: "absolute", left: 900, top: 300, display: "flex", flexDirection: "column", gap: 56 }}>
        {labels.map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, opacity: fade(frame, labelAt[i], 18), translate: `${(1 - progress(frame, labelAt[i], 18)) * 30}px 0px` }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, border: `4px solid ${color.primary}`, color: color.primary, fontFamily: font.sans, fontSize: size.label, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ fontFamily: font.sans, fontSize: size.label + 8, color: color.text, fontWeight: 600 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
