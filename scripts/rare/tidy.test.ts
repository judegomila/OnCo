import { describe, expect, it } from "vitest";
import { noRisk, tidy } from "./tidy";

describe("rare page tidy-up", () => {
  it("clears watch lines that compare treatments or warn of nothing, and keeps real cautions", () => {
    expect(noRisk("More expensive than doxycycline")).toBe(true);
    expect(noRisk("Less effective than clozapine")).toBe(true);
    expect(noRisk("Well tolerated")).toBe(true);
    expect(noRisk("No specific risks are given in the sources")).toBe(true);
    expect(noRisk("Not yet known; still in trials")).toBe(true);
    expect(noRisk("The study was small, with only 21 children.")).toBe(true);
    expect(noRisk("Not yet known; liver injury was seen in one patient")).toBe(false);
    expect(noRisk("Initial sedation")).toBe(false);
    expect(noRisk("Less effective, but a risk of low white cells")).toBe(false);
    expect(noRisk("Not FDA-approved for CDH-induced PPHN.")).toBe(false);
  });
  it("drops an urgent sign that names no sign", () => {
    const p = { treatments: [{ name: "X", watch: "None specified" }], urgent: [{ sign: "", text: "The birth is planned for after 39 weeks." }, { sign: "Fainting during exercise", text: "A dangerous rhythm." }] };
    expect(tidy(p)).toHaveLength(2);
    expect(p.urgent.map((u) => u.sign)).toEqual(["Fainting during exercise"]);
    expect(p.treatments[0].watch).toBe("");
  });
  it("drops a contrast dye listed as a treatment, and corrects a brand misspelt against its own label", () => {
    const sources = { S1: { label: "FDA label: Omnipaque", kind: "label" }, S2: { label: "FDA label: GAMMAGARD Liquid", kind: "label" }, S3: { label: "FDA label: VYVGART Hytrulo", kind: "label" } };
    const p = { sources, urgent: [], treatments: [
      { name: "Omnipaque", watch: "", evidence: [{ src: "S1", quote: "Intravascular OMNIPAQUE 350 is indicated in adults for angiocardiography and peripheral arteriography." }] },
      { name: "Gammapard Liquid", text: "Gammapard Liquid is a therapy for adults.", watch: "", evidence: [{ src: "S2", quote: "GAMMAGARD LIQUID is indicated as a therapy to improve neuromuscular disability." }] },
      { name: "Efgartigimod", watch: "", evidence: [{ src: "S3", quote: "VYVGART HYTRULO is indicated for the treatment of adult patients with CIDP." }] },
    ] };
    tidy(p);
    expect(p.treatments.map((t) => t.name)).toEqual(["GAMMAGARD Liquid", "Efgartigimod"]);
    expect((p.treatments[0] as { text?: string }).text).toBe("GAMMAGARD Liquid is a therapy for adults.");
  });
  it("drops a treatment with no use given", () => {
    const p = { urgent: [], treatments: [{ name: "Diuretics", use: "", watch: "May harm" }, { name: "Tolvaptan", use: "To slow loss of kidney function", watch: "" }] };
    tidy(p);
    expect(p.treatments.map((t) => t.name)).toEqual(["Tolvaptan"]);
  });
  it("drops a test whose only use is diagnosis, and keeps treatments for newly diagnosed disease", () => {
    const p = { urgent: [], treatments: [
      { name: "Isosulfan blue", use: "Diagnostic aid", watch: "" },
      { name: "Rapid antigen test", use: "Diagnosis of plague", watch: "" },
      { name: "Lung biopsy", use: "To confirm the diagnosis when other tests are unclear", watch: "" },
      { name: "Temozolomide", use: "Chemotherapy after surgery for newly diagnosed tumours", watch: "" },
      { name: "Surgical removal", use: "To remove the lump and confirm the diagnosis", watch: "" },
      { name: "Excisional lymph node biopsy", use: "Diagnosis and symptom relief", watch: "" },
    ] };
    tidy(p);
    expect(p.treatments.map((t) => t.name)).toEqual(["Temozolomide", "Surgical removal", "Excisional lymph node biopsy"]);
  });
  it("takes dashes out of source titles and cuts a long short summary at a sentence", () => {
    const long = "One sentence that is fairly long and says what it is. ".repeat(8).trim();
    const p = { urgent: [], treatments: [], tldr: { text: long }, sources: { S1: { label: "Smith 2015: Chronic Q fever diagnosis— consensus guideline", kind: "review" }, S2: { label: "Cohort 2010–2020", kind: "review" } } };
    tidy(p);
    expect(p.sources.S1.label).toBe("Smith 2015: Chronic Q fever diagnosis: consensus guideline");
    expect(p.sources.S2.label).toBe("Cohort 2010 to 2020");
    expect(p.tldr.text.length).toBeLessThanOrEqual(400);
    expect(p.tldr.text.endsWith(".")).toBe(true);
  });
});
