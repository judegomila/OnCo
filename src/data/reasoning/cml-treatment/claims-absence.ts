import type { ClaimInput } from "@/lib/reasoning/argument";
import { arms } from "./bindings";
import { id } from "./cohorts";
import * as s from "./situations";

const on = "2026-12-12";
function registry(interventions: string, found: number, reading: string) {
  const params = new URLSearchParams({ "query.cond": "CML", "query.intr": interventions,
    "filter.advanced": "AREA[DesignAllocation]RANDOMIZED", pageSize: "100", countTotal: "true" });
  return { registry: "clinicaltrials.gov" as const, on, found, reading,
    query: decodeURIComponent(params.toString().replaceAll("+", " ")), url: "https://clinicaltrials.gov/api/v2/studies?" + params };
}
function pubmed(query: string, found: number, reading: string) {
  return { registry: "pubmed" as const, on, found, reading, query, url: "https://pubmed.ncbi.nlm.nih.gov/?" + new URLSearchParams({ term: query }) };
}

export const absenceClaims: ClaimInput[] = [
  {
    id: id("no-t315i-head-to-head"), kind: "absence", situation: s.t315i,
    intervention: arms.asciminib.intervention, comparator: arms.optic.intervention,
    statement: "The searches found no randomised head-to-head comparison of asciminib and ponatinib in chronic-phase CML with T315I.",
    searches: [
      registry("asciminib AND ponatinib", 0, "No randomised CML registration matched both interventions, even without requiring T315I."),
      pubmed("asciminib[tiab] AND ponatinib[tiab] AND T315I[tiab] AND (randomized controlled trial[pt] OR random*[tiab])", 4,
        "Three articles discussed treatment choices or emerging agents. The randomised study compared doses of olverembatinib after earlier treatment."),
    ],
  },
  {
    id: id("no-second-generation-os"), kind: "absence", situation: s.first, outcome: { endpoint: "overall-survival" },
    intervention: [{ kind: "strategy", id: "first-line-second-generation-tki" }], comparator: ["imatinib"],
    statement: "The searches found no randomised trial demonstrating longer overall survival with first-line dasatinib, nilotinib or bosutinib than with imatinib in chronic-phase CML.",
    searches: [
      registry("imatinib AND (dasatinib OR nilotinib OR bosutinib)", 37,
        "The registrations included DASISION, ENESTnd and BFORE, studies of switching after prior treatment and studies without posted results. Registration alone cannot establish a survival benefit."),
      pubmed('(CML[tiab] OR "chronic myeloid leukemia"[tiab]) AND imatinib[tiab] AND (dasatinib[tiab] OR nilotinib[tiab] OR bosutinib[tiab]) AND ("newly diagnosed"[tiab] OR frontline[tiab] OR first-line[tiab]) AND "overall survival"[tiab] AND randomized controlled trial[pt]', 14,
        "Direct comparisons included DASISION and ENESTnd. Survival associations with early response, indirect comparisons and results after imatinib failure do not establish a first-line survival advantage. The abstract filter misses BFORE, whose full report describes similar survival without formal testing."),
    ],
  },
];
