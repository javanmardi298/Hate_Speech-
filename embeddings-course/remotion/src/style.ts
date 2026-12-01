// The only place for style constants (guide 3.2 and the rule in 3.10).
// Fonts are local files (public/fonts, SIL OFL), so renders never depend on the network.
import { continueRender, delayRender, staticFile } from "remotion";

const FONTS = [
  { family: "Inter", file: "Inter-latin.woff2", weight: "100 900" },
  { family: "Inter", file: "Inter-latin-ext.woff2", weight: "100 900" },
  { family: "Vazirmatn", file: "Vazirmatn-arabic.woff2", weight: "100 900" },
  { family: "JetBrains Mono", file: "JetBrainsMono-latin.woff2", weight: "100 800" },
  { family: "JetBrains Mono", file: "JetBrainsMono-latin-ext.woff2", weight: "100 800" },
];

if (typeof document !== "undefined") {
  const handle = delayRender("Loading local fonts");
  Promise.all(
    FONTS.map((f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format("woff2")`, { weight: f.weight });
      (document.fonts as unknown as { add: (f: FontFace) => void }).add(face);
      return face.load();
    }),
  ).then(() => continueRender(handle), (e) => { console.error(e); continueRender(handle); });
}

export const color = {
  background: "#0F1420",
  primary: "#4FD1C5", // vectors, the main idea
  secondary: "#F6AD55", // context, comparison
  tertiary: "#B794F4", // second language, second model
  negative: "#FC8181", // negative or wrong
  text: "#F7FAFC",
  muted: "#718096", // muted text and grids
  panel: "#151B2B", // Notebook panel fill (a step above the background)
  panelBorder: "#2D3748",
} as const;

export const font = {
  sans: "Inter, Vazirmatn, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const size = {
  width: 1920,
  height: 1080,
  fps: 30,
  minText: 36, // minimum on-screen text size at 1080p
  label: 40,
  heading: 64,
  code: 30, // Notebook code: 30 px or more
  chip: 36,
  safe: 0.9, // 90 % safe area
} as const;

export const safeArea = {
  left: (size.width * (1 - size.safe)) / 2,
  top: (size.height * (1 - size.safe)) / 2,
  width: size.width * size.safe,
  height: size.height * size.safe,
};

export const timing = {
  fadeSec: 0.6,
  growSec: 1.0,
  staggerSec: 0.35,
  titleStingSec: 3.5,
  endScreenSec: 20,
} as const;

/** Channel series (bible 3.12). One voice, one palette, one motif library for all of them. */
export const seriesInfo: Record<string, { code: string; title: string }> = {
  emb: { code: "EMB", title: "Embeddings, Explained" },
  lm: { code: "LM", title: "Language Models, Explained" },
  rag: { code: "RAG", title: "RAG, Explained" },
};

/** Recording month for the DateStamp (bible 3.6, 3.10): the build month of these renders. */
export const recordingMonth = "Dec 2026";

export const limits = { words: 8, codeLines: 10, codeChars: 72, outputLines: 6 } as const;

// Ease-in-out motion only (3.2 rule 4): no fast zooms, shakes or bounces.
export const easeInOut = [0.45, 0, 0.55, 1] as const;
export const easeOut = [0.16, 1, 0.3, 1] as const;

// Music bed level relative to full scale; ducked 20–25 dB under the voice (3.3).
export const music = { underVoiceDb: -24, betweenDb: -18, fadeSec: 1.5 } as const;
