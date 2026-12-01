// Shared helpers for LM episode files: read real Hands-on output and show it as a motif.
import React from "react";
import { useCurrentFrame } from "remotion";
import { useCues, useEpisode, useScene } from "../../lib/episode";
import { Dice, type DiceToken } from "../../motifs/lm";
import { color, font } from "../../style";
import { fade } from "../../lib/anim";

/** Printed Python list of (token, probability) tuples -> Dice tokens. */
export const parsePairs = (line: string): DiceToken[] => {
  const out: DiceToken[] = [];
  const re = /\(\s*(['"])(.*?)\1\s*,\s*([0-9.eE-]+)\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) out.push({ text: m[2].replace(/\\n/g, "↵"), p: Number(m[3]) });
  return out;
};

/** The real output lines of this scene's panel. */
export const usePanelOutput = (): string[] => {
  const ep = useEpisode();
  const scene = useScene();
  const p = ep.handson?.panels.find((x) => x.scene === scene.id);
  return p?.status === "ok" ? p.output ?? [] : [];
};

/** A side Dice for a Notebook scene, built from the panel's printed (token, p) list, shown after the predict pause. */
export const SideDice: React.FC<{ title?: string; left?: number; top?: number; width?: number; highlight?: string }> = ({ title, left = 1400, top = 200, width = 500, highlight }) => {
  const out = usePanelOutput();
  const c = useCues();
  const f = useCurrentFrame();
  const predict = c.silences.find((s) => s.kind === "predict");
  const at = (predict?.to ?? c.firstSpeech) + 10;
  const toks = parsePairs(out.join(" "));
  const chosen = highlight ? toks.findIndex((t) => t.text.trim() === highlight) : undefined;
  if (!toks.length) return null;
  return (
    <>
      <Dice tokens={toks.map((t) => ({ ...t, text: JSON.stringify(t.text).slice(1, -1) }))} left={left} top={top} width={width} barH={46} labelW={170} at={at} title={title} chosen={chosen !== undefined && chosen >= 0 ? chosen : undefined} />
      <div style={{ position: "absolute", left, top: top + 70 + toks.length * 72, fontFamily: font.sans, fontSize: 28, color: color.muted, opacity: fade(f, at + 20, 12) }}>real output · probabilities</div>
    </>
  );
};

/** Full printed output of a panel (any scene of the episode), for visuals built from real numbers. */
export const usePanelFull = (sceneId: string): string => {
  const ep = useEpisode();
  const p = ep.handson?.panels.find((x) => x.scene === sceneId);
  return p?.status === "ok" ? p.output_full ?? "" : "";
};

/** Lines like "'␣keys'      14.18 bits" -> tokens and bits. */
export const parseBits = (full: string): { tokens: string[]; bits: number[] } => {
  const tokens: string[] = [], bits: number[] = [];
  for (const line of full.split("\n")) {
    const m = line.match(/^(['"])(.*)\1\s+([0-9.]+)\s+bits/);
    if (m) { tokens.push(m[2].replace(/^ /, "")); bits.push(Number(m[3])); }
  }
  return { tokens, bits };
};
