# Fill gaps: 10 December 2026 (task: gaps)

Worklists: `.fill-gaps/issue.md` (issue #336, refresh of 2026-12-09) and `.fill-gaps/gap-audit.md` (gap audit 2026-12-10).
I did not see any text in either worklist, or in any fetched page, that tried to give me instructions.

**I did not run the gates** (validate, typecheck, lint, vitest). They run after this report.

## Filled (5 items)

- `insite-her2-neu-cb11`: new test record in `src/data/tests-cdx-devices.ts`, mapped in `CDX_DEVICE_IDS` (`src/data/biomarker-readouts.ts`). Audit class 1 #8. Status is withdrawn (openFDA decision code APWD). Sources: openFDA PMA P040030 (`api.fda.gov/device/pma.json?search=pma_number:P040030`); openFDA PMA field definitions (`open.fda.gov/fields/devicepma.yaml`, APWD = "Withdrawal after approval."); FDA companion diagnostic list (content current as of 11/03/2026).
- `biogenex`: new company record in `src/data/tests-cdx-devices.ts`. Its `companyId` is now set on the InSite row in `src/data/cdx-fda-rows.ts`. Audit class 1 #6. Sources: openFDA PMA P040030; openFDA 510(k) records for the applicant Biogenex, including K012960 and K013148 from 2002, which give the San Ramon, CA address.
- `inform-her2-neu`: new test record in `src/data/tests-cdx-devices.ts`, mapped in `CDX_DEVICE_IDS`. Audit class 1 #7. Status is withdrawn (APWD). The original 1997 approval statement describes a prognostic use, and the openFDA records hold no supplement that adds trastuzumab; the record says both. Sources: openFDA PMA P940004 (all entries: the original approval and S001); openFDA field definitions; FDA companion diagnostic list.
- `spot-light-her2-cish`: new test record in `src/data/tests-cdx-devices.ts`. Audit class 1 #9. Status is withdrawn (APWD). Sources: openFDA PMA P050040; openFDA field definitions; FDA companion diagnostic list. **Not yet mapped in `CDX_DEVICE_IDS`:** `src/components/biomarker-cdx-link.test.ts` uses this device as its example of a device left as plain text. A person needs to pick a new example for that test, then add `"SPOT-LIGHT HER2 CISH Kit": "spot-light-her2-cish"` to the map.
- `orn252`: new drug record in `src/data/drugs-deal-assets.ts`, added to `assets` on deal `d-2026-lilly-orna` (`src/data/deals.ts`) and to `drugs` on `orna-therapeutics` (`src/data/companies.ts`). Audit class 1 #3. Source: ClinicalTrials.gov v2 NCT07439796 (phase 1, healthy adults, sponsor Orna Therapeutics; describes ORN252 as an LNP-encapsulated circular RNA encoding an anti-CD19 CAR). No cancer is linked, because the registry names no disease. There is no trial record either: the study is in healthy volunteers, and the record links to it by URL.

## Skipped or left open

- **Issue, all companies** (PMV Pharma is already in the corpus; Abcuro, Purple Biotech, INmune Bio, Odyssey, CANbridge, Alethio, Conveyor, OncoVITA and the rest). A company record needs `hq`. None of the reachable sources gave one: ClinicalTrials.gov and the EMA orphan pages name the sponsor but not its address. Hosts needed: the companies' own websites and `sec.gov`. Notes from the checks:
  - Abcuro has a completed phase 1 trial in T-cell large granular lymphocytic leukaemia (NCT05532722).
  - Purple Biotech's trials are registered under Famewave Ltd. and TyrNovo Ltd. Nothing reachable ties those names to Purple Biotech.
  - INmune Bio's oncology studies are small: NCT06056791 (12 participants, completed) and NCT05933070 (terminated).
  - EMA EU/3/26/3297 names its sponsor only as "OncoVITA", with no address.
- **Issue, "stale sources" section**: skipped as instructed. A stale source is a fetcher fault, which is a script change for a person.
- **Audit class 1 #1, HRS-9821**: skipped. The deal row describes it as a PDE3/4 inhibitor for COPD, which is not oncology.
- **Audit class 1 #2, MC-339**: skipped. ClinicalTrials.gov has no study (searched MC-339 and MC339), and the novartis.com source is not reachable.
- **Audit class 1 #4 and #5, AraLinQ and "up to seven preclinical ADCs"**: skipped. These are a platform and an unnamed group, not products.
- **Audit class 1 #10 to #21, software vendor and open-source maintainer links**: skipped. `src/data/software.ts` and `src/data/open-source.ts` are generated from `scripts/software-curated.ts` and `scripts/open-source-curated.ts`, which are outside what this run may edit. Two of these matches are wrong in any case: "Atlas" is not Atlas Venture, and "Peter Yang" is not Peter Mac.
- **Audit class 3 #1 to #8, a readout that omits a test**: skipped. On reading, each suggestion pairs a test with the wrong readout:
  - BRACAnalysis CDx is a germline whole-blood test, not a somatic one.
  - The HER2 CISH and FISH kits are gene tests, not IHC 3+ tests.
  - SP263 scores tumour cells, while the readout it was matched to is the SP142 immune-cell score.
  - MMR IHC measures mismatch repair protein, not MSI.
  - myChoice CDx and FoundationFocus are not the prostate HRR tests.
  Adding these would put wrong tests on patient pages. One suggestion, ONCO/Reveal Dx on `egfr-t790m`, I did not check against the FDA list, so I left it for a person.
- **Audit class 3 #9 to #33, a test record "in drugs, so it shows only under Connected"**: skipped. The fix is in how the "Tests that measure it" box reads its sources, which is product code, not data.
