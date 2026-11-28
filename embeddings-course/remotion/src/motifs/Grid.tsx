// The Grid: a matrix whose cells light up with counts (co-occurrence, attention, similarity).
import React from "react";
import { useCurrentFrame } from "remotion";
import { progress } from "../lib/anim";
import { color, font, size } from "../style";

export const Grid: React.FC<{
  rows: string[];
  cols: string[];
  values: number[][];
  highlight?: [number, number][];
  at?: number; // frame when the cells start filling (row by row)
  cell?: number;
  left?: number;
  top?: number;
  showValues?: boolean;
  fill?: string;
}> = ({ rows, cols, values, highlight = [], at = 0, cell = 110, left, top = 260, showValues = true, fill = color.primary }) => {
  const frame = useCurrentFrame();
  const max = Math.max(1e-9, ...values.flat().map(Math.abs));
  const labelW = 220;
  const x0 = left ?? (size.width - labelW - cell * cols.length) / 2;
  return (
    <div style={{ position: "absolute", left: x0, top, fontFamily: font.sans }}>
      {cols.map((c, j) => (
        <div key={c} style={{ position: "absolute", left: labelW + j * cell, top: -56, width: cell, textAlign: "center", color: color.muted, fontSize: size.minText }}>{c}</div>
      ))}
      {rows.map((r, i) => (
        <React.Fragment key={r}>
          <div style={{ position: "absolute", left: 0, top: i * cell + cell / 2 - 24, width: labelW - 20, textAlign: "right", color: color.text, fontSize: size.label }}>{r}</div>
          {cols.map((_, j) => {
            const t = progress(frame, at + (i * cols.length + j) * 3, 15);
            const v = values[i][j];
            const hot = highlight.some(([a, b]) => a === i && b === j);
            return (
              <div key={j} style={{ position: "absolute", left: labelW + j * cell, top: i * cell, width: cell - 8, height: cell - 8, borderRadius: 12, background: v < 0 ? color.negative : fill, opacity: 0.12 + 0.88 * t * (Math.abs(v) / max), outline: hot ? `4px solid ${color.secondary}` : undefined }}>
                {showValues && (
                  <div style={{ textAlign: "center", lineHeight: `${cell - 8}px`, fontSize: size.minText, color: color.text, opacity: t, fontWeight: 600 }}>{Number.isInteger(v) ? v : v.toFixed(2)}</div>
                )}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};
