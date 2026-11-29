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
import { ep19 } from "./Ep19";
import { ep20 } from "./Ep20";
import { ep21 } from "./Ep21";
import { ep22 } from "./Ep22";
import { ep23 } from "./Ep23";
import { ep24 } from "./Ep24";
import { ep25 } from "./Ep25";
import { ep26 } from "./Ep26";
import { ep27 } from "./Ep27";
import { ep28 } from "./Ep28";
import { ep29 } from "./Ep29";
import { ep30 } from "./Ep30";
import { ep31 } from "./Ep31";
import { ep32 } from "./Ep32";

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: ep01, 2: ep02, 3: ep03, 4: ep04, 5: ep05, 6: ep06, 7: ep07, 8: ep08, 9: ep09, 10: ep10, 11: ep11, 12: ep12, 13: ep13, 14: ep14, 15: ep15, 16: ep16, 17: ep17, 18: ep18, 19: ep19, 20: ep20, 21: ep21, 22: ep22, 23: ep23, 24: ep24, 25: ep25, 26: ep26, 27: ep27, 28: ep28, 29: ep29, 30: ep30, 31: ep31, 32: ep32 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
