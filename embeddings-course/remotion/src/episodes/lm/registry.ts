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
import { lmEp08 } from "./LMEp08";
import { lmEp09 } from "./LMEp09";
import { lmEp10 } from "./LMEp10";
import { lmEp11 } from "./LMEp11";
import { lmEp12 } from "./LMEp12";
import { lmEp13 } from "./LMEp13";
import { lmEp14 } from "./LMEp14";
import { lmEp15 } from "./LMEp15";
import { lmEp16 } from "./LMEp16";
import { lmEp17 } from "./LMEp17";
import { lmEp18 } from "./LMEp18";
import { lmEp19 } from "./LMEp19";
import { lmEp20 } from "./LMEp20";
import { lmEp21 } from "./LMEp21";
import { lmEp22 } from "./LMEp22";
import { lmEp23 } from "./LMEp23";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: lmEp01, 2: lmEp02, 3: lmEp03, 4: lmEp04, 5: lmEp05, 6: lmEp06, 7: lmEp07, 8: lmEp08, 9: lmEp09, 10: lmEp10, 11: lmEp11, 12: lmEp12, 13: lmEp13, 14: lmEp14, 15: lmEp15, 16: lmEp16, 17: lmEp17, 18: lmEp18, 19: lmEp19, 20: lmEp20, 21: lmEp21, 22: lmEp22, 23: lmEp23 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
