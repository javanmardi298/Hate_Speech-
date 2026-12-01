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
import { ragEp08 } from "./RAGEp08";
import { ragEp09 } from "./RAGEp09";
import { ragEp10 } from "./RAGEp10";
import { ragEp11 } from "./RAGEp11";
import { ragEp12 } from "./RAGEp12";
import { ragEp13 } from "./RAGEp13";
import { ragEp14 } from "./RAGEp14";
import { ragEp15 } from "./RAGEp15";
import { ragEp16 } from "./RAGEp16";
import { ragEp17 } from "./RAGEp17";
import { ragEp18 } from "./RAGEp18";
import { ragEp19 } from "./RAGEp19";
import { ragEp20 } from "./RAGEp20";
import { ragEp21 } from "./RAGEp21";
import { ragEp22 } from "./RAGEp22";
import { ragEp23 } from "./RAGEp23";
import { ragEp24 } from "./RAGEp24";
import { ragEp25 } from "./RAGEp25";
import { ragEp26 } from "./RAGEp26";
import { ragEp27 } from "./RAGEp27";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: ragEp01, 2: ragEp02, 3: ragEp03, 4: ragEp04, 5: ragEp05, 6: ragEp06, 7: ragEp07, 8: ragEp08, 9: ragEp09, 10: ragEp10, 11: ragEp11, 12: ragEp12, 13: ragEp13, 14: ragEp14, 15: ragEp15, 16: ragEp16, 17: ragEp17, 18: ragEp18, 19: ragEp19, 20: ragEp20, 21: ragEp21, 22: ragEp22, 23: ragEp23, 24: ragEp24, 25: ragEp25, 26: ragEp26, 27: ragEp27 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
