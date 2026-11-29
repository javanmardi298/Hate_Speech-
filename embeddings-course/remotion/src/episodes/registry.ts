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

const placeholder: EpisodeDefinition = {
  scenes: {},
  keyScene: "s01",
  recapLabels: ["Takeaway one", "Takeaway two", "Takeaway three"],
  thumbnailWords: "",
};

export const definitions: Record<number, EpisodeDefinition> = { 1: ep01, 2: ep02, 3: ep03, 4: ep04, 5: ep05, 6: ep06, 7: ep07 };
export const definitionFor = (n: number): EpisodeDefinition => definitions[n] ?? placeholder;
