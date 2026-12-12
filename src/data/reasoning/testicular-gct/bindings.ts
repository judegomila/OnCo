import type { Endpoint, ResultBindingInput } from "@/lib/reasoning/argument";
import type { InterventionItem } from "@/lib/reasoning/intervention";
import type { Situation } from "@/lib/reasoning/situation";
import { tgctId } from "./cohorts";
import * as s from "./situations";

export const surveillance: InterventionItem = { kind: "observation", id: "active-surveillance" };
export const fieldRadiotherapy: InterventionItem = { kind: "radiotherapy", id: "para-aortic-radiotherapy" };
export const nodeRadiotherapy: InterventionItem = { kind: "radiotherapy", id: "involved-node-radiotherapy" };
export const nodeDissection: InterventionItem = { kind: "procedure", id: "retroperitoneal-lymph-node-dissection" };
export const bep: InterventionItem[] = ["bleomycin", "etoposide", "cisplatin"];
export const ep: InterventionItem[] = ["etoposide", "cisplatin"];
export const doseDense: InterventionItem[] = ["paclitaxel", "bleomycin", "etoposide", "cisplatin", "oxaliplatin", "ifosfamide"];
export const tip: InterventionItem[] = ["paclitaxel", "ifosfamide", "cisplatin"];

type Arm = Pick<ResultBindingInput, "intervention" | "comparator" | "comparatorKind" | "regimen">;
const none = (intervention: InterventionItem[]): Arm => ({ intervention, comparator: [], comparatorKind: "none" });
const active = (intervention: InterventionItem[], comparator: InterventionItem[], regimen?: string): Arm =>
  ({ intervention, comparator, comparatorKind: "active", ...(regimen && { regimen }) });

export const arms = {
  te19: active(["carboplatin"], [fieldRadiotherapy]),
  surveillance: none([surveillance]),
  oneCycle: none(bep),
  sems: none([nodeDissection]),
  sakk: none(["carboplatin", nodeRadiotherapy]),
  dewit: active(bep, bep, "3-cycles-vs-4-cycles"),
  culine: active(bep, ep, "3-cycles-bep-vs-4-cycles-ep"),
  getug13: active(doseDense, bep),
  igcccg: none(ep),
  tip: none(tip),
};

function bind(arm: keyof typeof arms, population: Situation, endpoint: Endpoint, ...ids: string[]) {
  return ids.map(id => ({ result: tgctId(id), population, endpoint, ...arms[arm] }));
}

export const bindings = [
  ...bind("te19", s.stageOneSeminoma, "recurrence-free-survival", "te19-rfr-5y", "te19-rfr-hr"),
  ...bind("te19", s.stageOneSeminoma, "second-primary", "te19-contralateral-hr"),
  ...bind("surveillance", s.stageOneSeminoma, "time-to-recurrence", "surv-seminoma-relapse"),
  ...bind("surveillance", s.stageOneNonSeminoma, "time-to-recurrence", "surv-nsgct-relapse"),
  ...bind("surveillance", s.stageOne, "disease-specific-survival", "surv-dss-5y"),
  ...bind("oneCycle", s.highRiskStageOne, "time-to-recurrence", "111-recurrence-2y"),
  ...bind("oneCycle", s.highRiskStageOne, "adverse-event", "111-febrile-neutropenia"),
  ...bind("sems", s.stageTwoSmallNodes, "recurrence-free-survival", "sems-rfs-2y"),
  ...bind("sems", s.stageTwoSmallNodes, "adverse-event", "sems-short-complications"),
  ...bind("sakk", s.stageTwo, "progression-free-survival", "sakk-pfs-3y"),
  ...bind("sakk", s.stageTwo, "adverse-event", "sakk-neutropenia"),
  ...bind("dewit", s.good, "progression-free-survival", "dewit-pfs-2y"),
  ...bind("culine", s.goodNonSeminoma, "event-free-survival", "culine-efs-4y"),
  ...bind("culine", s.goodNonSeminoma, "overall-survival", "culine-os"),
  ...bind("getug13", s.slowDecline, "progression-free-survival", "getug13-pfs-3y", "getug13-pfs-hr", "getug13-pfs-5y", "getug13-pfs-5y-hr"),
  ...bind("getug13", s.slowDecline, "adverse-event", "getug13-neurotoxicity"),
  ...bind("getug13", s.slowDecline, "overall-survival", "getug13-os-5y", "getug13-os-hr"),
  ...bind("getug13", s.slowDecline, "treatment-received", "getug13-salvage-hdct"),
  ...bind("igcccg", s.goodNonSeminoma, "progression-free-survival", "igcccg-ns-good-pfs"),
  ...bind("igcccg", s.goodNonSeminoma, "overall-survival", "igcccg-ns-good-os"),
  ...bind("igcccg", s.intermediateNonSeminoma, "progression-free-survival", "igcccg-ns-int-pfs"),
  ...bind("igcccg", s.intermediateNonSeminoma, "overall-survival", "igcccg-ns-int-os"),
  ...bind("igcccg", s.poorNonSeminoma, "progression-free-survival", "igcccg-ns-poor-pfs"),
  ...bind("igcccg", s.poorNonSeminoma, "overall-survival", "igcccg-ns-poor-os"),
  ...bind("igcccg", s.goodSeminoma, "progression-free-survival", "igcccg-sem-good-pfs"),
  ...bind("igcccg", s.goodSeminoma, "overall-survival", "igcccg-sem-good-os"),
  ...bind("igcccg", s.intermediateSeminoma, "progression-free-survival", "igcccg-sem-int-pfs"),
  ...bind("igcccg", s.intermediateSeminoma, "overall-survival", "igcccg-sem-int-os"),
  ...bind("tip", s.relapsed, "complete-response", "tip-cr"),
  ...bind("tip", s.relapsed, "progression-free-survival", "tip-pfs-2y"),
] satisfies ResultBindingInput[];
