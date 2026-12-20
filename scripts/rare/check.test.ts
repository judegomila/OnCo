import { describe, expect, it } from "vitest";
import { copied, spelled, shorthand, check, unnamed } from "./check";
import type { Pack } from "./gather";

const pack = { orpha: "1", slug: "x", name: "X", synonyms: [], gathered: "2026-12-09", sources: [{ id: "S1", kind: "study", label: "", url: "", text: "Of 122 patients, four developed Wilms tumour (3.3%).  All were diagnosed by 2 years of age." }] } as Pack;
const c = (text: string, quote: string, src = "S1") => check({ text, evidence: [{ src, quote }] }, pack);

describe("the claim check", () => {
  it("keeps a claim whose quotation is in the source", () => {
    expect(c("4 of 122 people had a Wilms tumour.", "Of 122 patients, four developed Wilms tumour (3.3%).")).toEqual({ ok: true });
    expect(c("Found by the age of 2.", "all were diagnosed by 2 years of age")).toEqual({ ok: true });
  });
  it("lets one claim rest on two passages, and drops it if either is invented", () => {
    const a = { src: "S1", quote: "Of 122 patients, four developed" }, b = { src: "S1", quote: "diagnosed by 2 years of age" };
    expect(check({ text: "4 of 122, by the age of 2.", evidence: [a, b] }, pack)).toEqual({ ok: true });
    expect(check({ text: "4 of 122.", evidence: [a, { src: "S1", quote: "and every one was cured" }] }, pack).ok).toBe(false);
  });
  it("reads the Lancet's raised-dot decimal as the same figure, and still drops a different one", () => {
    const lancet = { ...pack, sources: [{ ...pack.sources[0], text: "The adjusted mean difference was 1·57 cm/year in favour of vosoritide." }] } as Pack;
    const at = (text: string, quote: string) => check({ text, evidence: [{ src: "S1", quote }] }, lancet).ok;
    expect(at("It added 1.57 cm a year.", "difference was 1·57 cm/year in favour of vosoritide")).toBe(true);
    expect(at("It added 1.75 cm a year.", "difference was 1·57 cm/year in favour of vosoritide")).toBe(false);
    expect(at("It added 57 cm a year.", "difference was 1·57 cm/year in favour of vosoritide")).toBe(false);
  });
  it("ignores a space beside a hyphen, as labels print it, but not a changed word", () => {
    const label = { ...pack, sources: [{ ...pack.sources[0], text: "Emphysema due to severe deficiency of Alpha 1 -PI (alpha 1 -antitrypsin deficiency)." }] } as Pack;
    const at = (quote: string) => check({ text: "It is inherited.", evidence: [{ src: "S1", quote }] }, label).ok;
    expect(at("severe deficiency of Alpha 1-PI (alpha 1-antitrypsin deficiency)")).toBe(true);
    expect(at("severe deficiency of Alpha 1-PI (alpha 1-antichymotrypsin deficiency)")).toBe(false);
  });
  it("ignores the empty brackets a removed reference leaves, but not brackets that say something", () => {
    const cited = { ...pack, sources: [{ ...pack.sources[0], text: "Since the trial of Jeppesen et al [] in 2003, fluid loss of 6-8 L[,] was reduced[-]. Antibody (-) patients [not all] were left out." }] } as Pack;
    const at = (quote: string) => check({ text: "It helped.", evidence: [{ src: "S1", quote }] }, cited).ok;
    expect(at("Since the trial of Jeppesen et al in 2003, fluid loss of 6-8 L was reduced.")).toBe(true);
    expect(at("Antibody patients [not all] were left out")).toBe(false);
    expect(at("Antibody (-) patients were left out")).toBe(false);
  });
  it("takes a whole line of Orphanet's record, however short, but not part of one or the same words elsewhere", () => {
    const at = (kind: string, quote: string) => check({ text: "It is inherited.", evidence: [{ src: "S1", quote }] }, { ...pack, sources: [{ ...pack.sources[0], kind, text: "Age of onset: Infancy.\nInheritance: Autosomal recessive.\n" }] } as Pack).ok;
    expect(at("orphanet", "Inheritance: Autosomal recessive.")).toBe(true);
    expect(at("orphanet", "Inheritance: Autosomal dominant.")).toBe(false);
    expect(at("orphanet", "Autosomal recessive")).toBe(false);
    expect(at("study", "Inheritance: Autosomal recessive.")).toBe(false);
  });
  it("reads 0-2 years as the first 2 years, and still drops other figures", () => {
    expect(c("Ages 0-2 years.", "All were diagnosed by 2 years of age").ok).toBe(true);
    expect(c("Ages 0-3 years.", "All were diagnosed by 2 years of age").ok).toBe(false);
    expect(c("10-2 of them.", "All were diagnosed by 2 years of age").ok).toBe(false);
  });
  it("reads 10 000 as 10,000, and not as 1,000", () => {
    const at = (text: string) => check({ text, evidence: [{ src: "S1", quote: "Point prevalence, Europe: 6-9 / 10 000." }] }, { ...pack, sources: [{ ...pack.sources[0], text: "Point prevalence, Europe: 6-9 / 10 000." }] } as Pack).ok;
    expect(at("6 to 9 in 10,000 people.")).toBe(true);
    expect(at("6 to 9 in 10 000 people.")).toBe(true);
    expect(at("6 to 9 in 1,000 people.")).toBe(false);
    expect(at("6 to 9 in 100,000 people.")).toBe(false);
  });
  it("does not ask for a quotation of the number in the disease's own name", () => {
    const down = { ...pack, name: "Down syndrome", synonyms: ["Trisomy 21"] } as Pack;
    expect(unnamed("Trisomy 21 affects 21 people.", down)).toBe("it affects 21 people.");
    expect(unnamed("4 of 122 people.", pack)).toBe("4 of 122 people.");
  });
  it("finds a text that copies twelve words of its source, and lets a shorter phrase pass", () => {
    const quote = "Primary repair in the first year of life is the most prevalent strategy in most centres, and lifelong care is required.";
    const at = (text: string) => copied({ text, evidence: [{ src: "S1", quote }] });
    expect(at("Primary repair in the first year of life is the most prevalent strategy.")).toBe(true);
    expect(at("Doctors say primary repair, in the first year of life, is the most prevalent strategy.")).toBe(true);
    expect(at("Most babies have the repair in the first year of life, and need check-ups for life.")).toBe(false);
  });
  it("finds abbreviations nobody has explained", () => {
    expect(shorthand("Mycophenolate is recommended for SSc-ILD.")).toEqual(["SSc", "ILD"]);
    expect(shorthand("Scarring of the lungs (ILD) is treated early in ILD. An MRI helps.")).toEqual([]);
    expect(shorthand("Tocilizumab is approved by the FDA for type II disease.")).toEqual([]);
  });
  it("reads figures that are spelled out, and does not take a hundred apart", () => {
    expect(spelled("Forty-four patients were randomised; twenty two had surgery, ninety did not, four died")).toEqual(["44", "22", "90", "4"]);
    expect(spelled("One hundred and five children, two thousand adults and nineteen others")).toEqual(["19"]);
  });
  it("drops an invented quotation, a changed figure, a missing source and a scrap", () => {
    expect(c("All recovered.", "All patients recovered fully after surgery.").ok).toBe(false);
    expect(c("5 of 122 people.", "Of 122 patients, four developed Wilms tumour").ok).toBe(false);
    expect(c("4 people.", "four developed Wilms tumour", "S9").ok).toBe(false);
    expect(c("Wilms.", "Wilms tumour").ok).toBe(false);
  });
});
