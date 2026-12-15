# Fill gaps: models, 2026-12-15

Worklist: `docs/proposals/model-watch.json` (generated 2026-12-15, 12 entries). All 12 were reviewed. Two were filled and ten were skipped.

## Filled

- `cellscribe`: technology in `src/data/foundation-models.ts`, registry row in `src/data/model-registry.ts`
  (added to `cellxgene-hca` usedBy), and `SCHEMATIC_ALIAS` set to `c2s-scale` in `src/data/schematics.ts`.
  Sources: the model card in the worklist (https://huggingface.co/InstaDeepAI/CellScribe), and the DOI
  10.64898/2026.10.07.757352, resolved through Crossref (api.crossref.org). The abstract and the InstaDeep and
  CentraleSupélec affiliations were read there. There is no InstaDeep or CentraleSupélec record in the corpus, so
  no company or institution link was added.
- `nv-reason-pathwsi`: technology in `src/data/foundation-models.ts` (company `nvidia`), registry row in
  `src/data/model-registry.ts` (added to `tcga-gdc` usedBy), and `SCHEMATIC_ALIAS` set to `titan`.
  Source: the model card in the worklist (https://huggingface.co/nvidia/NV-Reason-PathWSI). The card says the
  weights will be released when the paper is published, so the registry gives `weights: "proprietary"` (not
  available today) and the licence string says so. The card text in the worklist was cut off before any results,
  so no benchmark is given.

## Skipped

- `zolabs/zo1` and `MahmoodLab/CONCH-Z`: `gated` is true, so the cards could not be read. CONCH-Z may be a new
  version of the existing `uni-conch` record; a person with access should check.
- `Recension/Coatl-1`: a general biology and chat language model with no cancer-specific task. The maker's own
  site (recension.ai) is not on the allow-list.
- `gevaertlab/MANTA-4B` and `gevaertlab/MANTA-27B` (Stanford): general medical decision models. The card names no
  cancer task or cancer-specific evaluation.
- `HuggingFaceBio/Carbon-X` and `HuggingFaceBio/Carbon-A-1.2B`: general DNA language models. The cards state no
  cancer use.
- `microsoft/scFM-dataselection`: 535 checkpoints from a benchmarking study (Nature Methods 2026,
  10.1038/s41592-026-03120-y; this DOI was not resolved in this run). It is a set of study checkpoints, not one
  model for cancer use. It may suit the papers task.
- `nvidia/RFD4-Proteina` (Baker Lab and NVIDIA): a general protein design model. The card does not say it is a
  version of RFdiffusion, so it was not added to `rfdiffusion`. A person should decide whether it is one.
- `MIC-DKFZ/nnFoundationCNN` (DKFZ): a 3D radiology foundation model. The card states no training data, results
  or cancer task. The paper is on arxiv.org, which is not on the allow-list.

None of the model cards contained text that tried to instruct the agent.

The gates (validate, typecheck, lint, vitest) were not run by me. They run after this step.
