import { describe, expect, it } from "vitest";
import { isFor, medicineKey, offMarket } from "./gather";

describe("which FDA labels belong to a disease", () => {
  it("does not take a label for a different disease with the same abbreviation", () => {
    const names = ["Catastrophic antiphospholipid syndrome", "CAPS", "Catastrophic APS"];
    expect(isFor("ARCALYST is indicated for: Treatment of Cryopyrin-Associated Periodic Syndromes (CAPS), including Familial Cold Autoinflammatory Syndrome.", "CAPS", names)).toBe(false);
    expect(isFor("MB CAPS is indicated for the treatment of symptoms of irritative voiding.", "CAPS", names)).toBe(false);
    expect(isFor("Indicated for Cryopyrin-Associated Periodic Syndromes (CAPS).", "CAPS", ["Cryopyrin-associated periodic syndrome", "CAPS"])).toBe(true);
    expect(isFor("a face cream made with water from the Alps", "ALPS", ["Autoimmune lymphoproliferative syndrome", "ALPS"])).toBe(false);
  });
  it("does not take a label that names the disease only to warn of it or rule it out", () => {
    expect(isFor("Because TICLID is associated with a risk of life-threatening blood dyscrasias including thrombotic thrombocytopenic purpura (TTP), it should be reserved for others.", "thrombotic thrombocytopenic purpura", [])).toBe(false);
    expect(isFor("SEVENFACT is indicated for hemophilia A or B with inhibitors. SEVENFACT is not indicated for treatment of congenital factor VII deficiency.", "congenital factor VII deficiency", [])).toBe(false);
    expect(isFor("Dermatologic Diseases Pemphigus; bullous dermatitis herpetiformis; severe psoriasis.", "Dermatitis herpetiformis", [])).toBe(true);
  });
  it("keeps a label that lowers a risk in the disease, or lists it among others", () => {
    expect(isFor("TEPADINA is indicated to reduce the risk of graft rejection when used in conjunction with high-dose busulfan for pediatric patients with class 3 beta-thalassemia.", "Beta-thalassemia", [])).toBe(true);
    expect(isFor("REBLOZYL is indicated for anemia due to beta thalassemia in adults. REBLOZYL is not indicated for use in patients with non-transfusion dependent beta-thalassemia.", "Beta-thalassemia", [])).toBe(true);
    expect(isFor("indicated for: Treatment of Cryopyrin-Associated Periodic Syndromes (CAPS), including Muckle-Wells Syndrome (MWS) in adults.", "Muckle-Wells syndrome", [])).toBe(true);
    expect(isFor("prophylaxis in patients at high risk of developing infections due to graft-versus-host disease (GVHD).", "GVHD", ["Graft versus host disease", "GVHD"])).toBe(true);
  });
  it("leaves out a medicine nobody sells any more, not a brand whose medicine is still sold", () => {
    const p = (marketing_status: string, ...names: string[]) => ({ marketing_status, active_ingredients: names.map((name) => ({ name })) });
    expect(offMarket([p("Discontinued", "SODIUM PHENYLBUTYRATE", "TAURURSODIOL")], [p("Prescription", "SODIUM PHENYLBUTYRATE")])).toBe(true);
    expect(offMarket([p("Discontinued", "RILUZOLE")], [p("Prescription", "RILUZOLE")])).toBe(false);
    expect(offMarket([], [])).toBe(false);
  });
  it("tells two medicines of the same salt apart, and one medicine of two salts together", () => {
    const k = (p: string) => medicineKey(undefined, p.split(" "));
    expect(k("Hydroxychloroquine Sulfate Hydroxychloroquine")).not.toBe(k("Quinidine Sulfate Quinidine"));
    expect(medicineKey("DOXYCYCLINE HYCLATE", [])).toBe(medicineKey("doxycycline", []));
    expect(k("Gomekli mirdametinib MIRDAMETINIB")).toBe("mirdametinib");
  });
});
