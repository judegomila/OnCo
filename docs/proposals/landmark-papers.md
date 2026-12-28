# Landmark-paper watch: proposals for review

Written by `scripts/landmark-papers.ts` for papers registered 2026-12-21 to 2026-12-28. 1162 articles read from 21 journals (Crossref and Europe PMC), 996 about cancer, 0 already in OnCo by DOI or PubMed id. Below, highest score first: every research paper from the general journals of the first rank (NEJM, The Lancet, Nature, Science, Cell, JAMA, BMJ), whatever its score, and the best of the rest; 31 in all.

Nothing here is in the corpus. To add one: resolve the DOI, read the abstract below (it is quoted as published), write the record in a `src/data/papers-*.ts` file with tldr, summary, findings, whatItMeans and caveats taken from the abstract only, and check every suggested link: they are name matches, not judgements. Close the pull request when done; it is never merged automatically.

## 1. Final analysis of belzutifan versus everolimus in advanced renal cell carcinoma from the randomized phase 3 LITESPARK-005 study.

Annals of Oncology, 2026-12-01. Albiges L, Choueiri TK, de Velasco G, et al.. [doi:10.1016/j.annonc.2026.12.008](https://doi.org/10.1016/j.annonc.2026.12.008) · [PubMed 43223352](https://pubmed.ncbi.nlm.nih.gov/43223352/)

**Score 23**: journal tier 4 (+8); randomised or phase 3 (+4); registered trial NCT04195750 (+2); a trial OnCo holds: litespark-005 (+3); 6 records named (+6).

Suggested id `paper-albiges-final-analysis-belzutifan-everolimus-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `rcc`; drugs: `everolimus`, `belzutifan`; targets: `hif2a`; trials: `litespark-005`; pathways: `renal-cell-carcinoma-signalling`.

> Background LITESPARK-005 (NCT04195750) is a randomized, open-label, phase 3 study of the oral HIF-2α inhibitor belzutifan versus everolimus for advanced, previously treated renal cell carcinoma (RCC). At first interim analysis, the study met one of its dual primary endpoints of progression-free survival (PFS) and key secondary endpoint of objective response rate (ORR). Participants and methods Eligible participants were adults with advanced clear cell RCC after 1-3 systemic therapies, including prior anti-PD-(L)1 and vascular endothelial growth factor receptor tyrosine kinase inhibitor (VEGFR-TKI) therapy. Participants were randomized 1:1 to belzutifan (120 mg) or everolimus (10 mg). Treatment continued until disease progression or unacceptable toxicity. Dual primary endpoints were PFS by blinded independent central review (BICR) per RECIST 1.1 and overall survival (OS). The key secondary endpoint was ORR by BICR per RECIST 1.1. Safety was a secondary endpoint. Results At final analysis, median time from randomization to data cutoff date (April 15, 2024) was 35.8 months (range, 26.9-49.2). A total of 374 participants were allocated to belzutifan and 372 to everolimus. The PFS (HR 0.75; 95% CI 0.63-0.88) and ORR (22.7% vs 3.5%) benefits with belzutifan versus everolimus were consistent with prior analyses. Median OS was 21.4 months with belzutifan versus 18.2 months with everolimus (HR 0.92; 95% CI 0.77-1.10; P=0.18). Frequency of grade ≥3 treatment-emergent adverse events (62.9% vs 62.8%) was similar between arms; fewer participants discontinued belzutifan (6.2%) due to an adverse event than everolimus (15.3%). Conclusions At final analysis of the LITESPARK-005 study, significant improvement in OS with belzutifan versus everolimus was not observed in participants with heavily pretreated, advanced RCC after anti-PD-(L)1 and VEGFR-TKI therapy failure. No new safety signals were observed. The significantly improved PFS and ORR with belzutifan versus everolimus earlier in this study continue to support belzutifan as a treatment option in refractory RCC.

## 2. Organoid drug sensitivity-guided adjuvant chemotherapy versus physicians’ choice adjuvant chemotherapy for pancreatic cancer (ORACLE): a single-centre, open-label, phase 2, randomised controlled trial

The Lancet Oncology, 2026-12-01. Shi X, Guo S, Shi H, et al.. [doi:10.1016/s1470-2045(26)00558-9](https://doi.org/10.1016/s1470-2045(26)00558-9) · [PubMed 43233992](https://pubmed.ncbi.nlm.nih.gov/43233992/)

**Score 21**: journal tier 4 (+8); randomised or phase 3 (+4); registered trial NCT04931394 (+2); 21 records named (+6); 1 citations (+1).

Suggested id `paper-shi-organoid-drug-sensitivity-guided-lancet-oncology-2026`, paperType `rct` (a guess), journals `lancet-oncology`. Would link to cancers: `pancreatic`, `urethral-adenocarcinoma`, `lung-adenocarcinoma`; drugs: `gemcitabine-nab-paclitaxel`, `nab-paclitaxel`, `fluorouracil`, `gemcitabine-cisplatin`, `gemcitabine`, `oxaliplatin`, `leucovorin`, `irinotecan`; trials: `nct04605913`, `nct07381309`, `nct06949111`, `nct06782685`, `nct06976944`, `nct07337551`, `alphabreak`; technologies: `functional-precision-medicine-haematology`, `organoids`; pathways: `pancreatic-cancer-signalling`.

> Background Adjuvant chemotherapy improves prognosis in resected pancreatic cancer, yet substantial interpatient heterogeneity in treatment response remains a crucial challenge. Patient-derived organoids have emerged as a promising functional platform for predicting chemotherapy sensitivity, but their clinical utility lacks validation from prospective randomised controlled trials. We aimed to assess whether patient-derived organoid-guided selection of adjuvant chemotherapy improves disease-free survival compared with empirical physician's choice in patients with resected pancreatic cancer. Methods We conducted the ORACLE trial, a single-centre, open-label, phase 2, exploratory, randomised controlled study at Changhai Hospital (Shanghai, China). Eligible patients were aged 18-80 years with an Eastern Cooperative Oncology Group (ECOG) performance status of 0 or 1, histologically confirmed pancreatic adenocarcinoma who had undergone R0 resection, with no previous chemotherapy or radiotherapy, and successful patient-derived organoid culture. Patients were randomly assigned (1:1) in permuted blocks of four via a computer-generated sequence to organoid-guided or empirical (physician's choice) adjuvant chemotherapy (gemcitabine plus nab-paclitaxel [AG]: gemcitabine 1000 mg/m 2 and nab-paclitaxel 125 mg/m 2 intravenously on days 1, 8, and 15 of every 28 days for six cycles; modified FOLFIRINOX [mFFX]: oxaliplatin 85 mg/m 2 , irinotecan 150 mg/m 2 , leucovorin 400 mg/m 2 , and fluorouracil 2400 mg/m 2 over 46 h intravenously every 14 days for 12 cycles). Treatment allocation was open-label, but independent outcome assessors were masked. In the organoid-guided group, choice of therapy was based on screening of patient-derived organoids for ex vivo sensitivity to AG and mFFX using area under the curve metrics benchmarked against a reference library. The primary endpoint was disease-free survival, defined as the time from randomisation to radiologically confirmed disease recurrence or death from any cause, whichever occurred first, analysed in the intention-to-treat and per-protocol populations. Secondary endpoints were overall survival, 1-year disease-free survival rate, organoid establishment rate, and concordance between patient-derived organoid drug sensitivity and patient response. This study is registered with ClinicalTrials.gov, NCT04931394 and is complete. Findings Between June 21, 2021, and May 31, 2024, 564 patients were enrolled and screened and 240 patients had organoid cultures successfully established and were randomly assigned to the organoid-guided group (n=120) or the empirical group (n=120). 154 (64%) patients were male and 86 (36%) were female; all were Chinese. The median age of the overall cohort was 62 years (IQR 57-70). As of the clinical cutoff date (May 31, 2025), median follow-up was 26·8 months (IQR 23·7-30·4). In the intention-to-treat population, median disease-free survival was 23·5 months (95% CI 19·2-not reached [NR]) in the organoid-guided group and 18·2 months (13·8-24·1) in the empirical group (hazard ratio [HR] 0·69 [95% CI 0·49-0·97], p=0·031). In the per-protocol population, median disease-free survival was 31·3 months (95% CI 24·3-NR) vs 22·5 months (17·8-28·5; HR 0·60 [0·40-0·89]; p=0·010). In the intention-to-treat group, median overall survival was not reached (95% CI NR-NR) for the organoid-guided group versus 32·1 months (26·2-NR) in the empirical group (HR 0·49 [95% CI 0·30-0·79]; p=0·0027), and 1-year disease-free survival rate was 78% (95% CI 71-86) versus 64% (56-73). Median disease-free survival among patients receiving organoid-predicted sensitive regimens was 31·3 months (95% CI 31·3-NR) compared with those receiving intermediate sensitivity regimens (22·5 months [16·2-NR]) or resistant regimens (14·8 months [11·4-NR]). Organoid-based guidance resulted in 40 (33%) of 120 patients receiving sensitive therapy compared with 15 (13%) of 120 patients in the empirical group. Grade 3-4 adverse events occurred in 52 (50%) of 105 patients in the organoid-guided group and 55 (53%) of 103 in the empirical group. The most common were neutropenia (20 [19%] vs 21 [20%]), peripheral neuropathy (10 [10%] vs 12 [12%]), diarrhoea (13 [12%] vs 11 [11%]) and increased γ-glutamyltransferase level (nine [9%] vs 11 [11%]). No treatment-related deaths occurred. Interpretation To our knowledge, the ORACLE trial provides the first prospective randomised evidence that patient-derived organoid-guided adjuvant chemotherapy significantly improves disease-free survival and overall survival in resected pancreatic cancer. These findings support functional precision medicine as a clinically actionable strategy. Longer follow-up and multicentre external validation are needed. Funding Noncommunicable Chronic Diseases-National Science and Technology Major Project, National Natural Science Foundation of China, Clinical Research Project of Shanghai Municipal Health Commission, Shanghai Science and Technology Innovation Action Plan, Shanghai Municipal Digital Transformation Special Fund Project, The Shanghai "Rising Stars of Medical Talents" Youth Development Program, Yangpu District Health Commission of Shanghai Municipality, Navy Military Medical University, and Multi-center clinical research project on major diseases of the First Affiliated Hospital of Naval Military Medical University.

## 3. Adjuvant Sintilimab-Capecitabine vs Capecitabine Alone in Locoregionally Advanced Nasopharyngeal Carcinoma

JAMA Oncology, 2026-12-23. Liu LT, Li YF, Chen J, et al.. [doi:10.1001/jamaoncol.2026.5486](https://doi.org/10.1001/jamaoncol.2026.5486) · [PubMed 43231476](https://pubmed.ncbi.nlm.nih.gov/43231476/)

**Score 20**: journal tier 4 (+8); randomised or phase 3 (+4); registered trial NCT05201859 (+2); 10 records named (+6).

Suggested id `paper-liu-adjuvant-sintilimab-capecitabine-capecitabine-jama-oncology-2026`, paperType `rct` (a guess), journals `jama-oncology`. Would link to cancers: `locoregionally-advanced-nasopharyngeal-carcinoma`, `nasopharyngeal`; drugs: `capecitabine-temozolomide`, `capecitabine`, `sintilimab`; trials: `nct07381309`, `nct07750951`, `nct06121505`, `nct05281471`, `nct06463665`.

> Importance Patients with locoregionally advanced nasopharyngeal carcinoma (LA-NPC) and a suboptimal response to induction chemotherapy (IC) remain at high risk of disease progression despite IC plus concurrent chemoradiotherapy (CCRT). Objective To evaluate the efficacy and safety of adjuvant sintilimab plus capecitabine compared with capecitabine alone in patients with LA-NPC and suboptimal response to IC. Design, Setting, and Participants This open-label phase 2 randomized clinical trial enrolled patients aged 18 to 70 years (no prior anticancer therapy at registration before IC) with stage II to IVA (excluding T2N0) nonkeratinizing LA-NPC and a suboptimal response to IC, defined as detectable Epstein-Barr virus DNA and/or stable or progressive disease after IC. After CCRT, eligible patients were randomized 1:1 to receive adjuvant sintilimab plus capecitabine or capecitabine alone. Patients were randomized between May 17, 2022, and October 20, 2023, and follow-up is ongoing. Data for this trial were analyzed from March to July 2026. Interventions Patients received either sintilimab, 200 mg, intravenously on days 1 and 14 after randomization, then every 3 weeks beginning 28 days after CCRT, for 10 cycles in total, plus capecitabine, 1000 mg/m, orally twice daily on days 1 to 14 every 3 weeks, for 8 cycles, or capecitabine alone using the same schedule. Main Outcomes and Measures The primary end point was 2-year progression-free survival (PFS) in the intention-to-treat population. Safety was assessed in participants receiving at least 1 assigned dose. Results Among 150 randomized patients (median [IQR] age, 46 [37-52] years; 106 [70.7%] male), 76 were assigned to sintilimab plus capecitabine and 74 to capecitabine alone. At a median (IQR) follow-up of 41.0 (35.3-44.0) months, the 2-year PFS rate was 88.2% (90% CI, 80.4%-93.0%) in the sintilimab-capecitabine group and 87.8% (90% CI, 79.9%-92.8%) in the capecitabine group (stratified hazard ratio, 0.87; 90% CI, 0.44-1.72; P =.77). The safety analyses included 74 patients in the sintilimab-capecitabine group and 71 in the capecitabine group, with the most common grade 3 or higher acute adverse events among patients being neutropenia (9 [12%] vs 4 [6%]), hand-foot syndrome (6 [8%] vs 7 [10%]), and anemia (6 [8%] vs 6 [8%]). Two patients in the sintilimab-capecitabine group experienced grade 3 immune-mediated myocarditis, and no treatment-related deaths occurred. Conclusions and Relevance In this randomized clinical trial, adding adjuvant sintilimab to capecitabine did not result in a statistically significant improvement in PFS among patients with LA-NPC who had suboptimal IC response; however, limited events and wide confidence intervals preclude excluding a clinically meaningful benefit. Trial Registration ClinicalTrials.gov Identifier: NCT05201859

## 4. Continuation of osimertinib with platinum-pemetrexed after extracranial progression in EGFR -mutant non-small cell lung cancer with controlled CNS metastases: EPONA (TORG1938) randomized phase II trial

Journal of Clinical Oncology, 2026-12-21. Okuma Y, Nomura S, Murakami S, et al.. [doi:10.1200/jco-26-02795](https://doi.org/10.1200/jco-26-02795) · [PubMed 43222645](https://pubmed.ncbi.nlm.nih.gov/43222645/)

**Score 18**: journal tier 4 (+8); randomised or phase 3 (+4); 14 records named (+6).

Suggested id `paper-okuma-continuation-osimertinib-platinum-pemetrexed-jco-2026`, paperType `rct` (a guess), journals `jco`. Would link to cancers: `lung-cancer`, `nsclc`; drugs: `osimertinib`, `pemetrexed`, `platinum-etoposide`; targets: `egf`, `egfr`; trials: `nct05318573`, `nct07381309`, `nct07777822`, `nct07728955`, `nct06441344`; pathways: `nsclc-signalling`, `sclc-signalling`.

> PURPOSE Optimal treatment after extracranial progression on osimertinib remains uncertain in patients with epidermal growth factor receptor (EGFR)-mutated non-small cell lung cancer (NSCLC) and controlled central nervous system (CNS) metastases. We investigated whether continuing osimertinib with platinum-pemetrexed improves outcomes. PATIENTS AND METHODS Patients with EGFR-mutated nonsquamous NSCLC, CNS metastases controlled for ≥ 32 weeks on osimertinib, and extracranial progression were randomly assigned 1:1 to platinum-pemetrexed with or without continued osimertinib. The primary endpoint was progression-free survival (PFS). RESULTS Between 2020 and 2025, 90 patients were randomly assigned (45 per group). Median PFS was 6.2 months with continued osimertinib versus 3.8 months with chemotherapy alone (adjusted hazard ratio [HR], 0.49; 95% CI, 0.31–0.76; one-sided P = 0.0007). Median overall survival at the interim analysis (61 deaths) was 17.6 versus 17.4 months (adjusted HR, 0.83; 95% CI, 0.50–1.39). CNS progression without preceding extracranial progression occurred in 6 versus 19 patients; 12-month cumulative incidence was 11.1% versus 40.0% (Fine–Gray HR, 0.25; 95% CI, 0.10–0.59; P = 0.0006). Grade ≥3 adverse events occurred in 80.0% versus 53.3% of patients, including decreased neutrophil count (51.1% vs 33.3%) and anemia (44.4% vs 15.6%). CONCLUSION Continuation of osimertinib with platinum-pemetrexed significantly prolonged PFS and reduced CNS progression in patients with EGFR-mutated NSCLC and controlled CNS metastases despite extracranial progression, although toxicity was increased.

## 5. Gedatolisib in Hormone Receptor-Positive, HER2-Negative, PIK3CA-Mutant Advanced Breast Cancer

Annals of Oncology, 2026-12-01. Pistilli B, Curigliano G, Layman RM, et al.. [doi:10.1016/j.annonc.2026.12.010](https://doi.org/10.1016/j.annonc.2026.12.010) · [PubMed 43228322](https://pubmed.ncbi.nlm.nih.gov/43228322/)

**Score 18**: journal tier 4 (+8); randomised or phase 3 (+4); 13 records named (+6).

Suggested id `paper-pistilli-gedatolisib-hormone-receptor-positive-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `breast-cancer`; drugs: `fulvestrant`, `palbociclib`, `gedatolisib`, `alpelisib`; targets: `egf`, `aromatase`, `her2`, `mtor`; trials: `nct05501886`, `nct05281471`, `nct06463665`; pathways: `breast-cancer-signalling`.

> Background Gedatolisib, a potent inhibitor of the PI3K/AKT/mTOR pathway, significantly prolonged progression-free survival (PFS) relative to fulvestrant in patients with hormone receptor-positive (HR+), human epidermal growth factor receptor 2-negative (HER2-), PIK3CA wild-type advanced breast cancer (ABC) in VIKTORIA-1 Study 1. Patients and methods VIKTORIA-1 Study 2 is a phase 3 randomized open-label trial that assessed the efficacy of gedatolisib-backbone therapy, comparing gedatolisib, palbociclib, and fulvestrant (gedatolisib-triplet); alpelisib plus fulvestrant; and gedatolisib plus fulvestrant (gedatolisib-doublet) in patients with HR+/HER2-/PIK3CA-mutant (MT) ABC. Eligible patients had disease progression during or following CDK4/6 inhibitor and nonsteroidal aromatase inhibitor treatment. The primary endpoint was PFS, assessed by blinded independent central review, for the gedatolisib-triplet versus alpelisib/fulvestrant. Results A total of 362 patients were randomized 3:3:1. The study met its primary endpoint with a median PFS of 11.1 months for the gedatolisib-triplet vs. 5.6 months for alpelisib/fulvestrant (hazard ratio [HR], 0.50; 95% confidence interval [CI], 0.37-0.68; P Conclusions The study demonstrated clinically meaningful and statistically positive PFS improvement with gedatolisib-palbociclib-fulvestrant, with substantially less hyperglycemia compared with alpelisib plus fulvestrant. Gedatolisib-fulvestrant produced similar results. The contribution of palbociclib in Study 2 was uncertain. The results of VIKTORIA-1 Study 2 support gedatolisib-based therapy as a potential new second-line standard of care for patients with HR+/HER2-/PIK3CA-MT ABC.

## 6. High versus low boost radiation in patients aged 50 years and younger with breast cancer (Young Boost): 10-year results of a multicentre, non-blinded, randomised phase 3 trial

The Lancet Oncology, 2026-12-01. Bosma SCJ, van Werkhoven E, Bartelink H, et al.. [doi:10.1016/s1470-2045(26)00518-8](https://doi.org/10.1016/s1470-2045(26)00518-8) · [PubMed 43223208](https://pubmed.ncbi.nlm.nih.gov/43223208/)

**Score 18**: journal tier 4 (+8); randomised or phase 3 (+4); registered trial NCT00212121 (+2); 4 records named (+4).

Suggested id `paper-bosma-high-low-boost-radiation-lancet-oncology-2026`, paperType `rct` (a guess), journals `lancet-oncology`. Would link to cancers: `invasive-breast-carcinoma-no-special-type`, `breast-cancer`; trials: `control-cipn-trial`; pathways: `breast-cancer-signalling`.

> Background A 16 Gy radiation boost dose to the primary tumour bed after whole-breast irradiation reduces local recurrence risk after lumpectomy for breast cancer. As young age (≤50 years) is a risk factor for local recurrence, the randomised Young Boost trial investigated whether a boost of 26 Gy, compared with 16 Gy, in patients aged 50 years and younger with early-stage breast cancer improves local control at 10 years. Methods In this multicentre, non-blinded, randomised phase 3 trial conducted in the Netherlands (18 centres), France (13 centres), and Germany (one centre), patients aged 50 years and younger with pathological tumour status 1-2 and pathological nodal status 0-2a invasive breast cancer with a microscopically complete excision followed by whole-breast irradiation (equivalent to 50 Gy in 25 fractions) were eligible. Patients were randomly assigned (1:1), using minimisation with a random element, to receive a boost equivalent to 26 Gy (13 fractions) or 16 Gy (8 fractions). The primary endpoint was the 10-year cumulative incidence of local recurrence (all new tumours in the ipsilateral breast were counted as local recurrence). Harms measured were fibrosis, rib pain, and rib fractures. Analyses were by intention-to-treat. This study was registered with ClinicalTrials.gov, NCT00212121. Findings Between Aug 23, 2004, and Dec 23, 2011, 2421 patients were enrolled, 1211 were assigned 16 Gy boost and 1210 were assigned 26 Gy boost. Median follow-up was 11·7 years (IQR 10·0-14·0). All participants were female. Median age was 45 years (IQR 41-48) in both groups. The 10-year cumulative incidence of local recurrence was 4·4% (95% CI 3·4-5·8) in the 16 Gy group and 2·8% (1·9-3·9) in the 26 Gy group (subdistribution hazard ratio 0·61 [95% CI 0·39-0·96]; p=0·032). Moderate-to-severe fibrosis at 10 years was noted in 104 (27%) of 386 patients in the 16 Gy group and 211 (48%) of 439 patients in the 26 Gy group (p Interpretation The 10-year results show a modest but statistically significant improvement of local control with a 26 Gy boost compared with a 16 Gy boost, accompanied by an increased risk of moderate to severe fibrosis. These findings do not support routine boost dose escalation and highlight the importance of balancing improved local control against long-term toxicity. Funding KWF Dutch Cancer Society, Pink Ribbon, and the French Ministry of Health.

## 7. 1016TiP Symbiotic-lung-01: A phase III trial of PF-08634404, a PD-1/VEGF bispecific antibody, vs pembrolizumab plus platinum-based chemotherapy in first-line for locally advanced or metastatic non-small cell lung cancer (NSCLC)

Annals of Oncology, 2026-12-01. Planchard D, Reck M, Roberts-Thomson R, et al.. [doi:10.1016/j.annonc.2026.10.1251](https://doi.org/10.1016/j.annonc.2026.10.1251)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 16 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-planchard-1016tip-symbiotic-lung-iii-annals-of-oncology-2026`, paperType `basic` (a guess), journals `annals-of-oncology`. Would link to cancers: `lung-cancer`, `nsclc`; drugs: `pembrolizumab`, `pf-08634404`, `platinum-etoposide`; targets: `pd1`; trials: `nct05318573`, `symbiotic-lung-01`, `nct06976944`, `nct04153734`, `nct07381309`, `nct07277842`, `nct07728955`, `nct06441344`; pathways: `nsclc-signalling`, `sclc-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 8. 1025eP Atezolizumab (atezo) in patients (pts) with high PD-L1 1L stage IV NSCLC: A phase III multicenter trial in China

Annals of Oncology, 2026-12-01. Lu S, Zhang T, Chen E, et al.. [doi:10.1016/j.annonc.2026.10.1260](https://doi.org/10.1016/j.annonc.2026.10.1260)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 6 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-lu-1025ep-atezolizumab-atezo-pts-annals-of-oncology-2026`, paperType `translational` (a guess), journals `annals-of-oncology`. Would link to cancers: `nsclc`; drugs: `atezolizumab`; targets: `pdl1`; trials: `nct04434040`, `nct07728955`, `nct06441344`.

_No abstract indexed yet: read the paper before writing anything._

## 9. 1071P Surgical journey for the Asian subgroup in MATTERHORN: A global, randomised, phase III study of durvalumab (D) plus 5-fluorouracil, leucovorin, oxaliplatin and docetaxel (FLOT) in resectable gastric / gastroesophageal junction (G / GEJ) adenocarcinoma

Annals of Oncology, 2026-12-01. Muro K, Al-Batran SE, Wainberg ZA, et al.. [doi:10.1016/j.annonc.2026.10.608](https://doi.org/10.1016/j.annonc.2026.10.608)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 13 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-muro-1071p-surgical-journey-asian-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `urethral-adenocarcinoma`, `lung-adenocarcinoma`, `gastric`; drugs: `fluorouracil`, `oxaliplatin`, `durvalumab`, `leucovorin`, `docetaxel`, `flot`; trials: `nct03164616`, `nct06782685`, `matterhorn`, `nct04514419`.

_No abstract indexed yet: read the paper before writing anything._

## 10. 1127TiP Planned Asian-Pacific enrollment for the phase III DAREON®-NEC-1 trial: First-line (1L) obrixtamig + carboplatin/etoposide (SoC) vs SoC in patients (pts) with delta-like ligand 3 (DLL3)-positive extrapulmonary neuroendocrine carcinoma (epNEC)

Annals of Oncology, 2026-12-01. Boerner T, Vandamme T, Pavel ME, et al.. [doi:10.1016/j.annonc.2026.10.665](https://doi.org/10.1016/j.annonc.2026.10.665)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 10 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-boerner-1127tip-planned-asian-pacific-annals-of-oncology-2026`, paperType `translational` (a guess), journals `annals-of-oncology`. Would link to cancers: `extrapulmonary-nec`, `cervical-small-cell-neuroendocrine-carcinoma`; drugs: `carboplatin`, `obrixtamig`, `platinum-etoposide`, `etoposide`; targets: `dll3`; trials: `nct06891833`, `nct04567420`; related: `dll3-expression`.

_No abstract indexed yet: read the paper before writing anything._

## 11. 1142eP Efficacy and safety of fixed-duration pirtobrutinib plus venetoclax–rituximab (PVR) in previously treated chronic lymphocytic leukemia/small lymphocytic lymphoma (CLL/SLL): Chinese subgroup results from a randomized, phase III study (BRUIN CLL-322)

Annals of Oncology, 2026-12-01. Peng H, Zhu H, Jin J, et al.. [doi:10.1016/j.annonc.2026.10.680](https://doi.org/10.1016/j.annonc.2026.10.680)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-peng-1142ep-efficacy-safety-fixed-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `non-hodgkin-lymphoma`, `leukaemia`; drugs: `pirtobrutinib`, `venetoclax`, `rituximab`; trials: `nct04965493`, `nct05281471`, `nct06463665`.

_No abstract indexed yet: read the paper before writing anything._

## 12. 1169P Pooled efficacy and safety of tremelimumab (T) plus durvalumab (D) in a Chinese subpopulation of participants (pts) with unresectable hepatocellular carcinoma (uHCC) from the phase III HIMALAYA study

Annals of Oncology, 2026-12-01. Qin S, Chan SL, Wang W, et al.. [doi:10.1016/j.annonc.2026.10.551](https://doi.org/10.1016/j.annonc.2026.10.551)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-qin-1169p-pooled-efficacy-safety-annals-of-oncology-2026`, paperType `translational` (a guess), journals `annals-of-oncology`. Would link to cancers: `hcc-advanced`, `hcc`; drugs: `tremelimumab`, `durvalumab`; trials: `himalaya`, `nct05281471`, `nct06463665`; pathways: `hepatocellular-carcinoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 13. 153O Outcomes in the Asian subgroup of the phase III, randomized, open-label STELLAR-303 study of zanzalintinib plus atezolizumab (zanza + atezo) vs regorafenib (rego) in patients (pts) with previously treated metastatic colorectal cancer (mCRC)

Annals of Oncology, 2026-12-01. Lee MA, Saeed A, Tabernero J, et al.. [doi:10.1016/j.annonc.2026.10.389](https://doi.org/10.1016/j.annonc.2026.10.389)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 10 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-lee-153o-outcomes-asian-subgroup-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `colorectal`; drugs: `zanzalintinib`, `atezolizumab`, `regorafenib`; trials: `nct06082167`, `nct04434040`, `nct05425940`, `stellar`, `stellar-rectal`; pathways: `colorectal-cancer-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 14. 254P GC101 TIL in patients with advanced mucosal melanoma after anti-PD-1 failure: A subgroup analysis of a randomized phase II trial

Annals of Oncology, 2026-12-01. Mao L, Chen Y, Lin J, et al.. [doi:10.1016/j.annonc.2026.10.277](https://doi.org/10.1016/j.annonc.2026.10.277)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 6 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-mao-254p-gc101-til-advanced-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `mucosal-melanoma`, `melanoma`; drugs: `gc101-til`; targets: `pd1`; trials: `nct07277842`; pathways: `melanoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 15. 294RO Atezolizumab (A) and bevacizumab (B) with transarterial chemoembolization (TACE) or upfront AB in unresectable embolization-eligible hepatocellular carcinoma (eeHCC): Primary analysis of the randomized phase II DEMAND trial (AIO-HEP-0418)

Annals of Oncology, 2026-12-01. Ben Khaled N, Philipp AB, Waldschmidt DT, et al.. [doi:10.1016/j.annonc.2026.10.472](https://doi.org/10.1016/j.annonc.2026.10.472)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-ben-294ro-atezolizumab-bevacizumab-transarterial-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `hcc`; drugs: `atezolizumab`, `bevacizumab-glioma`, `bevacizumab`; trials: `nct04434040`, `nct06791512`, `nct07007767`; pathways: `hepatocellular-carcinoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 16. 330P Sorafenib versus lenvatinib after first-line immune checkpoint inhibitors in patients with advanced hepatocellular carcinoma (SUCCEED, JON2102-H): A randomized phase III study

Annals of Oncology, 2026-12-01. Kobayashi S, Tsumura H, Naganuma A, et al.. [doi:10.1016/j.annonc.2026.10.508](https://doi.org/10.1016/j.annonc.2026.10.508)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 7 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-kobayashi-330p-sorafenib-lenvatinib-first-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `hcc-advanced`, `hcc`; drugs: `lenvatinib`, `sorafenib`; trials: `nct06154538`; technologies: `checkpoint-inhibitor`; pathways: `hepatocellular-carcinoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 17. 331P Lenvatinib versus ramucirumab after first-line immune checkpoint inhibitors in patients with advanced hepatocellular carcinoma and increased alpha-fetoprotein concentrations (SELECT-400, JON2101-H): A randomised non-inferiority phase III study

Annals of Oncology, 2026-12-01. Tsumura H, Kobayashi S, Miyamoto A, et al.. [doi:10.1016/j.annonc.2026.10.509](https://doi.org/10.1016/j.annonc.2026.10.509)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 7 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-tsumura-331p-lenvatinib-ramucirumab-first-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `hcc-advanced`, `hcc`; drugs: `ramucirumab`, `lenvatinib`; trials: `nct06154538`; technologies: `checkpoint-inhibitor`; pathways: `hepatocellular-carcinoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 18. 410RO A randomized phase II study of nivolumab plus ipilimumab or nivolumab plus cabozantinib as first-line therapy, with protocol-specified lenvatinib plus everolimus in the second-line, in metastatic TFE-rearranged renal cell carcinoma

Annals of Oncology, 2026-12-01. Tsimafeyeu I, Baskurt K, Kaldarbekov S, et al.. [doi:10.1016/j.annonc.2026.10.718](https://doi.org/10.1016/j.annonc.2026.10.718)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-tsimafeyeu-410ro-nivolumab-plus-ipilimumab-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `rcc`; drugs: `cabozantinib`, `everolimus`, `lenvatinib`, `ipilimumab`, `nivolumab`, `relatlimab-nivolumab`; pathways: `renal-cell-carcinoma-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 19. 467O Pembrolizumab (Pembro) vs placebo (Pbo) + paclitaxel (Pac) ± bevacizumab (Bev) for platinum-resistant recurrent ovarian cancer (PROC): Post hoc analysis in the East Asia subgroup of the phase III ENGOT-ov65/KEYNOTE-B96 study

Annals of Oncology, 2026-12-01. Nam EJ, Kim JW, Wu X, et al.. [doi:10.1016/j.annonc.2026.10.826](https://doi.org/10.1016/j.annonc.2026.10.826)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 10 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-nam-467o-pembrolizumab-pembro-placebo-annals-of-oncology-2026`, paperType `basic` (a guess), journals `annals-of-oncology`. Would link to cancers: `platinum-resistant-ovarian-cancer`, `ovarian`; drugs: `pembrolizumab`, `bevacizumab-glioma`, `bevacizumab`, `platinum-etoposide`; trials: `nct06976944`, `nct04153734`, `nct06791512`, `nct07007767`.

_No abstract indexed yet: read the paper before writing anything._

## 20. 471O Dose-dense chemotherapy without/with bevacizumab after primary cytoreduction: Efficacy by the modeled CA-125 KELIM and surgery outcome in GOG-0262 phase III trial

Annals of Oncology, 2026-12-01. You B, Purdy C, Guntupalli S, et al.. [doi:10.1016/j.annonc.2026.10.830](https://doi.org/10.1016/j.annonc.2026.10.830)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-you-471o-dose-dense-chemotherapy-annals-of-oncology-2026`, paperType `basic` (a guess), journals `annals-of-oncology`. Would link to drugs: `bevacizumab-glioma`, `bevacizumab`; trials: `nct07381309`, `nct06791512`, `nct07007767`, `nct05281471`, `nct06463665`; technologies: `serum-tumour-markers`.

_No abstract indexed yet: read the paper before writing anything._

## 21. 516P Efficacy and safety of relacorilant plus nab-paclitaxel vs nab-paclitaxel monotherapy in patients with platinum-resistant ovarian cancer: A systematic review and meta-analysis of phase II and phase III randomized controlled trials

Annals of Oncology, 2026-12-01. Usman M, Abubakar M, Yusuf J, et al.. [doi:10.1016/j.annonc.2026.10.873](https://doi.org/10.1016/j.annonc.2026.10.873)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 10 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-usman-516p-efficacy-safety-relacorilant-annals-of-oncology-2026`, paperType `meta-analysis` (a guess), journals `annals-of-oncology`. Would link to cancers: `platinum-resistant-ovarian-cancer`, `ovarian`; drugs: `gemcitabine-nab-paclitaxel`, `nab-paclitaxel`, `relacorilant`, `platinum-etoposide`; trials: `nct04605913`, `nct06976944`, `nct05281471`, `nct06463665`.

_No abstract indexed yet: read the paper before writing anything._

## 22. 526TiP BEHOLD-Endometrial01: A randomised phase III study evaluating the efficacy and safety of mocertatug rezetecan (Mo-Rez) versus chemotherapy in patients with advanced or recurrent endometrial cancer after platinum-based therapy and immunotherapy

Annals of Oncology, 2026-12-01. Oaknin A, Lee JY, Dal Molin GZ, et al.. [doi:10.1016/j.annonc.2026.10.883](https://doi.org/10.1016/j.annonc.2026.10.883)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 9 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-oaknin-526tip-behold-endometrial01-iii-annals-of-oncology-2026`, paperType `rct` (a guess), journals `annals-of-oncology`. Would link to cancers: `advanced-recurrent-endometrial-cancer`, `endometrial`; drugs: `hs-20089`, `platinum-etoposide`; trials: `nct07286331`, `nct07381309`, `nct05281471`, `nct06463665`; pathways: `endometrial-cancer-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 23. 527TiP Symbiotic-GYN-18 (GOG-3145/ENGOT-EN37/APGOT-EN6/LACOG 0426-EVA): A phase III study of PF-08634404, a PD-1/VEGF bispecific antibody, plus chemotherapy in patients with advanced or recurrent mismatch repair proficient endometrial cancer

Annals of Oncology, 2026-12-01. Lee JY, Antill Y, Casarotto FC, et al.. [doi:10.1016/j.annonc.2026.10.884](https://doi.org/10.1016/j.annonc.2026.10.884)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 8 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-lee-527tip-symbiotic-gyn-gog-annals-of-oncology-2026`, paperType `translational` (a guess), journals `annals-of-oncology`. Would link to cancers: `endometrial`; drugs: `pf-08634404`; targets: `mmr`, `pd1`; trials: `nct07381309`, `nct07277842`; pathways: `endometrial-cancer-signalling`, `mismatch-repair-msi`.

_No abstract indexed yet: read the paper before writing anything._

## 24. 530eTiP FRAmework-01: A three-part phase III study of sofetabart mipitecan (sofe-m) in platinum-resistant ovarian cancer (PROC), and sofe-m plus bevacizumab (bev) in platinum-sensitive ovarian cancer (PSOC)

Annals of Oncology, 2026-12-01. Lee JY, Wu X, O'Cearbhaill RE, et al.. [doi:10.1016/j.annonc.2026.10.887](https://doi.org/10.1016/j.annonc.2026.10.887)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 10 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-lee-530etip-framework-three-part-annals-of-oncology-2026`, paperType `basic` (a guess), journals `annals-of-oncology`. Would link to cancers: `platinum-sensitive-ovarian-cancer`, `platinum-resistant-ovarian-cancer`, `ovarian`; drugs: `sofetabart-mipitecan`, `bevacizumab-glioma`, `bevacizumab`, `platinum-etoposide`; trials: `nct07213804`, `nct06791512`, `nct07007767`.

_No abstract indexed yet: read the paper before writing anything._

## 25. 5O Neoadjuvant pembrolizumab (pembro) or placebo (pbo) plus chemotherapy (chemo) followed by adjuvant pembro or PBO for high-risk early-stage triple-negative breast cancer (TNBC): Final analysis (FA) results from the phase III KEYNOTE-522 study in Asian participants (pts)

Annals of Oncology, 2026-12-01. Dent RA, Hui R, Cortés JC, et al.. [doi:10.1016/j.annonc.2026.10.115](https://doi.org/10.1016/j.annonc.2026.10.115)

**Score 15**: journal tier 4 (+8); randomised or phase 3 (+4); 9 records named (+6); no abstract indexed yet (-3).

Suggested id `paper-dent-neoadjuvant-pembrolizumab-pembro-placebo-annals-of-oncology-2026`, paperType `translational` (a guess), journals `annals-of-oncology`. Would link to cancers: `tnbc`, `breast-cancer`; drugs: `pembrolizumab`; trials: `nct06976944`, `nct04153734`, `nct07381309`, `keynote-522`, `nct03168880`; pathways: `breast-cancer-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 26. Exhaustion-proof TCR-T cells for solid tumors through recalibration of TCR signaling

Cell, 2026-12-01. Wang K, Li G, Huang W, et al.. [doi:10.1016/j.cell.2026.11.036](https://doi.org/10.1016/j.cell.2026.11.036) · [PubMed 43233977](https://pubmed.ncbi.nlm.nih.gov/43233977/)

**Score 14**: journal tier 5 (+10); 4 records named (+4).

Suggested id `paper-wang-exhaustion-proof-tcr-cells-cell-2026`, paperType `translational` (a guess), journals `cell`. Would link to drugs: `afamitresgene-autoleucel`; trials: `nct05281471`, `nct06463665`; technologies: `tcr-t`.

> T cell receptor-engineered T cell (TCR-T) therapy holds great promise for treating solid tumors, highlighted by the FDA-approved Afami-cel, but its clinical efficacy remains hindered by T cell exhaustion driven by chronic antigen stimulation within the tumor microenvironment. Here, we present a strategy to optimize T cell antigen receptor (TCR) signaling by systematically engineering the diverse signaling modules of the CD3ζ chain, including immunoreceptor tyrosine-based activation motifs (ITAMs), basic-rich sequences (BRSs), and ubiquitination sites. Through in vivo high-throughput screening of primary TCR-T cells, we identified a CD3ζ variant with inactivation of the distal ITAM (ITAM M3) that achieves an optimal balance between effector function and exhaustion resistance. Under chronic antigen stimulation, ITAM M3 TCR-T cells exhibited enhanced proliferation, sustained cytotoxicity, and reduced exhaustion phenotypes. In multiple solid tumor models, ITAM M3 conferred superior antitumor efficacy compared with conventional TCR-T cells. Together, our findings establish a broadly applicable approach to enhance TCR-T cell functionality for improving TCR-T therapy across diverse solid tumor indications.

## 27. T cell responses distinguish oral dysplasia cases that progressed to cancer

Nature, 2026-12-23. Qiu J, Stensland ZC, Lee JJH, et al.. [doi:10.1038/s41586-026-11460-0](https://doi.org/10.1038/s41586-026-11460-0) · [PubMed 43234971](https://pubmed.ncbi.nlm.nih.gov/43234971/)

**Score 11**: journal tier 5 (+10); 1 record named (+1).

Suggested id `paper-qiu-cell-responses-distinguish-oral-nature-2026`, paperType `observational` (a guess), journals `nature`. Would link to targets: `cxcl10`.

> The factors that determine which oral premalignant lesions progress to cancer remain unclear. Immune responses to early lesions result in cancer immunoediting 1 , so variability in their nature and strength may influence risk of cancer progression. Here we show in a human retrospective cohort that T-cell-mediated immune responses arise in oral premalignant dysplasia years before invasive cancer develops and distinguish lesions that progress from those that do not. Progressing lesions were characterized by robust infiltration of CXCL13 + CD8 + T cells in proximity to dysplastic epithelial cells and macrophages expressing interferon-stimulated genes, including the T cell-recruiting chemokines CXCL9, CXCL10 and CXCL11. Infiltrating CXCL13 + CD8 + T cells were clonally expanded and persisted through malignant transformation. Over time, their frequency and transcriptional profile remained stable, whereas myeloid cells accumulated and basal epithelial cells upregulated an extracellular matrix-associated transcriptional program partly induced by interferon-γ. The transition to invasive cancer was subsequently marked by tissue remodelling accompanied by a shift of the CXCL13 + CD8 + T cells from the epithelium to the underlying stroma. Our results provide evidence that interferon-γ-driven immune signatures are detectable early and distinguish progressing oral lesions.

## 28. FDA Approves First New Hormone Therapy in Decades for Early-Stage Breast Cancer

JAMA, 2026-12-23. Richmond S. [doi:10.1001/jama.2026.26139](https://doi.org/10.1001/jama.2026.26139) · [PubMed 43231566](https://pubmed.ncbi.nlm.nih.gov/43231566/)

**Score 9**: journal tier 5 (+10); 2 records named (+2); no abstract indexed yet (-3).

Suggested id `paper-richmond-fda-approves-first-new-jama-2026`, paperType `basic` (a guess), journals `jama`. Would link to cancers: `breast-cancer`; pathways: `breast-cancer-signalling`.

_No abstract indexed yet: read the paper before writing anything._

## 29. Poor outcomes in colon cancer when tissue and cell state change together

Nature, 2026-12-23. Unknown. [doi:10.1038/d41586-026-03863-w](https://doi.org/10.1038/d41586-026-03863-w) · [PubMed 43234999](https://pubmed.ncbi.nlm.nih.gov/43234999/)

**Score 9**: journal tier 5 (+10); 2 records named (+2); no abstract indexed yet (-3).

Suggested id `paper-anon-poor-outcomes-colon-cancer-nature-2026`, paperType `basic` (a guess), journals `nature`. Would link to cancers: `colon-cancer`; technologies: `state-arc`.

_No abstract indexed yet: read the paper before writing anything._

## 30. Almost half of patients with cancer not diagnosed within NHS target, analysis finds

BMJ, 2026-12-22. Iacobucci G. [doi:10.1136/bmj-2026-101802](https://doi.org/10.1136/bmj-2026-101802) · [PubMed 43228394](https://pubmed.ncbi.nlm.nih.gov/43228394/)

**Score 7**: journal tier 5 (+10); no abstract indexed yet (-3).

Suggested id `paper-iacobucci-almost-half-cancer-not-bmj-2026`, paperType `translational` (a guess), journals `bmj`. No record named in the title or abstract.

_No abstract indexed yet: read the paper before writing anything._

## 31. GLP-1 Receptor Agonists Linked With Better Survival in Head and Neck Cancer

JAMA, 2026-12-23. Richmond S. [doi:10.1001/jama.2026.26141](https://doi.org/10.1001/jama.2026.26141) · [PubMed 43231562](https://pubmed.ncbi.nlm.nih.gov/43231562/)

**Score 7**: journal tier 5 (+10); no abstract indexed yet (-3).

Suggested id `paper-richmond-glp-receptor-agonists-linked-jama-2026`, paperType `basic` (a guess), journals `jama`. No record named in the title or abstract.

_No abstract indexed yet: read the paper before writing anything._
