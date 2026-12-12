import type { Situation } from "@/lib/reasoning/situation";

// Only the model spans the family. Every intervention requires a specific diagnosis.
export const local: Situation = { cancer: "localised-anal-cancer", clinicalStage: ["I", "II", "III"] };
const advanced: Situation = {
  cancer: "metastatic-anal-cancer", analExtent: ["inoperable-local-recurrence", "metastatic"],
};
export const first: Situation = { ...advanced, phase: ["metastatic-first-line"] };
export const combination: Situation = { ...first, performanceStatus: ["0-1"], analPriorPd1: ["none"] };
// These studies do not establish a switch between antibodies after first-line retifanlimab.
export const refractory: Situation = { ...advanced, phase: ["metastatic-later-line"], analPriorPd1: ["none"] };
export const metastatic: Situation = { ...refractory, analExtent: ["metastatic"] };
export const precursor: Situation = { cancer: "anal-hsil-precursor", analHsilPopulation: ["hiv-age-35-plus-biopsy-confirmed"] };
