// Formulas are drawn, not dumped (3.2 rule 6): built term by term, each term colored
// like the thing it describes. Terms are LaTeX strings rendered with KaTeX.
import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { useCurrentFrame } from "remotion";
import { fade } from "../lib/anim";
import { color as palette, size } from "../style";

export type Term = { tex: string; at: number; color?: string };

export const Formula: React.FC<{ terms: Term[]; fontSize?: number; style?: React.CSSProperties }> = ({ terms, fontSize = size.heading, style }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize, color: palette.text, ...style }}>
      {terms.map((t, i) => (
        <span key={i} style={{ color: t.color ?? palette.text, opacity: fade(frame, t.at, 15) }}
          dangerouslySetInnerHTML={{ __html: katex.renderToString(t.tex, { throwOnError: false, output: "html" }) }} />
      ))}
    </div>
  );
};
