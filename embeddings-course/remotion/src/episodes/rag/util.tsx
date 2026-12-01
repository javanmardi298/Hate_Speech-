// Shared helpers for RAG episode files: real Hands-on output shown beside the Notebook.
import React from "react";
import { useCurrentFrame } from "remotion";
import { useCues } from "../../lib/episode";
import { color, font } from "../../style";
import { fade } from "../../lib/anim";
import { usePanelOutput as useRawOutput, usePanelFull } from "../lm/util";
import { Pipeline } from "../../motifs/rag";
export { usePanelFull };

/** The panel's printed lines, with the runner's wrapped continuation lines ("  ...") joined back on. */
export const usePanelOutput = (): string[] => {
  const out: string[] = [];
  for (const l of useRawOutput()) {
    if (l.startsWith("  ") && out.length) out[out.length - 1] += (/[,(\[]$/.test(out[out.length - 1]) ? " " : " ") + l.trim();
    else out.push(l);
  }
  return out;
};

/** Frame after the scene's predict pause (or first speech): when real results may appear. */
export const useReveal = (): number => {
  const c = useCues();
  const predict = c.silences.find((s) => s.kind === "predict");
  return (predict?.to ?? c.firstSpeech) + 10;
};

/** Doc ids of the Lumen Handbook that appear in a text, in order of first appearance. */
export const DOC_IDS = ["travel-policy-2024", "travel-policy-2026", "salary-bands-2026", "parental-leave", "remote-work", "rover-x2-manual", "rover-x3-manual", "firmware-4-2-notes", "ticket-1182", "battery-safety", "warranty", "price-list-2026", "maintenance-table", "shipping-faq", "security-contact", "it-onboarding", "q2-planning-notes", "glossary", "expenses-policy", "company-history", "x3-quickstart-copy", "reseller-page"];
export const idsIn = (s: string): string[] => {
  const found = DOC_IDS.map((id) => [id, s.indexOf(id)] as const).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]);
  return found.map(([id]) => id);
};

/** Real output lines in a side card, revealed after the predict pause. */
export const SideLines: React.FC<{ left?: number; top?: number; width?: number; title?: string; max?: number; fontSize?: number; filter?: (l: string) => boolean; color?: (l: string) => string | undefined }> = ({ left = 1260, top = 200, width = 600, title = "real output", max = 10, fontSize = 26, filter, color: col }) => {
  const out = usePanelOutput().filter((l) => (filter ? filter(l) : l.trim().length > 0)).slice(0, max);
  const f = useCurrentFrame();
  const a = useReveal();
  if (!out.length) return null;
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
      <div style={{ fontSize: 26, color: color.muted, marginBottom: 14 }}>{title}</div>
      {out.map((l, i) => (
        <div key={i} style={{ marginBottom: 12, padding: "12px 16px", borderRadius: 12, border: `2px solid ${color.panelBorder}`, background: color.panel, fontFamily: font.mono, fontSize, color: col?.(l) ?? color.text, lineHeight: 1.3, wordBreak: "break-word", opacity: fade(f, a + i * 6, 10) }}>{l}</div>
      ))}
    </div>
  );
};

/** Small Pipeline strip at the top of a scene, lighting the station of the day. */
export const MiniPipeline: React.FC<{ active: string | string[]; at?: number; top?: number; stations?: string[]; insert?: { after: string; label: string; at: number } }> = ({ active, at = 0, top = 60, stations, insert }) => (
  <div style={{ position: "absolute", inset: 0, transform: "scale(0.62)", transformOrigin: "30% 0%" }}>
    <Pipeline active={active} activeAt={at} at={0} top={top} token={false} stations={stations} insert={insert} />
  </div>
);

/** On-screen headline for RAG scenes: the shared OnScreenText, centered near the top. */
import { OnScreenText as BaseOnScreenText } from "../../motifs";
import { size } from "../../style";
export const OnScreenText: React.FC<{ text: string; at: number; top?: number }> = ({ text, at, top = 150 }) => (
  <BaseOnScreenText text={text} at={at} fontSize={size.heading - 4} style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center" }} />
);
