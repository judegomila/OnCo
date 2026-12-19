import type { Cohort } from "@/lib/reasoning/argument";

export const id = (key: string) => "cml-" + key;

function cohort(key: string, trial: string, n: number, description: string, parent?: string): Cohort {
  return { id: id(key), trial, n, description, ...(parent ? { containedIn: id(parent) } : {}) };
}

export const cohorts: Cohort[] = [
  cohort("iris", "cml-iris", 1106, "Randomised chronic-phase IRIS population"),
  cohort("iris-imatinib", "cml-iris", 553, "Assigned imatinib at diagnosis", "iris"),
  cohort("dasision", "dasision", 519, "Randomised in DASISION as reported in the final publication"),
  cohort("dasision-treated", "dasision", 516, "Received dasatinib or imatinib", "dasision"),
  cohort("enestnd", "cml-enestnd", 846, "Randomised to either dose of nilotinib or imatinib"),
  cohort("enestnd-treated", "cml-enestnd", 836, "Cardiovascular safety population across the three groups", "enestnd"),
  cohort("bfore", "cml-bfore", 536, "Randomised to bosutinib or imatinib"),
  cohort("bfore-treated", "cml-bfore", 533, "Received study treatment", "bfore"),
  cohort("asc4first", "nct04971226", 405, "Randomised across both preselected treatment strata"),
  // Preselected arms in ASC4FIRST (Table 3, https://www.ema.europa.eu/en/documents/product-information/scemblix-epar-product-information_en.pdf).
  cohort("asc4first-imatinib", "nct04971226", 203, "Imatinib preselected before randomisation", "asc4first"),
  cohort("asc4first-second-generation", "nct04971226", 202, "Second-generation TKI preselected before randomisation", "asc4first"),
  cohort("ascembl", "cml-ascembl", 233, "Randomised after at least two prior kinase inhibitors"),
  cohort("ascembl-treated", "cml-ascembl", 232, "Received asciminib or bosutinib", "ascembl"),
  cohort("pace", "cml-pace", 270, "Chronic-phase CML subset of the mixed leukaemia trial"),
  cohort("pace-evaluable", "cml-pace", 267, "Evaluable for response in chronic phase", "pace"),
  cohort("optic", "cml-optic", 283, "Randomised across three starting doses of ponatinib"),
  cohort("optic-evaluable", "cml-optic", 277, "Measurable BCR::ABL1 across the three dose groups", "optic"),
  cohort("optic-t315i", "cml-optic", 64, "Baseline T315I in the cumulative response analysis", "optic-evaluable"),
  cohort("asciminib-t315i", "cml-asciminib-phase-1", 48, "Previously treated chronic-phase CML with T315I receiving asciminib monotherapy"),
  cohort("asciminib-evaluable", "cml-asciminib-phase-1", 45, "Evaluable for major molecular response", "asciminib-t315i"),
  cohort("stim1", "cml-stim1", 100, "Sustained undetectable disease before stopping imatinib"),
  cohort("euro-ski-interim", "cml-euro-ski", 755, "Evaluable after stopping in the interim analysis"),
  // The final report uses a different analysis population. Do not assume exact nesting.
  { ...cohort("euro-ski-final", "cml-euro-ski", 678, "Evaluable at month 36"), overlapsWith: [id("euro-ski-interim")] },
];
