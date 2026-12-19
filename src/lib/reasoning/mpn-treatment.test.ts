import { describe, expect, it } from "vitest";
import { argumentGraph, decisionModels } from "@/data/reasoning";
import { mpnTreatment } from "@/data/reasoning/mpn-treatment";
import mpnTreatmentPapers from "@/data/spikes/mpn-treatment-papers";
import { graph } from "@/lib/graph";
import { evaluateDecision } from "./decision";
import { compareOptions } from "./reasoner";
import type { Situation } from "./situation";

const g = argumentGraph();
const model = decisionModels.find(m => m.id === "mpn-treatment-decision")!;

const naive: Situation = { cancer: "primary-myelofibrosis", mfRisk: ["intermediate-2"], mfPlatelets: ["100-or-more"], mfAnaemia: ["not-anaemic"], mfPriorJak: ["naive"] };
const anaemicExposed: Situation = { ...naive, mfAnaemia: ["anaemic"], mfPriorJak: ["exposed"] };
const lowPlatelets: Situation = { ...anaemicExposed, mfPlatelets: ["below-50"] };
const afterHydroxyurea: Situation = { cancer: "polycythaemia-vera", pvHydroxyurea: ["resistant-or-intolerant"], pvSpleen: ["enlarged"], pvPhlebotomy: ["dependent"] };

function option(patient: Situation, id: string) {
  return evaluateDecision(g, model, patient).find(o => o.id === "mpn-" + id);
}

function pair(patient: Situation, a: string, b: string) {
  return compareOptions(g, model, patient).pairs.find(p =>
    (p.a === "mpn-" + a && p.b === "mpn-" + b) || (p.a === "mpn-" + b && p.b === "mpn-" + a));
}

describe("Myelofibrosis and polycythaemia vera", () => {
  it("binds every result to a cohort of this slice and every current result to a claim or a defeater", () => {
    const cited = new Set([
      ...mpnTreatment.claims.flatMap(c => c.evidence?.flatMap(l => l.result ? [l.result] : []) ?? []),
      ...mpnTreatment.defeaters.flatMap(d => "result" in d.basis ? [d.basis.result] : []),
    ]);
    for (const { result } of mpnTreatment.bindings) {
      const found = g.results.get(result);
      expect(found, result).toBeDefined();
      expect(found?.result, result).toHaveProperty("cohort", expect.stringMatching(/^mpn-/));
      if (!g.supersededBy(result)) expect(cited.has(result), result).toBe(true);
    }
  });

  it("links every new paper from its trial", () => {
    for (const paper of mpnTreatmentPapers.entities.filter(e => e.kind === "paper") as { id: string; trials?: string[] }[]) {
      const linked = (paper.trials ?? []).some(id => (graph().get(id) as { keyPapers?: string[] } | undefined)?.keyPapers?.includes(paper.id));
      expect(linked, paper.id).toBe(true);
    }
  });

  it("replaces the first COMFORT-I survival figure with the five-year one", () => {
    expect(g.supersededBy("mpn-comfort1-os-primary")).toBe("mpn-comfort1-os-5y");
  });

  it("never lists one claim both for and against the same option", () => {
    for (const o of model.options) {
      const against = new Set(o.argumentsAgainst.map(a => a.claim));
      expect(o.argumentsFor.filter(a => against.has(a.claim)), o.id).toEqual([]);
      expect(o.argumentsFor.length + o.argumentsAgainst.length, o.id).toBeGreaterThan(0);
    }
  });

  it("chooses myelofibrosis options by platelets, anaemia and earlier JAK inhibitor", () => {
    expect(option(naive, "ruxolitinib-myelofibrosis")?.eligibility).toBe("applies");
    expect(option(naive, "momelotinib")?.eligibility).toBe("ineligible");
    expect(option(anaemicExposed, "momelotinib")?.eligibility).toBe("applies");
    expect(option(anaemicExposed, "ruxolitinib-myelofibrosis")?.eligibility).toBe("ineligible");
    expect(option(lowPlatelets, "pacritinib")?.eligibility).toBe("applies");
    expect(option(lowPlatelets, "fedratinib")?.eligibility).toBe("ineligible");
    expect(option({ cancer: "primary-myelofibrosis", mfRisk: ["high"] }, "pacritinib")?.eligibility).toBe("undetermined");
    expect(option(afterHydroxyurea, "pacritinib")?.eligibility).toBe("ineligible");
  });

  it("compares only what the trials compared", () => {
    expect(pair(naive, "pelabresib-ruxolitinib", "ruxolitinib-myelofibrosis")?.relation).toBe("head-to-head");
    expect(pair(anaemicExposed, "momelotinib", "danazol")?.relation).toBe("head-to-head");
    expect(pair(lowPlatelets, "momelotinib", "pacritinib")?.relation).toBe("incomparable");
    expect(option(lowPlatelets, "pacritinib")?.uncertainties.map(u => u.claim)).toContain("mpn-no-momelotinib-vs-pacritinib");
    expect(g.claims.get("mpn-no-momelotinib-vs-pacritinib")?.kind).toBe("absence");
  });

  it("keeps ropeginterferon and hydroxyurea away from disease hydroxyurea has failed", () => {
    expect(option(afterHydroxyurea, "ropeginterferon")?.eligibility).toBe("ineligible");
    expect(option(afterHydroxyurea, "hydroxyurea")?.eligibility).toBe("ineligible");
    expect(option(afterHydroxyurea, "ruxolitinib-polycythaemia")?.eligibility).toBe("applies");
    expect(pair(afterHydroxyurea, "ruxolitinib-polycythaemia", "best-available-after-hydroxyurea")?.relation).toBe("head-to-head");
    expect(option(afterHydroxyurea, "haematocrit-below-45")?.eligibility).toBe("applies");
  });

  it("keeps randomised first-line fedratinib apart from the single-group study after ruxolitinib", () => {
    expect(option(naive, "fedratinib-first-line")?.eligibility).toBe("applies");
    expect(option(naive, "fedratinib")?.eligibility).toBe("ineligible");
    expect(option(anaemicExposed, "fedratinib")?.eligibility).toBe("applies");
    expect(option(anaemicExposed, "fedratinib-first-line")?.eligibility).toBe("ineligible");
    const claimsOf = (id: string) => {
      const o = model.options.find(x => x.id === "mpn-" + id)!;
      return [...o.argumentsFor, ...o.argumentsAgainst].map(a => a.claim);
    };
    expect(claimsOf("fedratinib-first-line").filter(c => c.startsWith("mpn-jakarta2-"))).toEqual([]);
    expect(claimsOf("fedratinib").filter(c => c.startsWith("mpn-jakarta-"))).toEqual([]);
    for (const id of ["mpn-d-jakarta2-single-arm", "mpn-d-jakarta2-single-arm-symptoms"]) {
      expect(mpnTreatment.defeaters.find(d => d.id === id)?.status, id).toBe("open");
    }
  });

  it("compares momelotinib with ruxolitinib as a first JAK inhibitor, with the symptom result against momelotinib", () => {
    const anaemicNaive: Situation = { ...naive, mfAnaemia: ["anaemic"] };
    expect(pair(anaemicNaive, "momelotinib", "ruxolitinib-myelofibrosis")?.relation).toBe("head-to-head");
    const momelotinib = model.options.find(o => o.id === "mpn-momelotinib")!;
    expect(momelotinib.argumentsAgainst.map(a => a.claim)).toContain("mpn-simplify1-symptoms");
    expect(momelotinib.argumentsFor.map(a => a.claim)).toContain("mpn-simplify1-transfusion");
  });

  it("carries the infection and skin warnings on myelofibrosis ruxolitinib, and the low-risk limit on PV medicines", () => {
    const against = (id: string) => model.options.find(o => o.id === "mpn-" + id)!.argumentsAgainst.map(a => a.claim);
    expect(against("ruxolitinib-myelofibrosis")).toEqual(expect.arrayContaining(["mpn-comfort1-zoster", "mpn-rux-skin-cancer"]));
    for (const id of ["ropeginterferon", "hydroxyurea"]) expect(against(id), id).toContain("mpn-eln-low-risk");
  });
});
