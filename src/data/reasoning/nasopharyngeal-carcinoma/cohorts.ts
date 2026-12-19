import type { Cohort } from "@/lib/reasoning/argument";

export const npcId = (id: string) => `npc-${id}`;

function cohort(id: string, trial: string, n: number, description: string, parent?: string): Cohort {
  return { id: npcId(id), description, trial, n, ...(parent && { containedIn: npcId(parent) }) };
}

export const cohorts: Cohort[] = [
  cohort("int0099-eligible", "intergroup-0099", 147, "Intergroup 0099 eligible patients in the primary analysis"),
  cohort("gem2012-itt", "gem2012-npc", 480, "GEM2012 randomised patients"),
  cohort("cont-itt", "continuum", 425, "CONTINUUM randomised patients"),
  cohort("dipper-itt", "dipper", 450, "DIPPER randomised patients"),
  cohort("gem2011-itt", "gem20110714", 362, "GEM20110714 randomised patients"),
  cohort("gem2011-safety", "gem20110714", 353, "GEM20110714 patients in the safety analysis", "gem2011-itt"),
  cohort("jup-itt", "jupiter-02", 289, "JUPITER-02 randomised patients"),
  cohort("cap-itt", "captain-1st", 263, "CAPTAIN-1st randomised patients"),
  cohort("r309-itt", "rationale-309", 263, "RATIONALE-309 randomised patients"),
  cohort("kn122-itt", "keynote-122", 233, "KEYNOTE-122 randomised patients"),
  cohort("kn122-safety", "keynote-122", 228, "KEYNOTE-122 treated patients", "kn122-itt"),
  cohort("polaris", "polaris-02", 190, "POLARIS-02 patients with nasopharyngeal carcinoma"),
];
