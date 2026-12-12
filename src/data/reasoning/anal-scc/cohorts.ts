import type { Cohort } from "@/lib/reasoning/argument";

export const id = (key: string) => "anal-scc-" + key;

function cohort(key: string, trial: string, n: number, description: string, parent?: string): Cohort {
  return { id: id(key), trial, n, description, ...(parent ? { containedIn: id(parent) } : {}) };
}

export const cohorts: Cohort[] = [
  cohort("act-i", "ukcccr-act-i", 585, "Randomised in the original UKCCCR trial"),
  cohort("act-update", "ukcccr-act-i", 577, "Participants in the long-term report", "act-i"),
  cohort("rtog", "rtog-98-11", 682, "Enrolled in RTOG 98-11"),
  cohort("rtog-original", "rtog-98-11", 644, "Assessable in the initial report", "rtog"),
  cohort("rtog-update", "rtog-98-11", 649, "Analysable in the long-term report", "rtog"),
  cohort("act-ii", "act-ii", 940, "Randomised across both ACT II comparisons"),
  // The abstract gives the denominators by arm only.
  { id: id("act-ii-response"), trial: "act-ii", containedIn: id("act-ii"), description: "Evaluable for complete response at 26 weeks" },
  cohort("interaact", "interaact", 91, "Randomised before systemic therapy for advanced disease"),
  cohort("podium", "pod1um-303", 308, "Randomised to retifanlimab or placebo with carboplatin and paclitaxel"),
  cohort("nci", "nci9673", 37, "Single-arm nivolumab cohort with refractory metastatic disease"),
  cohort("keynote", "keynote-158", 112, "Treated anal cancer cohort with a tissue sample evaluable for PD-L1"),
  cohort("anchor", "anchor", 4459, "People living with HIV randomised after biopsy confirmation of anal HSIL"),
  cohort("anchor-analysis", "anchor", 4446, "Included in the analysis of progression to anal cancer", "anchor"),
];
