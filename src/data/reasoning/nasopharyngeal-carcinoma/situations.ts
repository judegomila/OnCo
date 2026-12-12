import type { Situation } from "@/lib/reasoning/situation";

export const npc: Situation = { cancer: "nasopharyngeal" };
/** Before any curative treatment, in the groups the trials enrolled. */
export const locallyAdvanced: Situation = { ...npc, npcSetting: ["locoregionally-advanced-untreated"] };
/** GEM2012 enrolled T3-4N1 or N2-3 (seventh edition staging). */
export const gemInduction: Situation = { ...locallyAdvanced, npcRiskGroup: ["n2-3-or-t4n1", "t3n1"] };
/** CONTINUUM left out T3-4N0 and T3N1; DIPPER enrolled T4N1 or N2-3. */
export const highRisk: Situation = { ...locallyAdvanced, npcRiskGroup: ["n2-3-or-t4n1"] };
export const afterCurative: Situation = { ...npc, npcSetting: ["after-induction-chemoradiotherapy"], npcRiskGroup: ["n2-3-or-t4n1"] };
/** Recurrent or metastatic disease with no earlier systemic treatment for it. */
export const firstLine: Situation = { ...npc, npcSetting: ["recurrent-or-metastatic"], npcPriorSystemic: ["none"] };
/** The first-line antibody trials also left out people who had had a PD-1 or PD-L1 antibody. */
export const firstLineAntibody: Situation = { ...firstLine, npcPriorPd1: ["none"] };
export const afterPlatinum: Situation = { ...npc, npcSetting: ["recurrent-or-metastatic"], npcPriorSystemic: ["platinum"], npcPriorPd1: ["none"] };
