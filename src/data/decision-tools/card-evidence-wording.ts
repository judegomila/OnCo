/**
 * The plain words for "What the evidence shows" under each card of a decision aid (src/lib/card-evidence.ts).
 *
 * The findings and the doubts raised against them are Jason Laster's, from pull request #571, in
 * src/data/reasoning/tnbc-residual. Their own sentences are written for checking, not for a reader: hazard ratios,
 * confidence intervals and subgroup labels. Each line here says the same thing in plain words, using only what the
 * finding's own sentence or its quoted source states; where a number appears it is in the quote shown beneath it. The
 * exact sentences stay in the claims data and the quotes are shown word for word on the page.
 *
 * `studies` labels each paper by its first author, journal and year as Europe PMC lists them (looked up by PubMed id on
 * 24 December 2026), with the trial name where the paper's title or the claims data names it.
 */
export type EvidenceWording = {
  /** Finding (claim id) to one plain sentence. */
  findings: Record<string, string>;
  /** Doubt (defeater id) to one plain sentence, shown under "What could change this". */
  couldChange: Record<string, string>;
  /** PubMed id to a short label for the study. */
  studies: Record<string, string>;
  /** Source URL to a label, for quoted pages that are not on PubMed; the quote's own label is used otherwise. */
  sources: Record<string, string>;
};

export const CARD_EVIDENCE_WORDING: EvidenceWording = {
  findings: {
    // Capecitabine
    "capecitabine-dfs-residual-tnbc-without-io": "Before immunotherapy was used, capecitabine after surgery meant fewer people had the cancer come back or died in the triple-negative group of the CREATE-X trial; the GEICAM/CIBOMA trial found no difference in the people it had treated with chemotherapy before surgery.",
    "capecitabine-os-residual-tnbc-without-io": "In the same CREATE-X group, fewer people died with capecitabine than without it; GEICAM/CIBOMA found no difference in survival across the wider group of people with early triple-negative disease that it enrolled.",
    "capecitabine-effect-carries-over-after-io": "Capecitabine's benefit after pembrolizumab given before surgery is carried over from trials that did not use immunotherapy; studies of past patients, in which pembrolizumab was not given, not recorded or not stated, give mixed survival results.",
    "capecitabine-plus-pembrolizumab-toxicity": "Capecitabine taken alongside pembrolizumab after surgery was stopped more often: in one hospital's series it was stopped in 9.1% of people given both together and in none of those given capecitabine afterwards.",
    "capecitabine-hand-foot-syndrome-create-x": "In CREATE-X, hand-foot syndrome was the most common side effect of capecitabine, in 73.4% of the people who took it. The figure is for the whole trial, not triple-negative disease alone, and the trial was run before immunotherapy, so it does not show how capecitabine is tolerated alongside pembrolizumab.",
    "capecitabine-benefit-non-basal": "In GEICAM/CIBOMA, a trial that found no overall benefit from capecitabine, an exploratory look suggested a benefit in tumours that are not of the basal type and none in basal tumours, but the test of whether the two groups really differ was not conclusive.",
    "capecitabine-association-by-lvi-rcb3-risk": "In one study of past patients treated without immunotherapy, more people were alive without the cancer coming back at 5 years with capecitabine when one of two risk features was present (lymphovascular invasion, or RCB class III), but not when neither or both were present.",
    // Olaparib
    "olaparib-idfs-gbrca-residual-without-io": "For people with an inherited BRCA1 or BRCA2 variant who had cancer left after chemotherapy before surgery, without immunotherapy, olaparib meant fewer people had an invasive cancer come back or died in the OlympiA trial.",
    "olaparib-os-gbrca-residual-without-io": "In OlympiA, more people were alive with olaparib across the whole trial, and the triple-negative group pointed the same way; in the group given chemotherapy before surgery, the survival result does not yet rule out no effect.",
    "olaparib-effect-carries-over-after-io": "No one in OlympiA had pembrolizumab, so olaparib's benefit after pembrolizumab is carried over from that trial.",
    "tnbc-ta886-olaparib": "NICE recommends olaparib after chemotherapy as an option for adults with an inherited BRCA variant and high-risk early HER2-negative breast cancer, provided the company supplies it under the agreed commercial arrangement.",
    // Pembrolizumab
    "no-reported-rct-adjuvant-pembrolizumab-in-residual-disease-after-io": "Searches of PubMed and ClinicalTrials.gov found no randomised trial that has reported whether continuing pembrolizumab after surgery adds to the course given before surgery when cancer is left; one such trial, PLANET (NCT07486687), is registered and not yet recruiting.",
    "pembrolizumab-efs-rcb2": "Among KEYNOTE-522 patients left with RCB class II, more were free of events at 36 months with pembrolizumab (75.7%) than with placebo (55.9%); these groups were formed after the trial had assigned treatment.",
    "pembrolizumab-no-signal-rcb3": "For people left with RCB class III, KEYNOTE-522 showed no advantage for pembrolizumab in staying free of events (26.2% with it against 34.6% with placebo, at 36 months).",
    "pembrolizumab-os-5y-whole-trial": "In KEYNOTE-522 more people were alive at 5 years with pembrolizumab than with placebo, counting everyone in the trial; that count mixes people with and without cancer left at surgery, so it does not show what pembrolizumab adds when cancer is left.",
    "tnbc-ta851-pembrolizumab": "NICE recommends pembrolizumab as an option with chemotherapy before surgery, continued on its own afterwards, for adults with high-risk early or locally advanced triple-negative breast cancer, provided the company supplies it under the agreed commercial arrangement.",
    // Testing and follow-up
    "tnbc-ng101-brca-testing": "NICE says to offer BRCA1 and BRCA2 testing to women under 50 with triple-negative breast cancer, including those with no family history of breast or ovarian cancer.",
    "tnbc-ng101-follow-up": "NICE says to offer a mammogram every year for 5 years and an agreed, written care plan to everyone treated for breast cancer, and not to mammogram the soft tissue on the side of a mastectomy.",
    // Residual cancer burden
    "residual-after-io-prognosis": "After pembrolizumab before surgery, the risk of the cancer coming back when cancer is left is concentrated early: in KEYNOTE-522, 74.9% of the events by 48 months in people with residual disease were early recurrences.",
    "rcb-separates-outcome-without-io": "Before immunotherapy, the RCB class separated outcomes in triple-negative disease: at 10 years, 81% of people with RCB class I, 55% with class II and 23% with class III were alive and free of relapse in the Symmans series.",
    "rcb-still-prognostic-after-io": "In I-SPY2, where some people with residual triple-negative disease had immunotherapy, a higher RCB still meant more events, and the immunotherapy groups did no better than the control group at the same RCB.",
  },
  couldChange: {
    "tavares-2026-os-hr-capecitabine-context": "In the Tavares study the survival result is too uncertain to show either benefit or harm.",
    "graciano-colombia-os-hr-capecitabine-psm-context": "In the Colombian study the survival result is too uncertain to show either benefit or harm.",
    "capecitabine-after-io-extrapolation-untested": "No randomised trial has tested capecitabine after pembrolizumab given before surgery, and the studies of past patients point in different directions.",
    "foxc1-points-both-ways": "Two trials read the same basal marker, FOXC1, in opposite directions: in SYSUCC-001 capecitabine helped tumours with a high level of it, which would not happen if basal biology meant no benefit.",
    "foxc1-ciboma-agrees-with-non-basal": "The finding comes from one trial read three different ways, not from three separate trials.",
    "lee-lvi-rcb3-observational-confounding": "Treatment in this study was not assigned at random or adjusted for, the risk groups were drawn up from the same patients, and the difference when both risk features were present was not statistically significant.",
    "olaparib-after-io-extrapolation-untested": "Whether olaparib works as well after pembrolizumab before surgery, or alongside pembrolizumab after it, has not been tested in a randomised trial.",
  },
  studies: {
    "28564564": "Masuda et al., CREATE-X, N Engl J Med 2017",
    "41308674": "Yuan et al., SYSUCC-001 10-year update, Lancet Oncol 2025",
    "31804894": "Lluch et al., GEICAM/CIBOMA, J Clin Oncol 2020",
    "40882247": "Strahan et al., ESMO Open 2025",
    "40250161": "Ma et al., Breast 2025",
    "41910838": "Tavares et al., Breast Cancer Res Treat 2026",
    "40956510": "Graciano et al., Breast Cancer Res Treat 2025",
    "40296723": "Boucher et al., J Oncol Pharm Pract 2026",
    "38538574": "Lynce et al., OXEL, Nat Commun 2024",
    "36346687": "Asleh et al., GEICAM/CIBOMA by PAM50, Clin Cancer Res 2023",
    "41642482": "Lee et al., Breast Cancer Res Treat 2026",
    "42636977": "Garber et al., OlympiA 6-year update, Ann Oncol 2026",
    "34081848": "Tutt et al., OlympiA, N Engl J Med 2021",
    "36228963": "Geyer et al., OlympiA overall survival, Ann Oncol 2022",
    "39282906": "Schmid et al., KEYNOTE-522 overall survival, N Engl J Med 2024",
    "40689866": "Licata et al., Clin Cancer Res 2025",
    "28135148": "Symmans et al., J Clin Oncol 2017",
    "34902335": "Yau et al., Lancet Oncol 2022",
    "40551254": "Leon-Ferre et al., Breast Cancer Res 2025",
  },
  sources: {},
};
