import { describe, expect, it } from "vitest";
import { argumentGraph, decisionModels } from "@/data/reasoning";
import { enrolmentEnvelopesWave16 as rows, Wave16EnvelopeSchema, type Wave16Envelope } from "@/data/reasoning/enrolment-envelopes-wave16";
import { graph } from "@/lib/graph";
import { optionSituations } from "./decision";
import { envelopeNumberGrounding, envelopeNumbers, evaluateEnrolmentEnvelope } from "./enrolment-envelope";
import { compareOptionsForBoard, envelopeGraph } from "./tumor-board";

const expected = [
  "cm214-itt", "kn426-itt", "cm9er-itt", "clear-itt",
  "mtnbc-keynote-355", "mtnbc-tropion-breast02", "mtnbc-olympiad", "mtnbc-destiny-breast04",
  "ascent-03-itt", "ascent-brain-metastasis-negative", "ascent-final-itt",
  "mhrpos-ml2", "mhrpos-m3", "mhrpos-pal2", "mhrpos-capi", "mhrpos-db06", "mhrpos-tropics",
  "polarix-itt", "zuma7-itt", "transform-itt", "starglo-itt", "epcore-nhl-1-lbcl", "aml-quantum-first",
  "sts-eortc", "sts-lms", "sts-spear", "csccm-cpost-itt",
];

const rowFor = (id: string) => rows.find(row => row.cohortId === id)!;

// A number in another criterion (for example, an age in a washout period) cannot ground this one.
function unsupported(row: Wave16Envelope) {
  const numbers = envelopeNumbers(row);
  if (row.kpsMin !== undefined) numbers.push({ field: "kpsMin", value: row.kpsMin });
  return numbers.filter(({ field, value }) => !row.sources.some(s =>
    s.supports.includes(field) && s.text.match(/\d+(?:\.\d+)?/g)?.includes(String(value))));
}

describe("Wave 16 enrolment envelopes", () => {
  it("covers each cohort once under its own trial, with two analyses of ASCENT", () => {
    const g = argumentGraph();
    expect(rows.map(r => r.cohortId).sort()).toEqual([...expected].sort());
    // Only ASCENT has two populations with distinct CNS criteria under the same registration.
    const repeated = rows.filter((r, i) => rows.findIndex(other => other.nctId === r.nctId) !== i);
    expect(repeated.map(r => r.nctId)).toEqual(["NCT02574455"]);
    for (const row of rows) {
      expect(Wave16EnvelopeSchema.parse(row)).toEqual(row);
      const cohort = g.cohorts.get(row.cohortId);
      expect(cohort?.trial, row.cohortId).toBeDefined();
      expect(graph().get(cohort!.trial!), row.cohortId).toMatchObject({ kind: "trial", nct: row.nctId });
    }
  });

  it("keeps ASCENT's primary-analysis caveat without excluding treated stable brain metastases from the trial", () => {
    const id = "mtnbc-later-sg";
    const model = decisionModels.find(m => m.options.some(o => o.id === id))!;
    const option = model.options.find(o => o.id === id)!;
    const board = compareOptionsForBoard(argumentGraph(), model, {
      ...optionSituations(option)[0], cnsMetastasisStatus: ["stable-treated"],
    });
    const row = board.options.find(o => o.id === id)!;
    const cnsFit = (id: string) => row.enrolment?.cohorts.find(c => c.cohort === id)?.findings.find(f => f.criterion === "cns")?.fit;
    expect(cnsFit("ascent-brain-metastasis-negative")).toBe("outside");
    expect(cnsFit("ascent-final-itt")).toBe("inside");
    const kinds = row.caveats.map(c => c.kind);
    expect(kinds).toContain("cns-evidence-restricted");
    expect(kinds).not.toContain("enrolment-outside");
  });

  it("applies the published sarcoma and C-POST bounds, including both age endpoints", () => {
    const g = envelopeGraph(argumentGraph());
    for (const id of ["sts-eortc", "sts-lms", "sts-spear", "csccm-cpost-itt"]) {
      const fit = (score: number) => evaluateEnrolmentEnvelope(g, id, {}, { ecogScore: score }).findings.find(f => f.criterion === "ecog")?.fit;
      expect([0, 1, 2].map(fit), id).toEqual(["inside", "inside", "outside"]);
    }
    for (const [id, min, max] of [["sts-eortc", 18, 60], ["sts-spear", 16, 75]] as const) {
      const fit = (ageYears: number) => evaluateEnrolmentEnvelope(g, id, {}, { ageYears }).findings.find(f => f.criterion === "age")?.fit;
      expect([min - 1, min, max, max + 1].map(fit), id).toEqual(["outside", "inside", "inside", "outside"]);
    }
  });

  it("grounds every bound in a quote for that field and passes the graph audit", () => {
    for (const row of rows) {
      expect(envelopeNumberGrounding(row), row.cohortId).toEqual([]);
      expect(unsupported(row), row.cohortId).toEqual([]);
      expect(row.sources.some(s => s.supports.includes("cns")), row.cohortId).toBe(true);
      expect(Boolean(row.unverified?.ecogMax)).toBe(row.ecogMax === undefined);
    }
    const aml = rowFor("aml-quantum-first");
    expect(unsupported({ ...aml, ageMax: 50 })).toEqual([{ field: "ageMax", value: 50 }]);
    expect(unsupported({ ...rowFor("cm214-itt"), kpsMin: 71 })).toEqual([{ field: "kpsMin", value: 71 }]);
  });

  it("labels the list each registry criterion belongs to, including exceptions to exclusions", () => {
    for (const row of rows) {
      for (const s of row.sources) {
        const url = new URL(s.url);
        expect(url.protocol).toBe("https:");
        if (!["clinicaltrials.gov", "cdn.clinicaltrials.gov"].includes(url.hostname)) continue;
        expect(url.pathname).toContain(row.nctId);
        expect(["inclusion", "exclusion"], s.text).toContain(s.section);
      }
    }
    expect(rowFor("mtnbc-keynote-355").sources.find(s => s.supports.includes("cns"))?.section).toBe("exclusion");
    expect(rowFor("epcore-nhl-1-lbcl").sources.find(s => s.supports.includes("renalMinCrCl"))?.section).toBe("exclusion");
    expect(rowFor("ascent-brain-metastasis-negative").cns).toBe("excluded");
  });

  it("keeps the QuANTUM-First ceiling inclusive without relaxing the strict organ limits", () => {
    const row = rowFor("aml-quantum-first");
    expect(row).toMatchObject({
      nctId: "NCT02668653", ageMin: 18, ageMax: 75, renalMinCrCl: 50, renalMinCrClExclusive: true,
      lvefMin: 45, lvefMinExclusive: true,
    });
    // Evaluate only the age bounds. The graph's inclusive numeric fields cannot express strict cutoffs.
    const { cohortId, ageMin, ageMax, sources } = row;
    const cohort = argumentGraph().cohorts.get(cohortId)!;
    const g = { cohorts: new Map([[cohortId, { ...cohort, envelope: { ageMin, ageMax, sources } }]]) };
    const ageFit = (ageYears: number) => evaluateEnrolmentEnvelope(g, cohortId, {}, { ageYears }).fit;
    expect([17, 18, 75, 75.9, 76].map(ageFit)).toEqual(["outside", "inside", "inside", "inside", "outside"]);
  });
});
