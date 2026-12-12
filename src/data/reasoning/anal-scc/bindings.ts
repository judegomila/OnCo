import type { Endpoint, InterventionItem, ResultBindingInput } from "@/lib/reasoning/argument";
import type { Situation } from "@/lib/reasoning/situation";
import { id } from "./cohorts";
import * as s from "./situations";

const rt: InterventionItem = { kind: "radiotherapy", id: "definitive-radiotherapy" };
const mmc = ["mitomycin", "fluorouracil", rt];
const cp = ["carboplatin", "paclitaxel"];
function contrast(population: Situation, intervention: InterventionItem[], comparator: InterventionItem[] = [],
  comparatorKind: ResultBindingInput["comparatorKind"] = comparator.length ? "active" : "none") {
  return { population, intervention, comparator, comparatorKind };
}

export const arms = {
  act: contrast(s.local, mmc, [rt]),
  // Starting cisplatin before irradiation changes the strategy, even though the drug lists match ACT II.
  rtog: contrast(s.local, mmc, ["cisplatin", "fluorouracil", { ...rt, qualifier: "after-induction" }]),
  actII: contrast(s.local, mmc, ["cisplatin", "fluorouracil", rt]),
  maintenance: contrast(s.local, ["cisplatin", "fluorouracil"], [{ kind: "observation", id: "no-maintenance" }], "observation"),
  interaact: contrast(s.first, cp, ["cisplatin", "fluorouracil"]),
  podium: contrast(s.combination, ["retifanlimab", ...cp], cp, "placebo"),
  nci: contrast(s.metastatic, ["nivolumab"]),
  keynote: contrast(s.refractory, ["pembrolizumab"]),
  anchor: contrast(s.precursor, [{ kind: "strategy", id: "local-hsil-treatment" }],
    [{ kind: "observation", id: "active-monitoring" }], "observation"),
};

function bind(arm: keyof typeof arms, endpoint: Endpoint, ...keys: string[]) {
  return keys.map(key => ({ result: id(key), ...arms[arm], endpoint }));
}

export const bindings = [
  ...bind("act", "local-treatment-failure", "act-local", "act-risk"),
  ...bind("act", "adverse-event", "act-early"),
  ...bind("act", "locoregional-recurrence", "act-relapse"),
  ...bind("rtog", "treatment-received", "rtog-colostomy"),
  ...bind("rtog", "disease-free-survival", "rtog-dfs"),
  ...bind("rtog", "overall-survival", "rtog-os"),
  ...bind("actII", "clinical-complete-response", "act-ii-cr"),
  ...bind("actII", "adverse-event", "act-ii-blood"),
  ...bind("maintenance", "progression-free-survival", "act-ii-maintenance"),
  ...bind("interaact", "objective-response", "interaact-orr"),
  ...bind("interaact", "adverse-event", "interaact-sae"),
  ...bind("interaact", "overall-survival", "interaact-os"),
  ...bind("podium", "progression-free-survival", "podium-pfs", "podium-hr"),
  ...bind("podium", "adverse-event", "podium-sae"),
  ...bind("nci", "objective-response", "nci-orr"),
  ...bind("keynote", "objective-response", "keynote-orr"),
  ...bind("keynote", "adverse-event", "keynote-sae"),
  ...bind("anchor", "clinical-progression", "anchor-incidence"),
] satisfies ResultBindingInput[];
