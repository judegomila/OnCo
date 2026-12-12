import type { PaperInput, TrialInput } from "@/lib/schema";
import type { Spike } from "./index";

const asOf = "2026-12-12";
const local = "localised-anal-cancer";
const advanced = "metastatic-anal-cancer";
const act = "ukcccr-act-i";
const rtog = "rtog-98-11";
const pubmed = (pmid: string) => ({ label: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/" });
const mitomycin = ["mitomycin", "fluorouracil"];
const both = [...mitomycin, "cisplatin"];

function paper(trial: string, drugs: string[], p: Omit<PaperInput, "kind" | "asOf" | "links"> & { pmid: string }): PaperInput {
  return {
    ...p, kind: "paper", asOf, trials: [trial], drugs, cancers: [trial === "keynote-158" ? advanced : local],
    links: [pubmed(p.pmid), ...(p.doi ? [{ label: p.journal, url: "https://doi.org/" + p.doi }] : [])],
  };
}

const actPrimary = paper(act, mitomycin, {
  id: "paper-ukcccr-act-i-1996", name: "ACT I comparison of radiotherapy with and without chemotherapy for anal cancer",
  pmid: "8874455", journal: "The Lancet", year: 1996, authors: "UKCCCR Anal Cancer Trial Working Party",
  paperType: "rct", studyRole: "primary-report", participants: 585,
  tldr: "Adding fluorouracil and mitomycin to radiotherapy helped control the cancer where it started.",
  summary: "ACT I randomly assigned 585 people with anal cancer to radiotherapy alone or with fluorouracil and mitomycin. The main question was how often treatment failed to control the cancer locally.",
  findings: ["Local treatment failed in 36% with combined treatment and 59% with radiotherapy alone."],
  whatItMeans: "Better local control came at the cost of more early side effects.",
  caveats: ["The trial did not establish a difference in overall survival."],
});
const actUpdate = paper(act, mitomycin, {
  id: "paper-ukcccr-act-i-2010", name: "ACT I follow-up of anal cancer after a median of 13 years",
  pmid: "20354531", doi: "10.1038/sj.bjc.6605605", journal: "British Journal of Cancer", year: 2010, authors: "Northover J, et al.",
  paperType: "rct", studyRole: "updated-analysis", participants: 577,
  tldr: "The difference in cancer control after chemoradiotherapy persisted for years.",
  summary: "The investigators followed the ACT I groups for a median of 13 years and estimated how often the cancer returned locally or in nearby lymph nodes.",
  findings: ["At twelve years, they estimated 25.3 fewer local or regional relapses per 100 people with combined treatment."],
  whatItMeans: "The difference was still visible long after treatment ended.",
  caveats: ["This report covers 577 people from the original trial. The estimate at twelve years differs from the median follow-up time."],
});
const rtogPrimary = paper(rtog, both, {
  id: "paper-rtog-98-11-2008", name: "RTOG 98-11 comparison of mitomycin and cisplatin strategies for anal canal cancer",
  pmid: "18430910", doi: "10.1001/jama.299.16.1914", journal: "JAMA", year: 2008, authors: "Ajani JA, et al.",
  paperType: "rct", studyRole: "primary-report", participants: 682,
  tldr: "Starting with cisplatin and fluorouracil before radiotherapy did not improve the chance of staying free of disease.",
  summary: "One group received fluorouracil and mitomycin during radiotherapy. The other started cisplatin and fluorouracil before radiotherapy and continued them during it. The original analysis assessed 644 people.",
  findings: ["The cumulative colostomy rate was 10% with the mitomycin strategy and 19% with the cisplatin strategy."],
  whatItMeans: "The first report found a difference in colostomy rates even though the main disease-free survival comparison was inconclusive.",
  caveats: ["Severe blood side effects were more frequent with mitomycin. The groups also began radiotherapy at different times."],
});
const rtogUpdate = paper(rtog, both, {
  id: "paper-rtog-98-11-2012", name: "RTOG 98-11 long-term survival after treatment for anal canal cancer",
  pmid: "23150707", doi: "10.1200/JCO.2012.43.8085", journal: "Journal of Clinical Oncology", year: 2012, authors: "Gunderson LL, et al.",
  paperType: "rct", studyRole: "updated-analysis", participants: 649,
  tldr: "At longer follow-up, more people were alive at five years with the mitomycin strategy.",
  summary: "The update analysed 649 of the 682 participants. Five-year disease-free survival was 67.8% with mitomycin and fluorouracil during radiotherapy and 57.8% with cisplatin and fluorouracil before and during radiotherapy.",
  findings: ["Five-year overall survival was 78.3% and 70.7%, respectively."],
  whatItMeans: "The longer follow-up favoured starting chemoradiotherapy with mitomycin.",
  caveats: ["The trial changed both the drug and the timing of radiotherapy. It cannot isolate the effect of changing just the drug."],
});
const keynote = paper("keynote-158", ["pembrolizumab"], {
  id: "paper-keynote-158-anal-scc-2022", name: "KEYNOTE-158 anal cancer cohort treated with pembrolizumab",
  pmid: "35114169", doi: "10.1016/S2468-1253(21)00382-4", journal: "The Lancet Gastroenterology & Hepatology", year: 2022, authors: "Marabelle A, et al.",
  paperType: "nonrandomized-trial", studyRole: "primary-report", participants: 112,
  tldr: "Some people with advanced anal squamous cell carcinoma had their tumours shrink on pembrolizumab.",
  summary: "This cohort enrolled people whose standard treatment had failed, was intolerable or was unavailable. All had a tissue sample suitable for PD-L1 testing. The study included tumours that tested negative.",
  findings: ["Of 112 people treated, 12 (11%) had an objective response. Serious treatment-related side effects occurred in 11%."],
  whatItMeans: "Most people did not have a measurable response.",
  caveats: ["There was no control group. This study cannot compare pembrolizumab with nivolumab or establish that treatment prolongs life."],
});

const trials: TrialInput[] = [
  {
    id: act, name: "UKCCCR ACT I", kind: "trial", asOf, phase: "3", status: "completed", yearReported: 1996,
    enrolled: 585, enrolledBasis: "randomised", enrolledNote: "The original report randomised 585 people and the long-term report describes 577.",
    setting: "Localised anal squamous cell carcinoma treated with radiotherapy alone or with mitomycin C and fluorouracil",
    tldr: actPrimary.tldr, summary: actPrimary.summary, result: actUpdate.findings![0],
    drugs: mitomycin, cancers: [local], keyPapers: [actPrimary.id, actUpdate.id], links: [pubmed("8874455"), pubmed("20354531")],
  },
  {
    id: rtog, name: "RTOG 98-11", kind: "trial", asOf, nct: "NCT00003596", phase: "3", status: "completed", yearReported: 2008,
    enrolled: 682, setting: "Localised anal squamous cell carcinoma treated with fluorouracil and mitomycin C during radiotherapy or fluorouracil and cisplatin before and during radiotherapy",
    tldr: rtogUpdate.tldr, summary: rtogPrimary.summary, result: "In the update, five-year overall survival was 78.3% with the mitomycin strategy and 70.7% with the cisplatin strategy.",
    drugs: both, cancers: [local], keyPapers: [rtogPrimary.id, rtogUpdate.id],
    links: [pubmed("18430910"), pubmed("23150707"), { label: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/study/NCT00003596" }],
  },
];

const spike: Spike = {
  cancerId: "anal", entities: [actPrimary, actUpdate, rtogPrimary, rtogUpdate, keynote, ...trials],
  patch: { trials: [act, rtog] },
  supplements: [
    { id: local, trials: [act, rtog], keyPapers: [actPrimary.id, actUpdate.id, rtogPrimary.id, rtogUpdate.id] },
    { id: advanced, keyPapers: [keynote.id] },
    { id: "paper-anchor-anal-hsil-treatment-nejm-2022", trials: ["anchor"] },
  ],
};
export default spike;
