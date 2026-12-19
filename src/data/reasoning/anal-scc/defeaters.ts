import type { Defeater } from "@/lib/reasoning/argument";
import { id } from "./cohorts";

function limit(key: string, suffix: string, statement: string, status: Defeater["status"] = "open",
  basis: Defeater["basis"] = { result: id(key) }): Defeater {
  return { id: id(key + "-" + suffix), target: { claim: id(key) }, kind: "undercutting", status, statement, basis };
}

function abstract(pmid: string, label: string, text: string) {
  return { quote: { label, url: "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/", text, checkedOn: "2026-12-12" } };
}

export const defeaters: Defeater[] = [
  limit("act-local", "os", "Preventing local failure did not establish longer overall survival in the original trial.", "residual",
    abstract("8874455", "ACT I overall survival", "There was no overall survival advantage (0.86, 0.67-1.11, p = 0.25).")),
  limit("act-relapse", "follow-up", "This estimate comes from longer follow-up of ACT I. The same trial also supplied the earlier local control result.", "residual"),
  limit("rtog-colostomy", "follow-up", "The initial difference in colostomies was less clear in the longer follow-up.", "residual",
    abstract("23150707", "RTOG 98-11 follow-up of colostomy failure", "There was a trend toward statistical significance for CFS (P = .05), LRF (P = .087), and CF (P = .074).")),
  ...["rtog-dfs", "rtog-os"].map(key => limit(key, "induction",
    "The cisplatin group began chemotherapy before radiation. The trial cannot separate the change in drug from the change in timing.", "residual",
    abstract("23150707", "RTOG 98-11 treatment schedules", "CCR with FU/MMC has a statistically significant, clinically meaningful impact on DFS and OS versus induction plus concurrent FU/CDDP, and it has borderline significance for CFS, CF, and LRF."))),
  limit("act-ii-cr", "os", "Similar complete response rates cannot establish equal long-term survival with the two drugs.", "residual"),
  limit("act-ii-maintenance", "os", "The maintenance comparison measured progression or death. It cannot establish an overall survival gain.", "residual"),
  limit("interaact-orr", "os", "Response alone cannot establish longer life. InterAACT assessed survival separately.", "residual"),
  limit("interaact-os", "secondary", "This small phase II trial focused on tumour response. The survival finding was secondary and needs cautious interpretation."),
  limit("podium-pfs", "os", "The trial measured time to progression or death. This result does not establish that adding retifanlimab prolongs life."),
  limit("nci-orr", "no-control", "Everyone received nivolumab. Without a control group, the response rate cannot establish longer survival or superiority over pembrolizumab."),
  limit("keynote-orr", "no-control", "Everyone in this cohort received pembrolizumab. The response rate cannot establish longer survival or a difference from nivolumab."),
  limit("keynote-sae", "no-control", "The cohort had no control group for estimating excess harm from pembrolizumab."),
  limit("anchor-incidence", "scope", "ANCHOR studied people living with HIV aged 35 or older with biopsy-confirmed anal HSIL. It tested a treatment strategy and cannot rank individual procedures.", "residual"),
];
