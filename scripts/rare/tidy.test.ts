import { describe, expect, it } from "vitest";
import { noRisk, tidy } from "./tidy";

describe("rare page tidy-up", () => {
  it("clears watch lines that compare treatments or warn of nothing, and keeps real cautions", () => {
    expect(noRisk("More expensive than doxycycline")).toBe(true);
    expect(noRisk("Less effective than clozapine")).toBe(true);
    expect(noRisk("Well tolerated")).toBe(true);
    expect(noRisk("No specific risks are given in the sources")).toBe(true);
    expect(noRisk("Initial sedation")).toBe(false);
    expect(noRisk("Less effective, but a risk of low white cells")).toBe(false);
    expect(noRisk("Not FDA-approved for CDH-induced PPHN.")).toBe(false);
  });
  it("drops an urgent sign that names no sign", () => {
    const p = { treatments: [{ watch: "None specified" }], urgent: [{ sign: "", text: "The birth is planned for after 39 weeks." }, { sign: "Fainting during exercise", text: "A dangerous rhythm." }] };
    expect(tidy(p)).toHaveLength(2);
    expect(p.urgent.map((u) => u.sign)).toEqual(["Fainting during exercise"]);
    expect(p.treatments[0].watch).toBe("");
  });
});
