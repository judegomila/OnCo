import type { ClaimInput } from "@/lib/reasoning/argument";
import { bindings } from "./bindings";
import { salvageGap, stageTwoGap, surveillanceGap } from "./claims-absence";
import { tgctId } from "./cohorts";
import * as s from "./situations";

type Line = NonNullable<ClaimInput["evidence"]>[number];
type Notes = Record<string, string>;

const shared = "Both results describe the same patients, so together they count once.";

function claim(kind: NonNullable<ClaimInput["kind"]>, inference: Line["inference"], id: string, statement: string,
  applicability: Notes = {}, companions: [id: string, applicability?: Notes][] = []): ClaimInput {
  const result = tgctId(id);
  const binding = bindings.find(b => b.result === result);
  if (!binding) throw new Error("Missing testicular germ cell tumour binding for " + result);
  const { intervention, comparator, endpoint, population } = binding;
  const evidence: Line[] = [{ result, direction: "supports", inference, applicability }];
  for (const [companion, notes] of companions) {
    evidence.push({ result: tgctId(companion), direction: "supports", inference, applicability: notes ?? {}, overlapNote: shared });
  }
  const regimen = "regimen" in binding ? binding.regimen as string : undefined;
  return { id: result, kind, situation: population, intervention, comparator, ...(regimen && { regimen }), outcome: { endpoint }, statement, evidence };
}

const effect = (id: string, statement: string, notes?: Notes, companions?: [string, Notes?][]) =>
  claim("effect", "randomized-comparison", id, statement, notes, companions);
const safety = (id: string, statement: string) => claim("safety", "rate-description", id, statement);
const single = (id: string, statement: string) => claim("rate", "single-arm", id, statement);
const series = (id: string, statement: string) => claim("rate", "observational-rate", id, statement);

const pubmed = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
const quoted = (label: string, pmid: string, text: string): Line =>
  ({ quote: { label, url: pubmed(pmid), text, checkedOn: "2026-12-12" }, direction: "supports", inference: "rate-description" });

/** A benchmark: how long people with this risk group lived in the pooled modern series, and how long free of progression. */
function benchmark(key: string, statement: string): ClaimInput {
  return claim("prognosis", "observational-rate", `${key}-os`, statement, {},
    [[`${key}-pfs`, { endpoint: "This line reports progression-free survival, a separate figure from survival." }]]);
}

export const claims: ClaimInput[] = [
  effect("te19-rfr-hr", "For stage I seminoma, one dose of carboplatin was non-inferior to radiotherapy for relapse: at five years 94.7% and 96.0% of people were relapse-free.",
    {}, [["te19-rfr-5y"]]),
  effect("te19-contralateral-hr", "Fewer new germ cell tumours appeared in the other testicle after carboplatin than after radiotherapy."),
  {
    id: tgctId("te19-wellbeing"), kind: "safety", situation: s.stageOneSeminoma, intervention: ["carboplatin"],
    comparator: [{ kind: "radiotherapy", id: "para-aortic-radiotherapy" }],
    statement: "People given carboplatin were less lethargic and less likely to take time off work than people given radiotherapy.",
    evidence: [quoted("MRC TE19 first report", "16039331", "Patients given carboplatin were less lethargic and less likely to take time off work than those given radiotherapy.")],
  },

  series("surv-seminoma-relapse", "In a pooled series of people with stage I seminoma on active surveillance, 13% relapsed."),
  series("surv-nsgct-relapse", "In a pooled series of people with stage I non-seminoma on active surveillance, 19% relapsed."),
  series("surv-dss-5y", "Across stage I seminoma and non-seminoma managed by active surveillance, five-year disease-specific survival was 99.7%."),

  single("111-recurrence-2y", "After one cycle of BEP for high-risk stage I non-seminoma, the two-year rate of malignant recurrence was 1.3%."),
  safety("111-febrile-neutropenia", "Fever with a low white cell count of grade 3 or 4 occurred in 6.8% of people given one cycle of BEP."),

  single("sems-rfs-2y", "After lymph node surgery alone for seminoma with small retroperitoneal nodes, 81% were free of recurrence at two years."),
  safety("sems-short-complications", "Short-term complications of the surgery occurred in 7% of patients."),
  single("sakk-pfs-3y", "With one dose of carboplatin then involved-node radiotherapy for stage IIA or IIB seminoma, three-year progression-free survival was 93.7%."),
  safety("sakk-neutropenia", "Grade 3 or 4 low neutrophil counts occurred in five of 116 patients."),

  effect("dewit-pfs-2y", "In good-prognosis disease, three cycles of BEP were equivalent to four: two-year progression-free survival was 90.4% and 89.4%."),
  {
    id: tgctId("dewit-quality-of-life"), kind: "safety", situation: s.good, intervention: ["bleomycin", "etoposide", "cisplatin"],
    comparator: ["bleomycin", "etoposide", "cisplatin"], regimen: "3-cycles-vs-4-cycles",
    statement: "Quality of life was maintained better with three cycles of BEP than with four.",
    evidence: [quoted("EORTC and MRC BEP cycles trial", "11250991", "Quality of life was maintained better in patients receiving three cycles; no differences were detected between 3 and 5 days of treatment.")],
  },
  effect("culine-efs-4y", "In good-risk non-seminoma, four-year event-free survival was 91% with three cycles of BEP and 86% with four cycles of EP, a difference that was not significant."),
  effect("culine-os", "Deaths numbered five with three cycles of BEP and 12 with four cycles of EP, and survival was not significantly different."),
  {
    id: tgctId("bleomycin-lung"), kind: "safety", situation: s.tgct, intervention: ["bleomycin"],
    statement: "In a series of 835 patients given bleomycin for germ cell tumours, 6.8% had lung toxicity and eight died of it. Risk was higher with poorer kidney function, age over 40, stage IV disease and a total dose above 300,000 IU.",
    evidence: [
      quoted("Royal Marsden series, patients", "12488299", "From our prospectively collected testicular cancer research database, we reviewed 835 patients treated at the Royal Marsden NHS Trust (Sutton, UK) with bleomycin-containing regimens for germ-cell tumours between January 1982 and December 1999, to identify those with BPT."),
      quoted("Royal Marsden series, rate", "12488299", "Fifty-seven (6.8%) patients had BPT, ranging from X-ray/CT (computed tomography) changes to dyspnoea. There were eight deaths (1% of patients treated) directly attributed to BPT."),
      quoted("Royal Marsden series, risk factors", "12488299", "On multivariate analysis, the factors independently predicting for increased risk of BPT were GFR <80 ml/min [hazard ratio (HR) 3.3], age >40 years (HR 2.3), stage IV disease at presentation (HR 2.6) and cumulative dose of bleomycin >300,000 IU (HR 3.5)."),
    ],
  },

  effect("getug13-pfs-5y-hr", "In poor-prognosis non-seminoma with slowly falling markers, dose-dense chemotherapy delayed progression: five-year progression-free survival was 58.9% against 46.7% with BEP.",
    {}, [["getug13-pfs-5y"]]),
  effect("getug13-os-hr", "Five-year survival was 70.9% with dose-dense chemotherapy and 61.3% with BEP, a difference that could be chance.",
    { imprecise: "The confidence interval includes no difference." }, [["getug13-os-5y"]]),
  effect("getug13-salvage-hdct", "High-dose chemotherapy with stem cell support was later needed in 8% after dose-dense chemotherapy and 17% after BEP."),
  safety("getug13-neurotoxicity", "Grade 3 or 4 nerve toxicity occurred in 7% with dose-dense chemotherapy and 1% with BEP."),

  benchmark("igcccg-ns-good", "In a pooled modern series, five-year survival for good-prognosis metastatic non-seminoma was 96%, and 90% were free of progression."),
  benchmark("igcccg-ns-int", "For intermediate-prognosis non-seminoma in the same series, five-year survival was 89%, and 78% were free of progression."),
  benchmark("igcccg-ns-poor", "For poor-prognosis non-seminoma in the same series, five-year survival was 67%, and 54% were free of progression."),
  benchmark("igcccg-sem-good", "For good-prognosis metastatic seminoma in the pooled modern series, five-year survival was 95%, and 89% were free of progression."),
  benchmark("igcccg-sem-int", "For intermediate-prognosis metastatic seminoma, five-year survival was 88%, and 79% were free of progression."),

  single("tip-cr", "Second-line paclitaxel, ifosfamide and cisplatin cleared all signs of cancer in 32 of 46 selected patients."),
  single("tip-pfs-2y", "Two-year progression-free survival in that selected group was 65%."),

  surveillanceGap,
  stageTwoGap,
  salvageGap,
];
