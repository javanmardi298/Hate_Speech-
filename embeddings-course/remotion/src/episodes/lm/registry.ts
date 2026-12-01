// LM episodes with their own scenes (bible 3.10 Step 4: one composition per episode, LMEpNN).
// Episodes not listed here render as an animatic (generic title, Notebook, recap and end screen).
import type { EpisodeDefinition } from "../Episode";
import { lmEp01 } from "./LMEp01";
import { lmEp02 } from "./LMEp02";
import { lmEp03 } from "./LMEp03";
import { lmEp04 } from "./LMEp04";
import { lmEp05 } from "./LMEp05";
import { lmEp06 } from "./LMEp06";
import { lmEp07 } from "./LMEp07";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: lmEp01, 2: lmEp02, 3: lmEp03, 4: lmEp04, 5: lmEp05, 6: lmEp06, 7: lmEp07 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
