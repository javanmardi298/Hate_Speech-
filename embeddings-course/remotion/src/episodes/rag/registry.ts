// RAG episodes with their own scenes (bible 3.10 Step 4: one composition per episode, RAGEpNN).
// Episodes not listed here render as an animatic (generic title, Notebook, recap and end screen).
import type { EpisodeDefinition } from "../Episode";
import { ragEp01 } from "./RAGEp01";
import { ragEp02 } from "./RAGEp02";
import { ragEp03 } from "./RAGEp03";
import { ragEp04 } from "./RAGEp04";
import { ragEp05 } from "./RAGEp05";
import { ragEp06 } from "./RAGEp06";
import { ragEp07 } from "./RAGEp07";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: ragEp01, 2: ragEp02, 3: ragEp03, 4: ragEp04, 5: ragEp05, 6: ragEp06, 7: ragEp07 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
