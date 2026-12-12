import { agents } from "@/data/interactions";
import type { DecisionOption } from "./decision";
import {
  ANTHRACYCLINES, ANTI_CD20, ANTI_CD38, BTK_INHIBITORS, CAR_T, CD20_BISPECIFICS, FLUOROPYRIMIDINES, HER2_DIRECTED, LVEF_LABELLED, QT_START_THRESHOLD,
  SAFETY_GATES, optionDrugs, optionReads, topicalDrugs,
} from "./patient-safety";
import type { Dimension, Situation } from "./situation";

/**
 * PRE-TREATMENT SCREENS: A SAFETY TEST NOBODY HAS STATED.
 *
 * The safety gates (patient-safety.ts) act on a fact the patient states: a DPYD poor metaboliser, a positive hepatitis
 * B surface antigen, a reduced ejection fraction, a QTc above 480 ms. When the fact is not stated, the gate is silent,
 * and silence reads as safe. This module names, for each option, the screens its drugs' labels or guidelines ask for
 * before the first dose that the patient's description leaves open, so that the board can say "test this first".
 *
 * A screen is a side channel. It never changes an option's verdict, eligibility or place in the ranking, and it is not
 * a missing dimension of the evidence (`nextTests` stays the evidence's). It disappears once the patient's statement
 * on the dimension settles it: cleared values only (normal metaboliser, not infected, preserved ejection fraction, QTc
 * at most 480 ms) end it, and values a safety gate acts on together (`SAFETY_GATES[].when`) hand it to that gate. A
 * statement that mixes the two, up to every value the dimension has, is not a test result: the screen stays and says
 * so. An option whose own evidence is written on the dimension is decided there, so it asks no screen.
 *
 * A screen on a test no Situation dimension records (a thiamine level) is asked every time: nothing the patient can
 * state clears it. A screen read from a systemic label (`systemicOnly`) is not asked for a drug the option applies to
 * the skin (patient-safety.ts `TOPICAL_OPTIONS`): fluorouracil cream has its own label, which asks for no DPYD test.
 *
 * Each rule's text names only its own test, so one screen never answers for another.
 */

/** A test the label asks for before the first dose that no Situation dimension records, so no statement clears it. */
export type UnstatedTest = "thiamineLevel";
export type ScreenDimension = Dimension | UnstatedTest;
const UNSTATED_TESTS: readonly ScreenDimension[] = ["thiamineLevel"];

export type ScreenRule = {
  dimension: ScreenDimension;
  /** The test in words. */
  test: string;
  /** The drugs that call for it. */
  drugs: readonly string[];
  basis: string;
  sources: readonly string[];
  /** Read from a systemic label: not asked for a drug the option applies to the skin. */
  systemicOnly?: boolean;
};

export type RequiredScreen = {
  option: string;
  dimension: Dimension;
  test: string;
  /** The option's drugs that call for it. */
  drugs: string[];
  detail: string;
  basis: string;
  sources: readonly string[];
};

const dailymed = (setid: string) => `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setid}`;

/**
 * Anticancer drugs the interaction table (src/data/interactions.ts) rates a known QT risk: a QT warning on the US label,
 * or CredibleMeds' known risk. A possible risk alone (oxaliplatin, tamoxifen) does not call for a baseline ECG here.
 */
export const QT_SCREENED: readonly string[] = [...new Set([
  ...agents.filter(a => a.props.qt === "known" && !a.external).map(a => a.id), ...QT_START_THRESHOLD,
])].sort();

export const HBV_SCREENED: readonly string[] = [...ANTI_CD20, ...CAR_T, ...CD20_BISPECIFICS, ...BTK_INHIBITORS, ...ANTI_CD38];

export const PRETREATMENT_SCREENS: readonly ScreenRule[] = [
  {
    dimension: "dpydStatus", test: "DPYD genotype (dpydStatus)", drugs: FLUOROPYRIMIDINES, systemicOnly: true,
    basis: "The US labels of capecitabine and fluorouracil carry a boxed warning of serious adverse reactions or death with complete DPD deficiency, and say: \"Test patients for genetic variants of DPYD prior to initiating\" treatment \"unless immediate treatment is necessary\" (Xeloda; fluorouracil injection; DailyMed, read 2026-12-12).",
    sources: [dailymed("e702d84d-7162-4751-bf37-d724cc7e45a5"), dailymed("1daf714b-704c-4bcc-b6e0-6f0eb2bfe66b")],
  },
  {
    dimension: "hbvStatus", test: "hepatitis B serology: surface antigen (HBsAg) and core antibody (anti-HBc) (hbvStatus)", drugs: HBV_SCREENED,
    basis: "The rituximab labels say: \"Screen all patients for HBV infection by measuring HBsAg and anti-HBc before initiating treatment\"; the CAR T-cell labels ask for HBV screening before cells are collected (Rituxan Hycela, Yescarta; DailyMed, read 2026-12-12). The ASCO provisional clinical opinion (Hwang and colleagues, J Clin Oncol 2020) tests everyone anticipating systemic anticancer therapy for HBsAg, anti-HBc and anti-HBs, without delaying treatment; B-cell and plasma-cell directed drugs and BTK inhibitors are where a missed infection matters most.",
    sources: [dailymed("3e5b7e82-f018-4eaf-ae78-d6145a906b20"), dailymed("9b70606e-b99c-4272-a0f1-b5523cce0c59"), "https://doi.org/10.1200/JCO.20.01757"],
  },
  {
    dimension: "cardiacFunction", test: "left ventricular ejection fraction, LVEF, by echocardiogram or MUGA scan (cardiacFunction)", drugs: [...ANTHRACYCLINES, ...HER2_DIRECTED, ...LVEF_LABELLED],
    basis: "The labels ask for the left ventricular ejection fraction before the first dose: doxorubicin, \"Assess left ventricular ejection fraction (LVEF) before and regularly during and after treatment\"; trastuzumab, \"Assess left ventricular ejection fraction (LVEF) prior to initiation\"; trastuzumab emtansine, \"Assess LVEF prior to initiation\"; trametinib, \"Assess LVEF by echocardiogram or multigated acquisition (MUGA) scan before initiation of MEKINIST as a single agent or with dabrafenib\"; ripretinib, \"Assess ejection fraction by echocardiogram or MUGA scan prior to initiating QINLOCK\" (DailyMed, read 2026-12-12).",
    sources: [
      dailymed("00634b2b-4e48-4178-8877-28582af894ad"), dailymed("492dbdb2-077e-4064-bff3-372d6af0a7a2"), dailymed("23f3c1f4-0fc8-4804-a9e3-04cf25dd302e"),
      dailymed("0002ad27-779d-42ab-83b5-bc65453412a1"), dailymed("9f18e462-03dd-4296-a02a-a0577e3ee78d"),
    ],
  },
  {
    dimension: "baselineQtc", test: "baseline ECG with QTc, and electrolytes (baselineQtc)", drugs: QT_SCREENED,
    basis: "These drugs prolong the QT interval (the interaction table: a US label warning or a CredibleMeds known risk). Ribociclib's label says \"Electrocardiograms (ECGs) should be assessed prior to initiation of treatment in all patients\", and pacritinib's asks for \"a baseline electrocardiogram (ECG), prior to starting VONJO\". Ribociclib, vandetanib and quizartinib are not started above a QTcF of 450 ms, and pacritinib is avoided above 480 ms (Kisqali, Caprelsa, Vanflyta, Vonjo; DailyMed, read 2026-12-12); for the others the board's QT gate can check nothing until a baseline QTc is known.",
    sources: [
      dailymed("aaeaef94-f3f5-4367-8ea2-b181d7be2da8"), dailymed("e5721cb8-4185-47b9-bbb3-1c587e558a03"),
      dailymed("29cdbcfe-497d-4e78-bb7b-2d4acafe8e86"), dailymed("4b5ab444-0e1a-4984-99db-76ad11a298ee"),
    ],
  },
  {
    dimension: "thiamineLevel", test: "thiamine (vitamin B1) level", drugs: ["fedratinib"],
    basis: "The fedratinib label carries a boxed warning of encephalopathy, including Wernicke's, and says: \"Assess thiamine levels in all patients prior to starting INREBIC. Do not start INREBIC in patients with thiamine deficiency; replete thiamine prior to treatment initiation.\" (Inrebic; DailyMed, read 2026-12-12). No patient fact the board reads records a thiamine level, so this screen is always asked.",
    sources: [dailymed("f0f55a2a-4e0c-4cba-8571-03e1424486d7")],
  },
];

/**
 * Whether the patient's statement on a dimension settles a screen for these drugs: every stated value cleared (no
 * safety gate acts on it), or every stated value one that a single gate acts on, and that gate acts on one of the drugs,
 * so it speaks. Mixed values, up to every value the dimension has, settle nothing.
 */
function settled(dimension: Dimension, values: readonly string[], drugs: readonly string[], patient: Situation, topical: readonly string[]): boolean {
  const gates = SAFETY_GATES.filter(g => g.dimension === dimension);
  if (values.every(v => !gates.some(g => g.when.includes(v)))) return true;
  return gates.some(g => values.every(v => g.when.includes(v)) && g.match(drugs, { cancer: patient.cancer ?? "", values, topical }) !== undefined);
}

/**
 * The screens one option still asks for: a rule whose drugs the option gives, on a dimension the patient states nothing
 * on and the option's own evidence is not written on.
 */
export function requiredScreensFor(o: DecisionOption, patient: Situation, cancerParents?: ReadonlyMap<string, string>): RequiredScreen[] {
  const drugs = optionDrugs(o);
  if (!drugs.length) return [];
  const topical = topicalDrugs(o);
  const out: RequiredScreen[] = [];
  let reads: Set<Dimension> | undefined;
  for (const rule of PRETREATMENT_SCREENS) {
    const unstated = UNSTATED_TESTS.includes(rule.dimension);
    const stated = unstated ? undefined : patient[rule.dimension as Dimension] as readonly string[] | undefined;
    const found = drugs.filter(d => rule.drugs.includes(d) && !(rule.systemicOnly && topical.includes(d)));
    if (!found.length) continue;
    if (stated?.length && settled(rule.dimension as Dimension, stated, found, patient, topical)) continue;
    reads ??= optionReads(o, cancerParents);
    if (!unstated && reads.has(rule.dimension as Dimension)) continue;
    out.push({
      // tumor-board.ts keys the board's screens by this field; a test no dimension records keeps its own name there.
      option: o.id, dimension: rule.dimension as Dimension, test: rule.test, drugs: found, basis: rule.basis, sources: rule.sources,
      detail: stated?.length
        ? `${o.id} gives ${found.join(", ")}; ${rule.test} is stated only as ${stated.join(" or ")}, which is not a result. Test before the first dose.`
        : `${o.id} gives ${found.join(", ")}; ${rule.test} is not ${unstated ? "recorded" : "stated"}. Test before the first dose.`,
    });
  }
  return out;
}
