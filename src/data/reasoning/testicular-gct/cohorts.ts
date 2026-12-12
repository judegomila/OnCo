import type { Cohort } from "@/lib/reasoning/argument";

export const tgctId = (id: string) => `tgct-${id}`;

function cohort(id: string, n: number, description: string, trial?: string, parent?: string): Cohort {
  return { id: tgctId(id), description, n, ...(trial && { trial }), ...(parent && { containedIn: tgctId(parent) }) };
}

export const cohorts: Cohort[] = [
  // The 2011 report prints 1,447 randomised beside arms of 573 and 904; the 2005 report gives 1,477, which the arms add to.
  cohort("te19-itt", 1477, "MRC TE19/EORTC 30982 randomised patients", "mrc-te19"),
  cohort("surv-all", 2483, "Pooled clinical stage I patients on active surveillance"),
  cohort("surv-seminoma", 1344, "Pooled stage I seminoma patients on active surveillance", undefined, "surv-all"),
  cohort("surv-nsgct", 1139, "Pooled stage I non-seminoma patients on active surveillance", undefined, "surv-all"),
  cohort("111", 246, "111 study registered patients", "111-study"),
  cohort("sems", 55, "SEMS enrolled patients", "sems-trial"),
  cohort("sakk", 116, "SAKK 01/10 eligible patients who started treatment", "sakk-01-10"),
  cohort("dewit", 812, "EORTC and MRC randomised good-prognosis patients", "eortc-mrc-bep-three-versus-four"),
  cohort("culine", 257, "GETUG T93BP assessable patients", "getug-t93bp"),
  cohort("getug13-randomised", 203, "GETUG 13 patients with an unfavourable marker decline, randomised", "getug-13"),
  cohort("igcccg-nsgct", 9728, "IGCCCG Update non-seminoma patients"),
  { id: tgctId("igcccg-nsgct-good"), description: "IGCCCG Update good-prognosis non-seminoma patients", containedIn: tgctId("igcccg-nsgct") },
  { id: tgctId("igcccg-nsgct-intermediate"), description: "IGCCCG Update intermediate-prognosis non-seminoma patients", containedIn: tgctId("igcccg-nsgct") },
  { id: tgctId("igcccg-nsgct-poor"), description: "IGCCCG Update poor-prognosis non-seminoma patients", containedIn: tgctId("igcccg-nsgct") },
  cohort("igcccg-seminoma", 2451, "IGCCCG Update seminoma patients"),
  { id: tgctId("igcccg-seminoma-good"), description: "IGCCCG Update good-prognosis seminoma patients", containedIn: tgctId("igcccg-seminoma") },
  { id: tgctId("igcccg-seminoma-intermediate"), description: "IGCCCG Update intermediate-prognosis seminoma patients", containedIn: tgctId("igcccg-seminoma") },
  cohort("tip", 46, "Second-line paclitaxel, ifosfamide and cisplatin study patients", "tip-second-line-gct"),
];
