// Date stamp (bible 3.2, 3.6): a small chip under the Evidence badge position, "As of Dec 2026",
// on scenes about tools, versions, leaderboards, model names or anything that changes.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color, font, recordingMonth, safeArea } from "../style";

export const DateStamp: React.FC<{ month?: string; at?: number; out?: number; belowBadge?: boolean }> = ({ month = recordingMonth, at = 0, out, belowBadge = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", right: safeArea.left, top: safeArea.top + (belowBadge ? 66 : 0), padding: "6px 18px", borderRadius: 10,
      border: `2px solid ${color.secondary}`, background: "rgba(15,20,32,0.85)", color: color.secondary, fontFamily: font.sans, fontSize: 30, fontWeight: 600, opacity: fade(f, at, 12, out) }}>
      As of {month}
    </div>
  );
};
