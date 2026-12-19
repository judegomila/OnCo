import type { ModelInputInput } from "@/lib/reasoning/argument";
import { id } from "./cohorts";

function input(key: string, label: string, ...values: number[]): ModelInputInput {
  return { id: id("input-" + key), use: "anal-scc-decision", label, values, basis: "claim", claim: id(key) };
}

export const inputs = [
  input("act-local", "Local failure with combined treatment and radiotherapy alone (%)", 36, 59),
  input("rtog-os", "Five-year overall survival with mitomycin and with the cisplatin induction strategy (%)", 78.3, 70.7),
  input("act-ii-cr", "Complete response at 26 weeks with mitomycin and cisplatin (%)", 90.5, 89.6),
  input("act-ii-blood", "Severe blood side effects with mitomycin and cisplatin (%)", 26, 16),
  input("interaact-sae", "Serious adverse events with carboplatin and paclitaxel or cisplatin and fluorouracil (%)", 36, 62),
  input("podium-pfs", "Median months without progression with retifanlimab or placebo added to chemotherapy", 9.3, 7.4),
  input("podium-sae", "Serious adverse events with retifanlimab or placebo added to chemotherapy (%)", 47.4, 38.8),
  input("nci-orr", "Response on nivolumab in the single-arm trial (%)", 24),
  input("keynote-orr", "Response on pembrolizumab in the single-arm cohort (%)", 11),
  input("anchor-incidence", "Anal cancer cases per 100,000 person-years with HSIL treatment and active monitoring", 173, 402),
];
