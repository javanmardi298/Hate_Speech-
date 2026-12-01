// The Cache (LM guide 3.B): a grid of key and value blocks that grows one column per generated
// token; pages can be shared (prefix caching) or freed.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fade } from "../../lib/anim";
import { color, font } from "../../style";

export const Cache: React.FC<{
  tokens: string[];
  /** frame at which column i appears (defaults: at + i * stagger) */
  at?: number;
  stagger?: number;
  layers?: number;
  /** columns grouped into pages of this size (drawn with a frame) */
  pageSize?: number;
  /** indices of pages that are shared (tinted) */
  shared?: number[];
  /** indices of pages freed (faded out) */
  freed?: number[];
  freedAt?: number;
  left?: number;
  top?: number;
  cell?: number;
}> = ({ tokens, at = 0, stagger = 8, layers = 2, pageSize, shared = [], freed = [], freedAt = 0, left, top = 300, cell = 56 }) => {
  const f = useCurrentFrame();
  const gap = 8;
  const w = tokens.length * (cell + gap);
  const L = left ?? (1920 - w) / 2;
  const rows = ["K", "V"].flatMap((kv) => Array.from({ length: layers }, (_, l) => `${kv}${layers > 1 ? l + 1 : ""}`));
  const pageOf = (i: number) => (pageSize ? Math.floor(i / pageSize) : -1);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {rows.map((r, ri) => (
        <div key={r} style={{ position: "absolute", left: L - 80, top: top + ri * (cell + gap) + cell * 0.2, fontSize: 30, color: r.startsWith("K") ? color.primary : color.tertiary, opacity: fade(f, at, 10) }}>{r}</div>
      ))}
      {tokens.map((t, i) => {
        const p = pageOf(i);
        const gone = freed.includes(p) ? 1 - fade(f, freedAt, 15) : 1;
        const on = fade(f, at + i * stagger, 8) * gone;
        const sh = shared.includes(p);
        return (
          <React.Fragment key={i}>
            {rows.map((r, ri) => (
              <div key={r} style={{ position: "absolute", left: L + i * (cell + gap), top: top + ri * (cell + gap), width: cell, height: cell, borderRadius: 8,
                background: r.startsWith("K") ? `${color.primary}${sh ? "aa" : "55"}` : `${color.tertiary}${sh ? "aa" : "55"}`, border: `2px solid ${r.startsWith("K") ? color.primary : color.tertiary}`, opacity: on }} />
            ))}
            <div style={{ position: "absolute", left: L + i * (cell + gap) - 20, width: cell + 40, textAlign: "center", top: top + rows.length * (cell + gap) + 10, fontFamily: font.mono, fontSize: 26, color: color.text, opacity: on, whiteSpace: "pre" }}>{t}</div>
          </React.Fragment>
        );
      })}
      {pageSize && Array.from({ length: Math.ceil(tokens.length / pageSize) }, (_, p) => {
        const first = p * pageSize, n = Math.min(pageSize, tokens.length - first);
        const gone = freed.includes(p) ? 1 - fade(f, freedAt, 15) : 1;
        return <div key={p} style={{ position: "absolute", left: L + first * (cell + gap) - 6, top: top - 8, width: n * (cell + gap) + 4, height: rows.length * (cell + gap) + 8, borderRadius: 12,
          border: `3px dashed ${shared.includes(p) ? color.secondary : color.muted}`, opacity: fade(f, at + (first + n - 1) * stagger, 10) * gone }} />;
      })}
    </div>
  );
};
