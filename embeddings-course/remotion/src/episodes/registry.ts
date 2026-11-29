// Episodes with their own scenes. Episodes not listed here still get an animatic
// (title sting, Notebook panels, recap and end screen are generic; other scenes
// show the VISUAL direction as a placeholder).
import type { EpisodeDefinition } from "./Episode";
import { ep01 } from "./Ep01";
import { ep02 } from "./Ep02";
import { ep03 } from "./Ep03";
import { ep04 } from "./Ep04";
import { ep05 } from "./Ep05";
import { ep06 } from "./Ep06";
import { ep07 } from "./Ep07";
import { ep08 } from "./Ep08";
import { ep09 } from "./Ep09";
import { ep10 } from "./Ep10";
import { ep11 } from "./Ep11";
import { ep12 } from "./Ep12";
import { ep13 } from "./Ep13";
import { ep14 } from "./Ep14";
import { ep15 } from "./Ep15";
import { ep16 } from "./Ep16";
import { ep17 } from "./Ep17";
import { ep18 } from "./Ep18";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: ep01, 2: ep02, 3: ep03, 4: ep04, 5: ep05, 6: ep06, 7: ep07, 8: ep08, 9: ep09, 10: ep10, 11: ep11, 12: ep12, 13: ep13, 14: ep14, 15: ep15, 16: ep16, 17: ep17, 18: ep18 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
