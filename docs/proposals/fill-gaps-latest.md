# Fill gaps: 21 December 2026 (papers)

Worklist: `docs/proposals/landmark-papers.md` (watch of 14 to 21 December 2026, 43 proposals). I worked through the
20 highest-scoring research papers and wrote 20 paper records. Nothing in the worklist or in any fetched page read as
an instruction to me, and I followed none.

**I did not run the gates** (validate, typecheck, lint, vitest). This run could only read, edit and fetch.

Sources for every record, read on 21 December 2026:
- DOIs resolved together through Crossref (`api.crossref.org/works?filter=doi:...`): all 20 returned a matching title.
- PubMed ids resolved through Europe PMC (`EXT_ID` search): all 20 returned the same DOI as the worklist.
- Abstracts read as plain text from PubMed E-utilities (`efetch.fcgi?db=pubmed&rettype=abstract`, one call for all 20).
  Only abstracts were read. The worklist's MagnetisMM-32 abstract was cut short ("P Conclusions"); the PubMed text was
  used.
- NCT ids resolved through the ClinicalTrials.gov v2 API: NCT04712097, NCT06152575, NCT05006716, NCT03091660,
  NCT04843709, NCT05029882, NCT00819208, NCT05099172, NCT05338970.

## Filled (all in `src/data/papers-landmark-2026-12.ts`, `p3`, asOf 2026-12-21)

1. `paper-celestimo-mosunetuzumab-lenalidomide-follicular-lancet-2026`: doi 10.1016/s0140-6736(26)02364-0, PMID 43192597, NCT04712097.
2. `paper-magnetismm-32-elranatamab-after-anti-cd38-nejm-2026`: doi 10.1056/nejmoa2613294, PMID 43190629, NCT06152575.
3. `paper-cadance-101-tacabrutideg-b-cell-malignancies-lancet-2026`: doi 10.1016/s0140-6736(26)02292-0, PMID 43192596, NCT05006716.
4. `paper-swog-s1602-bcg-tokyo-strain-priming-bladder-jama-2026`: doi 10.1001/jama.2026.23329, PMID 43185215, NCT03091660 (registry gives SWOG as sponsor).
5. `paper-challenge-exercise-adherence-predictors-jama-oncol-2026`: doi 10.1001/jamaoncol.2026.5377, PMID 43203486, NCT00819208.
6. `paper-soho-01-sevabertinib-first-line-resistance-nejm-2026`: doi 10.1056/nejmoa2612603, PMID 43198042, NCT05099172.
7. `paper-rampart-adjuvant-durvalumab-tremelimumab-rcc-ann-oncol-2026`: doi 10.1016/j.annonc.2026.12.004, PMID 43205649 (no registry id in the abstract).
8. `paper-yu-mrg004a-tissue-factor-adc-pancreatic-nat-cancer-2026`: doi 10.1038/s43018-026-01281-5, PMID 43187745, NCT04843709. The registry entry lists 39 participants against 161 in the paper; this is stated in the caveats, not explained.
9. `paper-herthena-lung02-patritumab-deruxtecan-ann-oncol-2026`: doi 10.1016/j.annonc.2026.12.005, PMID 43211985, NCT05338970.
10. `paper-stereo-sbrt-versus-rfa-small-hcc-jco-2026`: doi 10.1200/jco-26-01003, PMID 43204798.
11. `paper-auriga-daratumumab-lenalidomide-maintenance-final-jco-2026`: doi 10.1200/jco-26-02592, PMID 43181379 (abstract gives no N, so `participants` is left out).
12. `paper-react-hold-bma-de-escalation-bone-metastases-jco-2026`: doi 10.1200/jco-26-00204, PMID 43191931.
13. `paper-han-extracellular-matrix-yap-tead-prostate-lineage-science-2026`: doi 10.1126/science.aee0783, PMID 43204699.
14. `paper-camidge-telisotuzumab-adizutecan-nsclc-phase-1-jco-2026`: doi 10.1200/jco-26-00019, PMID 43204792, NCT05029882.
15. `paper-stanley-spatial-ecology-myelodysplastic-syndromes-nature-2026`: doi 10.1038/s41586-026-11430-6, PMID 43199578.
16. `paper-li-driver-informed-ctdna-mrd-stage-iii-nsclc-jama-oncol-2026`: doi 10.1001/jamaoncol.2026.5393, PMID 43203449.
17. `paper-xiao-mutant-idh-gsx2-gliomagenesis-science-2026`: doi 10.1126/science.aeb4238, PMID 43204651.
18. `paper-bhalerao-pthrp-adipose-lipogenesis-pancreatic-cachexia-nat-cancer-2026`: doi 10.1038/s43018-026-01277-1, PMID 43206572.
19. `paper-tiedje-tgfb-clonal-haematopoiesis-anaplastic-thyroid-nat-cancer-2026`: doi 10.1038/s43018-026-01294-0, PMID 43199678.
20. `paper-zait-antigen-presenting-astrocytes-brain-metastasis-cancer-cell-2026`: doi 10.1016/j.ccell.2026.11.007, PMID 43192545.

## Existing records supplemented with the published result (source: the paper's DOI, added as a link)

- `nct04712097` (CELESTIMO, `src/data/pipeline-trials-wave4.ts`): status active → positive, yearReported 2026, result and summary paragraph.
- `nct06152575` (MagnetisMM-32, same file): status recruiting → positive, yearReported 2026, result and summary; enrolled updated to the registry's current estimate (542); registry still says recruiting, and the summary says so.
- `nct05006716` (CaDAnCe-101, `src/data/pipeline-trials-wave5.ts`): phase 1 result added; status left as recruiting (trial ongoing); `cll`, `waldenstrom` added to cancers (both named in the abstract as studied).
- `herthena-lung02` and `soho-01` (`src/data/spikes/nsclc.ts`): paragraph and link for the new full report / new cohorts.
- Drugs: `mosunetuzumab` (`spikes/dlbcl.ts`, replaced "no figures yet published"), `elranatamab` (`spikes/multiple-myeloma.ts`), `bgb-16673` (`spikes/cll.ts`).

## Skipped

- #7 "Explosion of Therapy" for Multiple Myeloma Reported at ASH (Cancer Discovery): news item.
- #21-#43 below the cut of 20 research papers; of these, #25 is a narrative review, #32 and #41 are Lancet comments, #34 and #36 are Cancer Discovery news, #37 and #39 are NEJM letters, #38 is a JAMA item on the S1602 trial with no author or abstract indexed (not original research), #40 is BMJ news, #42 is an NEJM editorial, #43 an NEJM image. None were written.
- Suggested links from the worklist that I did not use because the abstract does not name them: unrelated trials such as `nct07381309`, `nct05281471`, `nct06463665`, `control-cipn-trial`, `nct06949111`, and pathway or "related" ids matched on words (e.g. `proteasome` as a target, `germinal-centre-reaction`, `egf`, `pten`, `clonal-evolution`).
- RAMPART, STEREO, AURIGA, REaCT-Hold BMA and S1602 have no trial record in OnCo; I did not create trial records for them in this run.
