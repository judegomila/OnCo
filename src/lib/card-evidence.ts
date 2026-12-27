import { tnbcResidual } from "@/data/reasoning/tnbc-residual";
import tnbcResidualResults from "@/data/paper-results-tnbc-residual-2026-12.json";
import tnbcPerioperativeResults from "@/data/paper-results-tnbc-perioperative-2026-12.json";
import { CARD_EVIDENCE_WORDING, type EvidenceWording } from "@/data/decision-tools/card-evidence-wording";
import { graph } from "@/lib/graph";
import { routeFor } from "@/lib/schema";
import type { ClaimInput, Defeater } from "@/lib/reasoning/argument";

/**
 * The evidence behind each card of a decision aid, for the "What the evidence shows" section under the card.
 *
 * The claims data (src/data/reasoning, from Jason Laster's pull request #571) names, for every card, the findings the
 * card rests on, the studies each finding cites and what would weaken it. This file turns that into what a reader can
 * check: a plain sentence for each finding, the sentence quoted from each study with a link to it, and the open
 * questions and known limits in plain words. It only reads; nothing is graded, ranked or weighed, because the engine
 * that grades claims calls the patient-safety gates, which wait for clinician review.
 *
 * The plain sentences live in src/data/decision-tools/card-evidence-wording.ts, each a rewording of the finding or of
 * the quoted source. A finding whose study quote is not in OnCo yet is held back and counted, not shown without its
 * source: some results are named in a file that a later step brings (src/data/reasoning/registry.test.ts, AWAITING).
 */

export type EvidenceLink = { label: string; href: string; internal: boolean };

/** One quoted passage, or a study read from a table, with where it was read. `against` when it points the other way. */
export type EvidenceQuote = { text?: string; source: EvidenceLink; against: boolean };

export type EvidenceSearch = { label: string; href: string; on: string };

/**
 * `restsOnAbove` when the finding has no source of its own and carries the findings listed with it to a new group;
 * `quotedInCard` when every passage it rests on is already quoted, word for word, in the card itself, and
 * `alsoInCard` when some are and the rest are listed here.
 */
export type CardFinding = { id: string; plain: string; quotes: EvidenceQuote[]; searches: EvidenceSearch[]; couldChange: string[]; restsOnAbove: boolean; quotedInCard: boolean; alsoInCard: boolean; basis: FindingBasis };

/**
 * What kind of source a finding rests on, read from its evidence lines: a randomised trial (any line inferred from a
 * randomised comparison or subgroup), a guideline or regulator, or anything else (studies of past patients, single-arm
 * series, searches, findings carried over from others). Used only to choose which findings a card's fold shows first;
 * it is never printed.
 */
export type FindingBasis = "randomised" | "guideline" | "other";

export type CardEvidence = { findings: CardFinding[]; held: number };

type PaperResultRow = { id: string; source?: { text?: string } };
const RESULT_FILES = [tnbcResidualResults, tnbcPerioperativeResults] as unknown as Record<string, PaperResultRow[]>[];

/** Result id to the PubMed id of the paper it was read from and the sentence it was read from. */
const RESULTS: Map<string, { pmid: string; text?: string }> = new Map(
  RESULT_FILES.flatMap((file) => Object.entries(file).flatMap(([pmid, rows]) => rows.map((r) => [r.id, { pmid, text: r.source?.text }] as const))),
);

const AREAS: { consumers: { tool: string; card: string; claims: string[] }[]; claims: ClaimInput[]; defeaters: Defeater[] }[] = [tnbcResidual];

const pmidFromUrl = (url: string): string | undefined => url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];

let paperIndex: Map<string, { name: string; href: string }> | undefined;
/** Papers in the corpus by PubMed id, so a study links to its OnCo page when there is one. */
function paperByPmid(pmid: string): { name: string; href: string } | undefined {
  if (!paperIndex) {
    paperIndex = new Map();
    for (const p of graph().kind("paper")) if (p.pmid && !paperIndex.has(p.pmid)) paperIndex.set(p.pmid, { name: p.name, href: routeFor(p) });
  }
  return paperIndex.get(pmid);
}

/** The study a PubMed id names: its OnCo page if the corpus holds it, else PubMed, labelled from the wording file. */
function studyLink(pmid: string, wording: EvidenceWording): EvidenceLink {
  const label = wording.studies[pmid];
  if (!label) throw new Error(`card-evidence: no label for PubMed ${pmid} in card-evidence-wording.ts`);
  const paper = paperByPmid(pmid);
  return paper ? { label, href: paper.href, internal: true } : { label, href: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`, internal: false };
}

/**
 * Table rows read out of a paper are not sentences; the study is linked and the quote left out. A table arrives with
 * its cells joined by " | " or by line breaks, or flattened into one line where the empty cells show as em dashes.
 */
const isTable = (text: string) => text.includes(" | ") || text.includes("\n") || text.includes("\u2014");

function quotesFor(claim: ClaimInput, wording: EvidenceWording): EvidenceQuote[] {
  const out: EvidenceQuote[] = [];
  const seen = new Set<string>();
  for (const line of claim.evidence ?? []) {
    const against = line.direction === "disputes";
    if (line.result) {
      const r = RESULTS.get(line.result);
      if (!r) continue;
      const text = r.text && !isTable(r.text) ? r.text : undefined;
      const key = `${r.pmid}|${text ?? ""}|${against}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ text, source: studyLink(r.pmid, wording), against });
    } else if (line.quote) {
      const q = line.quote;
      const key = `${q.url}|${q.text}|${against}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const pmid = pmidFromUrl(q.url);
      out.push({ text: q.text, source: pmid ? studyLink(pmid, wording) : { label: wording.sources[q.url] ?? q.label, href: q.url, internal: false }, against });
    }
  }
  // A study read only from a table, when the same study is also quoted in words, adds nothing to the list.
  const quoted = new Set(out.filter((q) => q.text).map((q) => `${q.source.href}|${q.against}`));
  return out.filter((q) => q.text || !quoted.has(`${q.source.href}|${q.against}`));
}

function basisOf(claim: ClaimInput): FindingBasis {
  const kinds = (claim.evidence ?? []).map((l) => l.inference);
  if (kinds.some((k) => k === "randomized-comparison" || k === "randomized-subgroup")) return "randomised";
  if (kinds.some((k) => k === "guideline" || k === "regulatory")) return "guideline";
  return "other";
}

const BASIS_ORDER: Record<FindingBasis, number> = { randomised: 0, guideline: 1, other: 2 };

/** How many findings a card's fold on the tool page shows; the rest are on the tool's evidence page. */
export const FOLD_FINDINGS = 3;

/**
 * The findings a card's fold shows first: those resting on a randomised trial, then guidelines, then the rest, each
 * group in the data's own order; at most `n`, listed back in the data's order so a finding that rests on the ones
 * above still follows them.
 */
export function foldFindings(findings: readonly CardFinding[], n = FOLD_FINDINGS): CardFinding[] {
  const chosen = new Set(findings.map((f, i) => ({ f, i })).sort((a, b) => BASIS_ORDER[a.f.basis] - BASIS_ORDER[b.f.basis] || a.i - b.i).slice(0, n).map((x) => x.f.id));
  return findings.filter((f) => chosen.has(f.id));
}

/** Tools that have an evidence page: those the claims data names cards for. */
export function toolsWithEvidence(): string[] {
  return [...new Set(AREAS.flatMap((a) => a.consumers.map((c) => c.tool)))];
}

export const evidenceRoute = (toolId: string) => `/tools/${toolId}/evidence/`;

const REGISTRY_LABEL: Record<string, string> = { "clinicaltrials.gov": "ClinicalTrials.gov", pubmed: "PubMed", "europe-pmc": "Europe PMC" };

/** The ids of the claims a card rests on, in the order the data lists them. */
export function cardClaimIds(toolId: string, cardId: string): string[] {
  return [...new Set(AREAS.flatMap((a) => a.consumers.filter((c) => c.tool === toolId && c.card === cardId).flatMap((c) => c.claims)))];
}

/** Every card of a tool that the claims data names. */
export function cardsWithEvidence(toolId: string): string[] {
  return [...new Set(AREAS.flatMap((a) => a.consumers.filter((c) => c.tool === toolId).map((c) => c.card)))];
}

/** The defeaters that bear on a claim and are still standing (open or accepted), in data order. */
export function standingDoubts(claimId: string): Defeater[] {
  const area = AREAS.find((a) => a.claims.some((c) => c.id === claimId));
  if (!area) return [];
  const claim = area.claims.find((c) => c.id === claimId)!;
  const results = new Set((claim.evidence ?? []).map((l) => l.result).filter(Boolean));
  return area.defeaters.filter((d) => d.status !== "resolved" && ("claim" in d.target ? d.target.claim === claimId : results.has(d.target.result)));
}

export function findClaim(claimId: string): ClaimInput | undefined {
  for (const a of AREAS) { const c = a.claims.find((x) => x.id === claimId); if (c) return c; }
  return undefined;
}

/** What the evidence shows for one card: undefined when the claims data names no finding for it. */
/**
 * `cardQuotes` are the passages the card already quotes: a finding's passage that one of them contains, or that
 * contains one of them, is not printed a second time under the same card.
 */
export function cardEvidence(toolId: string, cardId: string, cardQuotes: readonly string[] = [], wording: EvidenceWording = CARD_EVIDENCE_WORDING): CardEvidence | undefined {
  const ids = cardClaimIds(toolId, cardId);
  if (!ids.length) return undefined;
  const norm = (t: string) => t.replace(/\s+/g, " ").trim().toLowerCase();
  const shown = cardQuotes.map(norm);
  const inCard = (text: string) => { const t = norm(text); return shown.some((c) => c.includes(t) || t.includes(c)); };
  const claims = ids.map((id) => {
    const claim = findClaim(id);
    if (!claim) throw new Error(`card-evidence: card ${toolId}/${cardId} names claim ${id}, which the claims data does not hold`);
    const all = quotesFor(claim, wording);
    const quotes = all.filter((q) => !q.text || !inCard(q.text));
    const quotedInCard = all.length > 0 && all.every((q) => q.text && inCard(q.text));
    const searches: EvidenceSearch[] = (claim.searches ?? []).map((s) => ({ label: REGISTRY_LABEL[s.registry] ?? s.registry, href: s.url, on: s.on }));
    return { claim, quotes, searches, quotedInCard, alsoInCard: !quotedInCard && quotes.length < all.length };
  });
  // A finding is shown only with a source the reader can open: a quoted study, the searches that looked, or, for a
  // finding that carries others across, at least one of those others shown in the same list.
  const sourced = new Set(claims.filter((c) => c.quotes.length || c.searches.length || c.quotedInCard).map((c) => c.claim.id));
  const findings: CardFinding[] = [];
  let held = 0;
  for (const { claim, quotes, searches, quotedInCard, alsoInCard } of claims) {
    const restsOnShown = !sourced.has(claim.id) && (claim.premises ?? []).some((p) => sourced.has(p));
    if (!sourced.has(claim.id) && !restsOnShown) { held++; continue; }
    const plain = wording.findings[claim.id];
    if (!plain) throw new Error(`card-evidence: no plain sentence for ${claim.id} in card-evidence-wording.ts`);
    const couldChange = standingDoubts(claim.id).map((d) => {
      const line = wording.couldChange[d.id];
      if (!line) throw new Error(`card-evidence: no plain line for ${d.id} in card-evidence-wording.ts`);
      return line;
    });
    findings.push({ id: claim.id, plain, quotes, searches, couldChange, restsOnAbove: restsOnShown, quotedInCard, alsoInCard, basis: basisOf(claim) });
  }
  return { findings, held };
}
