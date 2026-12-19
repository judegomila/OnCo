import type { ClaimInput } from "@/lib/reasoning/argument";
import { npcId } from "./cohorts";
import * as s from "./situations";

export const checkedOn = "2026-12-12";

const fields = "NCTId,BriefTitle,InterventionName,ArmGroupLabel,DesignAllocation,StudyType,Phase,OverallStatus";
type Search = NonNullable<ClaimInput["searches"]>[number];

function registry(interventions: string, found: number, reading: string): Search {
  const query = "query.cond=nasopharyngeal carcinoma&query.intr=" + interventions;
  return {
    registry: "clinicaltrials.gov", on: checkedOn, query, found, reading,
    url: "https://clinicaltrials.gov/api/v2/studies?" + query.replaceAll(" ", "+") + "&countTotal=true&pageSize=1000&fields=" + encodeURIComponent(fields),
  };
}

function pubmed(query: string, reading: string): Search {
  return { registry: "pubmed", on: checkedOn, query, found: 0, reading, url: "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(query) };
}

const none = "No randomised publication comparing the two was returned.";

export const antibodyGap: ClaimInput = {
  id: npcId("no-first-line-antibody-comparison"), kind: "absence", situation: s.firstLineAntibody,
  intervention: ["toripalimab"], comparator: ["camrelizumab", "tislelizumab"],
  statement: "The dated registry and literature searches found no randomised comparison of toripalimab, camrelizumab and tislelizumab against one another as first treatment with gemcitabine and cisplatin.",
  searches: [
    registry("toripalimab AND tislelizumab", 7,
      "The records allow more than one antibody or test other questions, such as the timing of radiotherapy, local ablation or treatment after resistance. None assigns people to one of these antibodies against the other."),
    registry("toripalimab AND camrelizumab", 9,
      "The records test radiotherapy dose or timing, local ablation, other drugs or single groups. None assigns people to one of these antibodies against the other."),
    registry("camrelizumab AND tislelizumab", 6,
      "The records test the timing of radiotherapy, local ablation or other drugs, or have a single group. None assigns people to one of these antibodies against the other."),
    pubmed("(toripalimab AND tislelizumab) AND nasopharyngeal AND randomized controlled trial[pt]", none),
    pubmed("(toripalimab AND camrelizumab) AND nasopharyngeal AND randomized controlled trial[pt]", none),
    pubmed("(camrelizumab AND tislelizumab) AND nasopharyngeal AND randomized controlled trial[pt]", none),
  ],
};

export const curativeGap: ClaimInput = {
  id: npcId("no-sintilimab-vs-adjuvant-camrelizumab"), kind: "absence", situation: s.highRisk,
  intervention: ["sintilimab"], comparator: ["camrelizumab"],
  statement: "The dated registry and literature searches found no randomised comparison of sintilimab given with induction and chemoradiotherapy against camrelizumab given afterwards.",
  searches: [
    registry("sintilimab AND camrelizumab", 1,
      "The one record compares local ablation with systemic therapy alone for spread to the liver or lungs. It does not compare the two antibodies or the two timings."),
    pubmed("sintilimab AND camrelizumab AND nasopharyngeal AND randomized controlled trial[pt]", none),
  ],
};
