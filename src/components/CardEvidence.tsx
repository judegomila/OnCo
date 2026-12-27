import Link from "next/link";
import { foldFindings, type CardEvidence, type EvidenceLink } from "@/lib/card-evidence";
import { longDate } from "@/lib/registry-status";

/**
 * "What the evidence shows" under one card of a decision aid: closed by default, in the card's own style. Each
 * finding is a plain sentence, then the sentence quoted from each study it rests on with a link to the study, then
 * what could change it. Nothing is graded or ranked; the section shows what the studies say and where to read them.
 * The data comes from src/lib/card-evidence.ts. A server component: it adds markup, not client code.
 *
 * With `limit`, a card with more findings shows that many (chosen by `foldFindings`) and links to `allHref`, the tool's
 * evidence page, which shows every finding with `open`.
 */
export function CardEvidenceSection({ cardId, evidence, limit, allHref, open = false }: { cardId: string; evidence: CardEvidence; limit?: number; allHref?: string; open?: boolean }) {
  const n = evidence.findings.length;
  if (!n) return null;
  const shown = limit && n > limit ? foldFindings(evidence.findings, limit) : evidence.findings;
  return (
    <details id={`card-${cardId}-evidence`} className="mt-3 group scroll-mt-24" data-fold="card-evidence" open={open || undefined}>
      <summary className="cursor-pointer text-sm text-muted hover:text-foreground select-none">What the evidence shows <span className="tabular-nums">({n} finding{n === 1 ? "" : "s"})</span></summary>
      <ol className="mt-3 space-y-4">
        {shown.map((f) => (
          <li key={f.id} className="text-sm leading-relaxed">
            <p className="text-[15px] text-foreground/90">{f.plain}</p>
            {f.restsOnAbove && <p className="text-xs text-muted mt-1">It rests on the findings above.</p>}
            {f.quotedInCard && <p className="text-xs text-muted mt-1">The card above quotes its source word for word.</p>}
            {f.alsoInCard && <p className="text-xs text-muted mt-1">The card above quotes a further passage it rests on.</p>}
            {f.quotes.length > 0 && (
              <div className="mt-2 space-y-2">
                {f.quotes.map((q, i) => q.text ? (
                  <blockquote key={i} className="border-s-2 border-accent/50 ps-3">
                    <p>&ldquo;{q.text}&rdquo;</p>
                    <footer className="text-xs text-muted mt-1">{q.against && <span className="chip bg-foreground/5 me-1.5">Points the other way</span>}<StudyLink link={q.source} /></footer>
                  </blockquote>
                ) : (
                  <p key={i} className="text-xs text-muted ps-3">{q.against && <span className="chip bg-foreground/5 me-1.5">Points the other way</span>}<StudyLink link={q.source} />: read from a table in the paper.</p>
                ))}
              </div>
            )}
            {f.searches.length > 0 && (
              <p className="text-xs text-muted mt-2">Searched {f.searches.map((s, i) => <span key={s.href}>{i > 0 ? (i === f.searches.length - 1 ? " and " : ", ") : ""}<a href={s.href} className="underline" rel="noopener noreferrer">{s.label}</a></span>)} on {longDate(f.searches[0].on)}.</p>
            )}
            {f.couldChange.length > 0 && (
              <div className="mt-2">
                <div className="text-xs font-medium text-foreground/85">What could change this</div>
                <ul className="mt-0.5 list-disc ps-5 space-y-0.5 text-foreground/85">{f.couldChange.map((c, i) => <li key={i}>{c}</li>)}</ul>
              </div>
            )}
          </li>
        ))}
      </ol>
      {shown.length < n && allHref && <p className="mt-3 text-sm"><Link href={allHref} className="underline">See all {n} findings</Link></p>}
      {evidence.held > 0 && <p className="mt-3 text-xs text-muted">{evidence.held} further finding{evidence.held === 1 ? " is" : "s are"} not shown yet, because {evidence.held === 1 ? "the study it rests on is" : "the studies they rest on are"} not quoted on OnCo yet.</p>}
      <p className="mt-3 text-xs text-muted">These findings show what the studies report. They do not weigh one option against another, and they cannot say what applies to one person.</p>
    </details>
  );
}

function StudyLink({ link }: { link: EvidenceLink }) {
  return link.internal
    ? <Link href={link.href} className="underline">{link.label}</Link>
    : <a href={link.href} className="underline" rel="noopener noreferrer">{link.label}</a>;
}
