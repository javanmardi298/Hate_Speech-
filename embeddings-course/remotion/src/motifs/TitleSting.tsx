// Title sting: 3–4 s, identical motion and sound every episode (3.1). Only the
// episode number and title change. The sting sound, if any, is assets/sting.wav.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fade, lerp, progress } from "../lib/anim";
import { color, font, seriesInfo, size, timing } from "../style";
import { SeriesBadge } from "./SeriesBadge";

export const TitleSting: React.FC<{ episode: number; title: string; series?: string }> = ({ episode, title, series = "emb" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const end = Math.round(timing.titleStingSec * fps);
  const draw = progress(frame, 0, fps * 1.2);
  const outAt = end - Math.round(fps * 0.5);
  const dots = [[-1, 0.2], [-0.4, -0.5], [0.3, 0.4], [0.9, -0.2]];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - progress(frame, outAt, fps * 0.5) }}>
      <svg width={900} height={300} style={{ position: "absolute", top: 230 }}>
        {dots.map(([x, y], i) => (
          <circle key={i} cx={450 + x * 360} cy={150 + y * 120} r={lerp(0, 12, progress(frame, i * 5, 15))} fill={i % 2 ? color.secondary : color.primary} />
        ))}
        <line x1={450 - 360} y1={150 + 0.2 * 120} x2={lerp(450 - 360, 450 + 0.9 * 360, draw)} y2={lerp(150 + 0.2 * 120, 150 - 0.2 * 120, draw)} stroke={color.primary} strokeWidth={5} strokeLinecap="round" />
      </svg>
      <div style={{ fontFamily: font.sans, color: color.text, fontSize: 88, fontWeight: 700, opacity: fade(frame, fps * 0.6, fps * 0.5), marginTop: 120 }}>{seriesInfo[series]?.title ?? "Embeddings, Explained"}</div>
      {series !== "emb" && <div style={{ position: "absolute", top: 150, opacity: fade(frame, fps * 0.3, fps * 0.4) }}><SeriesBadge series={series} episode={episode} /></div>}
      <div style={{ fontFamily: font.sans, color: color.primary, fontSize: size.label + 4, fontWeight: 600, marginTop: 18, opacity: fade(frame, fps * 1.1, fps * 0.5) }}>
        Episode {episode} · {title}
      </div>
    </AbsoluteFill>
  );
};
