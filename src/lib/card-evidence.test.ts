import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CardEvidenceSection } from "@/components/CardEvidence";
import { CARD_EVIDENCE_WORDING } from "@/data/decision-tools/card-evidence-wording";
import { tnbcResidual } from "@/data/reasoning/tnbc-residual";
import ToolEvidencePage, { generateStaticParams as evidenceParams } from "@/app/tools/[id]/evidence/page";
import { cardClaimIds, cardEvidence, cardsWithEvidence, evidenceRoute, findClaim, FOLD_FINDINGS, foldFindings, standingDoubts, toolsWithEvidence } from "./card-evidence";
import { DECISION_TOOLS, toolById } from "./decision-tools";

/**
 * "What the evidence shows" under the cards of a decision aid. The findings come from the claims data; these tests
 * hold the section to what it may say: every finding resolves to a real claim and a real card, every one has plain
 * words written for it, and the words OnCo writes on the page carry none of the claims engine's vocabulary, no advice
 * and no grade.
 */
const TOOL = "tnbc-after-chemotherapy";
const tool = toolById(TOOL)!;

/** OnCo's own text in the rendered section: the markup with tags, quoted passages and link labels removed. */
function ownWords(html: string): string {
  return html
    .replace(/<blockquote[\s\S]*?<\/blockquote>/g, " ")
    .replace(/<a [^>]*>[\s\S]*?<\/a>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/g, " ");
}

/** The engine's words, which mean nothing to a reader; and advice or grading, which the aid does not give. */
const JARGON = /\b(claims?|defeaters?|bindings?|cohorts?|arguments?|lineage|proofs?|SHA|Merkle|standing|tiers?|grade[ds]?|strength|you should|your treatment)\b/i;
const HOUSE_STYLE = /[—–]|\bas of\b|\bspikes?\b/i;

describe("the evidence behind each card", () => {
  it("names only cards the tool has and claims the data holds", () => {
    const cardIds = new Set(tool.cards.map((c) => c.id));
    const cards = cardsWithEvidence(TOOL);
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      expect(cardIds.has(card), `${card} is not a card of ${TOOL}`).toBe(true);
      for (const id of cardClaimIds(TOOL, card)) expect(findClaim(id), `${card} names ${id}`).toBeDefined();
    }
    // Every consumer in the data points at a tool that exists.
    for (const c of tnbcResidual.consumers) expect(DECISION_TOOLS.some((t) => t.id === c.tool), c.tool).toBe(true);
  });

  it("every finding shown resolves to a claim, and the count shown plus held is every claim on the card", () => {
    for (const card of cardsWithEvidence(TOOL)) {
      const ids = cardClaimIds(TOOL, card);
      const e = cardEvidence(TOOL, card)!;
      for (const f of e.findings) expect(ids).toContain(f.id);
      expect(e.findings.length + e.held).toBe(ids.length);
    }
  });

  it("each finding is shown with a source the reader can open", () => {
    for (const card of cardsWithEvidence(TOOL)) {
      for (const f of cardEvidence(TOOL, card)!.findings) {
        expect(f.quotes.length + f.searches.length > 0 || f.restsOnAbove || f.quotedInCard, `${card}/${f.id}`).toBe(true);
        for (const q of f.quotes) expect(q.source.href, `${f.id}: ${q.source.label}`).toMatch(/^(https:\/\/|\/)/);
      }
    }
  });

  it("every claim on a card and every standing doubt about it has plain words, and no word is written for nothing", () => {
    const claims = new Set(cardsWithEvidence(TOOL).flatMap((c) => cardClaimIds(TOOL, c)));
    const doubts = new Set([...claims].flatMap((id) => standingDoubts(id).map((d) => d.id)));
    expect(Object.keys(CARD_EVIDENCE_WORDING.findings).sort()).toEqual([...claims].sort());
    expect(Object.keys(CARD_EVIDENCE_WORDING.couldChange).sort()).toEqual([...doubts].sort());
  });

  it("the words OnCo writes carry no engine vocabulary, no advice, no grade and no house-style breach", () => {
    const failures: string[] = [];
    const check = (where: string, text: string) => {
      const j = JARGON.exec(text);
      if (j) failures.push(`${where}: "${j[0]}" in "${text.slice(Math.max(0, j.index - 40), j.index + 40)}"`);
      const h = HOUSE_STYLE.exec(text);
      if (h) failures.push(`${where}: house style "${h[0]}"`);
    };
    for (const [id, text] of Object.entries(CARD_EVIDENCE_WORDING.findings)) check(`finding ${id}`, text);
    for (const [id, text] of Object.entries(CARD_EVIDENCE_WORDING.couldChange)) check(`could change ${id}`, text);
    for (const [id, text] of Object.entries(CARD_EVIDENCE_WORDING.studies)) check(`study ${id}`, text);
    for (const card of cardsWithEvidence(TOOL)) {
      const e = cardEvidence(TOOL, card)!;
      check(`rendered ${card}`, ownWords(renderToStaticMarkup(createElement(CardEvidenceSection, { cardId: card, evidence: e }))));
    }
    expect(failures).toEqual([]);
  });

  it("the section is closed by default and quotes each source word for word", () => {
    const e = cardEvidence(TOOL, "capecitabine")!;
    const html = renderToStaticMarkup(createElement(CardEvidenceSection, { cardId: "capecitabine", evidence: e }));
    expect(html).toMatch(/^<details id="card-capecitabine-evidence"/);
    expect(html).not.toMatch(/<details[^>]* open/);
    const createX = e.findings.find((f) => f.id === "capecitabine-hand-foot-syndrome-create-x")!;
    expect(createX.quotes[0].text).toBe("The hand-foot syndrome, the most common adverse reaction to capecitabine, occurred in 73.4% of the patients in the capecitabine group.");
    expect(createX.quotes[0].source).toMatchObject({ internal: true, href: "/key-papers/paper-create-x-adjuvant-capecitabine-nejm-2017/" });
  });

  it("a passage the card already quotes is not printed again under it", () => {
    for (const card of tool.cards) {
      const e = cardEvidence(TOOL, card.id, card.quotes.map((q) => q.text));
      if (!e) continue;
      const inCard = new Set(card.quotes.map((q) => q.text));
      for (const f of e.findings) for (const q of f.quotes) expect(q.text && inCard.has(q.text), `${card.id}/${f.id}`).toBeFalsy();
    }
    const followUp = toolById(TOOL)!.cards.find((c) => c.id === "follow-up")!;
    const f = cardEvidence(TOOL, "follow-up", followUp.quotes.map((q) => q.text))!.findings[0];
    // NG101 1.15.2 (no mammogram after mastectomy) is the one passage the card does not already quote.
    expect(f.quotes.map((q) => q.text)).toEqual(["Do not perform mammography of the ipsilateral soft tissues after mastectomy."]);
    expect(f.alsoInCard).toBe(true);
  });

  it("a card's fold shows at most three findings, randomised trials first, and links to the rest", () => {
    for (const card of tool.cards) {
      const e = cardEvidence(TOOL, card.id, card.quotes.map((q) => q.text));
      if (!e) continue;
      const fold = foldFindings(e.findings);
      expect(fold.length).toBe(Math.min(FOLD_FINDINGS, e.findings.length));
      // Nothing left out rests on a randomised trial while something shown rests on less.
      const order = { randomised: 0, guideline: 1, other: 2 } as const;
      const worstShown = Math.max(...fold.map((f) => order[f.basis]));
      for (const f of e.findings.filter((x) => !fold.includes(x))) expect(order[f.basis], `${card.id}/${f.id}`).toBeGreaterThanOrEqual(worstShown);
      const html = renderToStaticMarkup(createElement(CardEvidenceSection, { cardId: card.id, evidence: e, limit: FOLD_FINDINGS, allHref: `${evidenceRoute(TOOL)}#card-${card.id}` }));
      const link = `See all ${e.findings.length} findings`;
      if (e.findings.length > FOLD_FINDINGS) expect(html).toContain(link); else expect(html).not.toContain("See all");
    }
  });

  it("the evidence page exists only for tools with evidence and lists every finding, open, with a way back", async () => {
    expect(evidenceParams()).toEqual(toolsWithEvidence().map((id) => ({ id })));
    expect(evidenceParams().map((p) => p.id)).toContain(TOOL);
    const html = renderToStaticMarkup(await ToolEvidencePage({ params: Promise.resolve({ id: TOOL }) }));
    for (const card of cardsWithEvidence(TOOL)) for (const f of cardEvidence(TOOL, card)!.findings) expect(html).toContain(f.plain.replace(/'/g, "&#x27;"));
    expect(html).toMatch(/href="\/tools\/tnbc-after-chemotherapy\/?">← Back/);
    expect(html).toMatch(/<details[^>]* open=""/);
    const j = JARGON.exec(ownWords(html.slice(html.indexOf("<main") >= 0 ? html.indexOf("<main") : 0)));
    expect(j?.[0]).toBeUndefined();
  }, 120000);
});
