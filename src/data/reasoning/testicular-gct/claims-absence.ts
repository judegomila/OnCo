import type { ClaimInput } from "@/lib/reasoning/argument";
import { nodeDissection, nodeRadiotherapy, surveillance, tip } from "./bindings";
import { tgctId } from "./cohorts";
import * as s from "./situations";

export const checkedOn = "2026-12-12";

const fields = "NCTId,BriefTitle,InterventionName,ArmGroupLabel,DesignAllocation,StudyType,Phase,OverallStatus";
type Search = NonNullable<ClaimInput["searches"]>[number];

function registry(condition: string, interventions: string, found: number, reading: string, ongoingTrials?: string[]): Search {
  const query = `query.cond=${condition}&query.intr=${interventions}`;
  return {
    registry: "clinicaltrials.gov", on: checkedOn, query, found, reading, ...(ongoingTrials && { ongoingTrials }),
    url: "https://clinicaltrials.gov/api/v2/studies?" + query.replaceAll(" ", "+") + "&countTotal=true&pageSize=1000&fields=" + encodeURIComponent(fields),
  };
}

function pubmed(query: string, found: number, reading: string): Search {
  return { registry: "pubmed", on: checkedOn, query, found, reading, url: "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(query) };
}

export const surveillanceGap: ClaimInput = {
  id: tgctId("no-surveillance-vs-carboplatin"), kind: "absence", situation: s.stageOneSeminoma,
  intervention: [surveillance], comparator: ["carboplatin"],
  statement: "The dated registry and literature searches found no randomised comparison of active surveillance with single-dose carboplatin for stage I seminoma.",
  searches: [
    registry("stage I seminoma", "carboplatin AND surveillance", 1,
      "The one record randomises between chemotherapy regimens in people who need chemotherapy. It does not assign surveillance against carboplatin."),
    pubmed("stage I seminoma AND surveillance AND carboplatin AND randomized controlled trial[pt]", 0, "No record was returned."),
  ],
};

export const stageTwoGap: ClaimInput = {
  id: tgctId("no-stage-ii-deescalation-comparison"), kind: "absence", situation: s.stageTwo,
  intervention: [nodeDissection], comparator: ["carboplatin", nodeRadiotherapy],
  statement: "The dated registry and literature searches found no randomised comparison of primary lymph node surgery with carboplatin and radiotherapy for stage IIA or IIB seminoma.",
  searches: [
    registry("seminoma", "retroperitoneal lymph node dissection AND carboplatin", 2,
      "Neither record randomises between surgery and carboplatin with radiotherapy."),
    registry("seminoma", "retroperitoneal lymph node dissection AND radiotherapy", 2,
      "Neither record randomises between surgery and radiotherapy."),
    pubmed("seminoma AND (retroperitoneal lymph node dissection) AND (carboplatin OR radiotherapy) AND randomized controlled trial[pt]", 1,
      "The one record is an older general article on testicular carcinoma, not a comparison of these treatments."),
    pubmed("seminoma AND stage II AND involved-node radiotherapy AND randomized controlled trial[pt]", 0, "No record was returned."),
  ],
};

export const salvageGap: ClaimInput = {
  id: tgctId("no-reported-tip-vs-high-dose"), kind: "absence", situation: s.relapsed,
  intervention: tip, comparator: [{ kind: "strategy", id: "high-dose-chemotherapy-with-stem-cell-support" }],
  statement: "The dated searches found no published randomised comparison of paclitaxel, ifosfamide and cisplatin with high-dose chemotherapy and stem cell support. The TIGER trial is testing it and had posted no results.",
  searches: [
    registry("germ cell tumor", "TIP AND TI-CE", 1,
      "The one record is TIGER, a randomised trial that was closed to new patients with no results posted. An earlier randomised trial (PubMed 15928070) compared different standard and high-dose regimens.",
      ["NCT02375204"]),
    pubmed('germ cell tumor AND (TIP OR paclitaxel ifosfamide cisplatin) AND (TI-CE OR "high-dose chemotherapy") AND randomized controlled trial[pt]', 4,
      "The four records report marker-guided first treatment for poor-prognosis disease or a protective drug given with chemotherapy. None compares these salvage regimens."),
  ],
};
