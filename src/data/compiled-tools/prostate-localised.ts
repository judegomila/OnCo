import { prostateLocalisedTool as reference } from "@/data/decision-tools/prostate-localised";
import { prostateLocalised } from "@/data/reasoning/prostate-localised";
import type { AnswerMatch } from "@/lib/decision-tool-core";
import type { CardSpec, CompileConfig, CompiledQuestion, QuoteRef } from "@/lib/reasoning/decision-compiler";
import type { Dimension } from "@/lib/reasoning/situation";

/**
 * THE LOCALISED PROSTATE CANCER AID, COMPILED FROM THE ARGUMENT GRAPH: ready to serve, not yet registered.
 *
 * Compiled from `prostate-localised-decision` (src/data/reasoning/prostate-localised/decision.ts) to stand in for the
 * hand-written aid in src/data/decision-tools/prostate-localised.ts, which stays as the reference it is proved equal
 * to (src/data/decision-tools/prostate-localised.test.ts): the same cards in the same order on all 60 combinations of
 * answers, each showing as applying; the same questions; and on every card the same words, grades, source, certainty,
 * papers and claims.
 *
 * What the graph decides here: whether the watchful waiting card and the counselling card show is the eligibility of
 * the model's watchful waiting and surgery options; every other card is a companion, shown on the answers the NICE
 * recommendation it quotes is written for. Every quote is a line of NG131 or of a ProtecT paper as the graph holds it,
 * or a run of its words (`excerpt`), or two lines of one source joined into one passage (`join`). The words under each
 * quote ("NG131 box 2", "ProtecT, years 7 to 12") are the reference's locators, read from it by position (`caption`).
 *
 * "I do not know my Cambridge Prognostic Group" places the reader in every group, 1 to 5: the aid is about localised
 * disease, which is always in one of the five, and surgery is written for all of them, so the counselling card that
 * stands for it applies rather than "may apply, depending on the group" (the hand-written aid shows it outright).
 *
 * The words a reader sees (titles, meanings, questions, links, notes) are the reference aid's, read from it, and the
 * claims each card rests on are the reference card's, read from the slice's consumers; neither is retyped here.
 */

const P = "prostate-";

/** A line of a claim of the slice: `line` indexes its evidence, and `more` adds an excerpt or a join. */
const at = (claim: string, line = 0, more: Omit<QuoteRef, "claim" | "line"> = {}): QuoteRef => ({ claim: P + claim, line, ...more });

/**
 * A reference card's words, safety annotations and claims, with the quotes given here. Each quote takes as its caption
 * the grade the reference prints under the quote in the same place, so the count must match the reference's.
 */
const card = (id: string, quotes: QuoteRef[]): Pick<CardSpec, "id" | "title" | "meaning" | "questions" | "links" | "safety" | "claims" | "quotes"> => {
  const c = reference.cards.find((x) => x.id === id);
  const consumer = prostateLocalised.consumers.find((u) => u.card === id);
  if (!c || !consumer) throw new Error(`prostate-localised: no reference card or consumer ${id}`);
  if (quotes.length !== c.quotes.length) throw new Error(`prostate-localised: card ${id} quotes ${quotes.length} passages where the reference quotes ${c.quotes.length}`);
  return {
    id, title: c.title, meaning: c.meaning, ...(c.questions ? { questions: c.questions } : {}), ...(c.links ? { links: c.links } : {}),
    safety: { tone: c.tone, action: c.action, ...(c.intensity ? { intensity: c.intensity } : {}), ...(c.subject ? { subject: c.subject } : {}), ...(c.qualifies ? { qualifies: c.qualifies } : {}), ...(c.supportingClaim ? { supportingClaim: c.supportingClaim } : {}) },
    claims: consumer.claims,
    quotes: quotes.map((q, i) => (c.quotes[i].grade ? { ...q, caption: c.quotes[i].grade } : q)),
  };
};

const question = (id: string, set?: (value: string) => Partial<Record<Dimension, string[]>>): CompiledQuestion => {
  const i = reference.inputs.find((x) => x.id === id);
  if (!i) throw new Error(`prostate-localised: no reference question ${id}`);
  return {
    id: i.id, label: i.label, hint: i.hint, icon: i.icon, ...(i.unknownValue ? { unknownValue: i.unknownValue } : {}),
    options: i.options.map((o) => ({ value: o.value, label: o.label, hint: o.hint, ...(o.riskFeature ? { riskFeature: true as const } : {}), ...(set ? { set: set(o.value) } : {}) })),
  };
};

const GROUPS: Record<string, string[]> = { cpg1: ["1"], cpg2: ["2"], cpg3: ["3"], "cpg4-5": ["4", "5"], unknown: ["1", "2", "3", "4", "5"] };

// Who each companion is for, as the recommendation it quotes is written: open to treatment aimed at cure (or not yet
// decided, or choosing not to have it now), and the group. Box 2 is for CPG 1 to 3, and stands as context while the
// group is not known.
const radical = ["considering", "prefer-avoid"];
const lower = ["cpg1", "cpg2", "cpg3"];
const box: AnswerMatch = { radical, risk: [...lower, "unknown"] };

/** The source a graph URL is cited as: the guideline by its Recommendations chapter, each ProtecT paper by its DOI. */
const NG131 = reference.guideline;
const doi = (url: string) => {
  const s = reference.sources.find((x) => x.url === url);
  if (!s) throw new Error(`prostate-localised: the reference cites no ${url}`);
  return s;
};

export const PROSTATE_LOCALISED_CARDS: CardSpec[] = [
  { ...card("not-suitable-watchful-waiting", [at("waiting"), at("waiting", 2), at("waiting", 1)]), option: "opt-prostate-waiting" },
  {
    ...card("risk-unknown", [
      at("risk"),
      at("risk", 1, { excerpt: "Gleason score 6 (grade group 1) and prostate-specific antigen (PSA) less than 10 microgram/litre and Stages T1–T2" }),
      at("risk", 2, { excerpt: "Two or more of: Gleason score 8 (grade group 4), PSA more than 20 microgram/litre, Stage T3 or Gleason score 9 to 10 (grade group 5) or Stage T4" }),
    ]),
    companion: { risk: ["unknown"] }, lead: { radical },
  },
  {
    ...card("cpg1-active-surveillance", [
      at("cpg1"),
      at("cpg1", 1, { excerpt: "This is part of a 'curative' strategy and is aimed at people with localised prostate cancer for whom radical treatments are suitable, keeping them within a 'window of curability' whereby only those whose tumours are showing signs of progressing, or those with a preference for intervention are considered for radical treatment." }),
    ]),
    companion: { radical, risk: ["cpg1"] }, lead: {},
  },
  { ...card("cpg2-three-way-choice", [at("cpg2"), at("box")]), companion: { radical, risk: ["cpg2"] }, lead: {} },
  { ...card("cpg3-radical-first", [at("cpg3"), at("switch")]), companion: { radical, risk: ["cpg3"] }, lead: {} },
  { ...card("cpg4-5-no-surveillance", [at("high"), at("high", 1), at("high", 2)]), companion: { radical, risk: ["cpg4-5"] } },
  {
    ...card("protect-survival", [
      at("box-survival", 0, { excerpt: "The evidence does not show a difference in the number of deaths from prostate cancer among people offered active surveillance, prostatectomy or radical radiotherapy. People who had not died of prostate cancer were: 98 out of 100 patients offered active surveillance 99 out of 100 patients offered radical prostatectomy 99 out of 100 patients offered radical radiotherapy." }),
      at("box-progression", 0, { excerpt: "There is good evidence that both prostatectomy and radiotherapy reduce disease progression compared with active surveillance. Signs of disease progression were reported in: 21 out of 100 patients offered active surveillance 8 out of 100 patients offered radical prostatectomy 8 out of 100 patients offered radical radiotherapy." }),
      at("protect-deaths"),
      at("protect-spread"),
    ]),
    companion: box, lead: {},
  },
  {
    ...card("protect-urinary", [
      at("box-urinary"),
      // The paper's two sentences on pad use, at 6 months and at 6 years, as one passage; the second stops before its figure reference.
      at("pads", 0, { join: [at("pads", 1, { excerpt: "By year 6, 17% of men in the prostatectomy group were using pads, as compared with 8% in the active-monitoring group and 4% in the radiotherapy group" })] }),
      at("late-pads"),
    ]),
    companion: box,
  },
  { ...card("protect-sexual", [at("box-sexual"), at("erections"), at("erections", 1), at("counselling", 1)]), companion: box, lead: { priority: ["sexual"] } },
  {
    ...card("protect-bowel", [
      at("box-bowel", 0, { excerpt: "At 6 months, moderate to severe impact of bowel habits on quality of life was reported in: 3 out of 100 patients offered active surveillance 3 out of 100 patients offered radical prostatectomy 10 out of 100 patients offered radical radiotherapy." }),
      at("leakage"),
      at("counselling", 5),
    ]),
    companion: box, lead: { priority: ["progression"] },
  },
  { ...card("adt-with-radiotherapy", [at("adt"), at("adt", 1), at("extension")]), companion: { radical, risk: ["cpg2", "cpg3", "cpg4-5"] } },
  { ...card("radiotherapy-schedule", [at("schedule"), at("boost")]), companion: { radical } },
  {
    ...card("docetaxel-high-risk", [
      at("docetaxel", 0, { excerpt: "Discuss the option of docetaxel chemotherapy with people who have newly diagnosed non‑metastatic prostate cancer who: are starting long-term androgen deprivation therapy and have no significant comorbidities and have high-risk disease, as shown by: T3/T4 staging or Gleason score 8 to 10 or PSA greater than 40 microgram/litre." }),
      at("docetaxel-box", 1, { excerpt: "In a large UK randomised trial, 80 out of 100 people with high-risk disease who did not receive docetaxel were still alive after 5 years compared with 84 out of 100 people who did. However, this difference could be because of chance." }),
      at("docetaxel-harms", 0, { excerpt: "15 out of 100 people who took docetaxel developed febrile neutropenia (that is, they got a fever because the chemotherapy had reduced their white blood cells' ability to fight infection). 1 out of 100 people who took docetaxel died because of infections that, in the opinion of the investigators, they might not have developed if they had not received docetaxel." }),
    ]),
    companion: { radical, risk: ["cpg4-5"] },
  },
  // NG131 table 2 as the graph holds it: each row whole, with the qualifications NICE prints in it.
  { ...card("surveillance-protocol", [at("surveillance"), at("surveillance", 3), at("surveillance", 4), at("switch", 1)]), companion: { radical, risk: lower } },
  // What NICE says must be said before radical treatment: shown wherever surgery, written for every group, is on the table.
  { ...card("warned-before-treatment", [at("counselling"), at("counselling", 4), at("counselling", 3), at("counselling", 2)]), option: "opt-prostate-surgery" },
  { ...card("hifu-cryotherapy", [at("focal"), at("focal", 1), at("focal", 2)]), companion: { radical, risk: [...lower, "cpg4-5"] } },
  { ...card("continence-services", [at("continence", 1), at("continence", 2), at("continence"), at("continence", 3)]), companion: { priority: ["continence"] } },
  { ...card("sexual-services", [at("sexual", 1), at("sexual", 2), at("sexual", 3), at("sexual")]), companion: { priority: ["sexual"] } },
  { ...card("progression-and-follow-up", [at("follow-up"), at("relapse"), at("relapse", 2), at("relapse", 1)]), companion: { priority: ["progression"] } },
  // 1.1.7 and 1.1.8 on nomograms read on as one passage, as the reference quotes them.
  { ...card("decision-aid-and-nomograms", [at("aid"), at("aid", 1, { join: [at("aid", 2)] }), at("aid", 3), at("aid", 4)]), companion: { priority: ["unsure"] } },
];

export const prostateLocalisedCompiledConfig: CompileConfig = {
  toolId: reference.id,
  // Served once registered in COMPILED_TOOL_CONFIGS (src/data/compiled-tools/index.ts), which is the whole switch; until
  // then nothing serves it and the hand-written aid stays live.
  status: "served",
  cancerId: reference.cancerId,
  entityIds: reference.entityIds,
  title: reference.title,
  short: reference.short,
  lede: reference.lede,
  icon: reference.icon,
  guideline: reference.guideline,
  // The graph quotes NG131 by chapter and the ProtecT papers by PubMed id; the reference cites the guideline by its
  // Recommendations chapter and each paper by its DOI. Only the label and link change; the words are the graph's.
  citeAs: {
    "https://www.nice.org.uk/guidance/ng131/chapter/Recommendations": NG131,
    "https://www.nice.org.uk/guidance/ng131/chapter/terms-used-in-this-guideline": NG131,
    "https://pubmed.ncbi.nlm.nih.gov/36912538/": doi("https://doi.org/10.1056/NEJMoa2214122"),
    "https://pubmed.ncbi.nlm.nih.gov/27626365/": doi("https://doi.org/10.1056/NEJMoa1606221"),
    "https://pubmed.ncbi.nlm.nih.gov/38320051/": doi("https://doi.org/10.1056/EVIDoa2300018"),
  },
  sources: reference.sources,
  questions: [
    question("risk", (v) => ({ prostateCpg: GROUPS[v] })),
    question("radical", (v) => ({ radicalTreatment: [v] })),
    question("priority"),
  ],
  unasked: [],
  // Reading order (which cards show, and in what order) is NICE's: the group recommendation leads, box 2 follows with
  // the selected worry first, then treatment detail, then the service for the selected worry. The page lists every
  // card in the reference's order, so its printed list does not move.
  cards: PROSTATE_LOCALISED_CARDS,
  listOrder: reference.cards.map((c) => c.id),
  uncarded: [
    { option: "opt-prostate-surveillance", branches: [0, 1], reason: "The CPG 1 to 3 recommendations and the surveillance protocol card describe surveillance together with its alternatives." },
    ...["ebrt", "ebrt-adt", "ebrt-high", "ebrt-extended"].map((id) => ({
      option: `opt-prostate-${id}`, branches: [0], reason: "The CPG, radiotherapy schedule and hormone therapy cards quote these regimens together, as NICE writes them.",
    })),
  ],
  toolQuestions: reference.questions,
  notes: reference.notes,
  links: reference.links,
  asOf: reference.asOf,
};
