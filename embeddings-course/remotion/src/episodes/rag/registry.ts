// RAG episodes with their own scenes (bible 3.10 Step 4: one composition per episode, RAGEpNN).
// Episodes not listed here render as an animatic (generic title, Notebook, recap and end screen).
import type { EpisodeDefinition } from "../Episode";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = {};
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
