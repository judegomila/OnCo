import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PaperResultSchema, unsourcedNumbers } from "@/lib/paper-result";
import { argumentData, decisionModels, namedSlices } from "./index";

/**
 * The rules a decision area's claims can be held to before the reasoning engine arrives. The engine (#571's
 * argument.ts) checks much more when it binds claims to results; it waits on the clinician review of the
 * patient-safety gates it calls. Until then this holds each area to what can be checked from the records alone.
 */

/** The result files each area brings with it, from #571, unchanged. */
const RESULT_FILES: Record<string, string[]> = {
  "tnbc-residual": ["paper-results-tnbc-residual-2026-12.json", "paper-results-tnbc-perioperative-2026-12.json"],
  // Six of its results are the HER2-positive rows of the residual cancer burden papers, in the triple-negative file.
  "her2-residual": ["paper-results-her2-residual-2026-12.json", "paper-results-tnbc-residual-2026-12.json"],
  // Two of its results are the hormone receptor-positive rows of the residual cancer burden papers, in the same file.
  "hr-positive-cdk46": ["paper-results-hr-positive-cdk46-2026-12.json", "paper-results-tnbc-residual-2026-12.json"],
};

/**
 * Results an area cites that live in a file another step brings. #571 named these results inside
 * src/data/paper-results.json, which is pull request #568's file and arrives with step 3; #568's own version holds the
 * same papers' results without these names. Listed so that the gap is named rather than hidden: each id must still be
 * missing here, and the list goes when step 3 brings the named results.
 */
const AWAITING: Record<string, { file: string; ids: string[] }> = {
  "tnbc-residual": {
    file: "paper-results.json",
    ids: [
      "bre12-158-ddfs-24m-ctdna", "bre12-158-ddfs-hr-ctdna", "bre12-158-dfs-hr-ctdna", "bre12-158-os-hr-ctdna",
      "brightness-efs-hr-carbo-veliparib-vs-carboplatin", "brightness-efs-hr-carbo-veliparib-vs-paclitaxel",
      "brightness-efs-hr-carboplatin-vs-paclitaxel-posthoc", "brightness-grade34-neutropenia",
      "brightness-pcr-carbo-veliparib-vs-carboplatin", "brightness-pcr-carbo-veliparib-vs-paclitaxel",
      "c-trak-tn-ctdna-detection-12m", "c-trak-tn-metastases-at-ctdna-detection-intervention",
      "calgb-40603-pcr-breast-axilla-carboplatin", "calgb-40603-pcr-breast-carboplatin",
      "keynote-522-efs-36m-itt", "keynote-522-efs-36m-rcb0", "keynote-522-efs-36m-rcb1", "keynote-522-efs-36m-rcb2",
      "keynote-522-efs-36m-rcb3", "keynote-522-efs-hr-itt-2020", "keynote-522-efs-hr-itt-2022", "keynote-522-efs-hr-rcb0",
      "keynote-522-efs-hr-rcb1", "keynote-522-efs-hr-rcb2", "keynote-522-efs-hr-rcb3", "keynote-522-os-60m-itt",
      "neo-real-discontinuation-by-adjuvant-regimen", "neopact-efs-3y-by-response", "neopact-efs-3y-itt",
      "neopact-grade3-immune-adverse-events", "neopact-grade3-trae", "neopact-os-3y-itt", "neopact-pcr-rate",
      "olympia-ae-discontinuation-safety-2021", "olympia-idfs-3y-tnbc-neoadjuvant-2021", "olympia-idfs-hr-itt-2021",
      "olympia-idfs-hr-neoadjuvant-2021", "olympia-idfs-hr-tnbc-2021", "olympia-idfs-hr-tnbc-neoadjuvant-2021",
      "olympia-os-hr-itt-2021", "stecklein-efs-hr-ctdna-tnbc-rcb-2-3-adjusted",
    ],
  },
};

const read = (file: string): Record<string, unknown[]> =>
  JSON.parse(fs.readFileSync(path.join(__dirname, "..", file), "utf8")) as Record<string, unknown[]>;

/** Named results in the files present in this checkout, by id. */
function namedResults(files: string[]): Map<string, string> {
  const out = new Map<string, string>();
  for (const file of files) {
    if (!fs.existsSync(path.join(__dirname, "..", file))) continue;
    for (const [pmid, rs] of Object.entries(read(file))) for (const r of rs) {
      const id = (r as { id?: string }).id;
      if (id) out.set(id, pmid);
    }
  }
  return out;
}

const unique = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i);

describe("decision areas brought in from #571", () => {
  it("registers every area with its result files", () => {
    expect(namedSlices.map(([name]) => name).sort()).toEqual(Object.keys(RESULT_FILES).sort());
  });

  it("gives every claim, defeater, cohort, input and decision model its own id", () => {
    expect(unique(argumentData.claims.map(c => c.id))).toEqual([]);
    expect(unique(argumentData.defeaters.map(d => d.id))).toEqual([]);
    expect(unique(argumentData.cohorts.map(c => c.id))).toEqual([]);
    expect(unique(argumentData.inputs.map(i => i.id))).toEqual([]);
    expect(unique(decisionModels.map(m => m.id))).toEqual([]);
  });

  it("binds every result a claim cites", () => {
    const bound = new Set(argumentData.bindings.map(b => b.result));
    const unbound = argumentData.claims.flatMap(c => c.evidence.filter(e => "result" in e && e.result && !bound.has(e.result)).map(e => `${c.id} -> ${(e as { result: string }).result}`));
    expect(unbound).toEqual([]);
  });

  it("points defeaters, inputs, consumers and cohort links at records that exist", () => {
    const claims = new Set(argumentData.claims.map(c => c.id));
    const cohorts = new Set(argumentData.cohorts.map(c => c.id));
    // A defeater may doubt a result no claim binds; the result must still exist.
    const results = new Set([...namedResults(Object.values(RESULT_FILES).flat()).keys(), ...Object.values(AWAITING).flatMap(a => a.ids)]);
    const broken: string[] = [];
    for (const d of argumentData.defeaters) {
      if ("claim" in d.target && !claims.has(d.target.claim)) broken.push(`defeater ${d.id} -> claim ${d.target.claim}`);
      if ("result" in d.target && !results.has(d.target.result)) broken.push(`defeater ${d.id} -> result ${d.target.result}`);
    }
    for (const i of argumentData.inputs) if (i.claim && !claims.has(i.claim)) broken.push(`input ${i.id} -> ${i.claim}`);
    for (const c of argumentData.consumers) for (const id of c.claims) if (!claims.has(id)) broken.push(`card ${c.tool}/${c.card} -> ${id}`);
    for (const c of argumentData.cohorts) {
      for (const p of [c.containedIn ?? []].flat()) if (!cohorts.has(p)) broken.push(`cohort ${c.id} in ${p}`);
      for (const p of c.overlapsWith ?? []) if (!cohorts.has(p)) broken.push(`cohort ${c.id} overlaps ${p}`);
    }
    expect(broken).toEqual([]);
  });

  it("finds every bound result in the area's own files, or names the step that brings it", () => {
    for (const [name, slice] of namedSlices) {
      const own = namedResults(RESULT_FILES[name]);
      const awaiting = AWAITING[name];
      const elsewhere = new Set(awaiting?.ids ?? []);
      const missing = [...new Set(slice.bindings.map(b => b.result))].filter(id => !own.has(id) && !elsewhere.has(id));
      expect(missing, name).toEqual([]);
      // A listed result that has arrived comes off the list.
      if (awaiting) {
        const arrived = namedResults([awaiting.file]);
        expect(awaiting.ids.filter(id => arrived.has(id) || own.has(id)), name).toEqual([]);
      }
    }
  });

  it("parses every result in the areas' files, with every number found in its quoted sentence", () => {
    const problems: string[] = [];
    for (const file of new Set(Object.values(RESULT_FILES).flat())) {
      for (const [pmid, rs] of Object.entries(read(file))) rs.forEach((r, i) => {
        const parsed = PaperResultSchema.safeParse(r);
        if (!parsed.success) problems.push(`${file} ${pmid}[${i}]: ${parsed.error.issues[0]?.message}`);
        else if (unsourcedNumbers(parsed.data).length) problems.push(`${file} ${pmid}[${i}]: unsourced ${unsourcedNumbers(parsed.data).join(", ")}`);
      });
    }
    expect(problems).toEqual([]);
  });
});
