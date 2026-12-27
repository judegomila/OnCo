import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { graph } from "@/lib/graph";
import { routeFor } from "@/lib/schema";
import { TONE_CLASS, TONE_ICON, TONE_LABEL, toolById, toolRoute } from "@/lib/decision-tools";
import { cardEvidence, evidenceRoute, toolsWithEvidence } from "@/lib/card-evidence";
import { Container, GroupKicker, PageHeader } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CancerIcon } from "@/components/CancerIcon";
import { CardEvidenceSection } from "@/components/CardEvidence";
import { ToolGlyph } from "@/components/ToolGlyph";

/**
 * Every finding behind a decision aid's cards (/tools/<id>/evidence/). The tool page shows at most three under each
 * card and links here for the rest. Built only for the tools the claims data names cards for (src/lib/card-evidence.ts).
 */
export function generateStaticParams() {
  return toolsWithEvidence().filter((id) => toolById(id)).map((id) => ({ id }));
}

const title = (short: string) => `The evidence behind each card: ${short}`;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = toolById(id);
  return t ? pageMeta({ title: title(t.title), description: `Every finding behind the cards of the decision aid "${t.title}", with the passage quoted from each study and what could change it.`, path: evidenceRoute(t.id) }) : {};
}

export default async function ToolEvidencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = toolById(id);
  if (!tool || !toolsWithEvidence().includes(id)) notFound();
  const c = graph().must(tool.cancerId);
  const cards = tool.cards.map((card) => ({ card, evidence: cardEvidence(tool.id, card.id) })).filter((x) => x.evidence && x.evidence.findings.length > 0);
  const total = cards.reduce((n, x) => n + x.evidence!.findings.length, 0);
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Decision aids", href: "/tools/" }, { label: tool.short, href: toolRoute(tool.id) }, { label: "Evidence", href: evidenceRoute(tool.id) }]} />
      <PageHeader
        kicker={<GroupKicker id="live"><span className="kicker">·</span><Link href={routeFor(c)} className="kicker hover:underline">{c.name}</Link></GroupKicker>}
        title={title(tool.short)}
        lede={`Every finding behind the cards of "${tool.title}": ${total} in all, across ${cards.length} cards. Each has a plain sentence, the passage quoted word for word from each study it rests on, and what could change it. The findings show what the studies report; they do not weigh one option against another.`}
        logo={<span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent"><CancerIcon cancerId={c.id} className="h-8 w-8" /></span>}
        right={<div className="flex flex-col items-end gap-2 text-xs text-muted"><Link href={toolRoute(tool.id)} className="underline">← Back to the decision aid</Link><Link href="/tools/" className="underline">All decision aids →</Link></div>} />
      <Container className="pb-16">
        <ol className="space-y-3">
          {cards.map(({ card, evidence }) => (
            <li key={card.id} id={`card-${card.id}`} className={`card p-4 border ${TONE_CLASS[card.tone].card} scroll-mt-24`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`chip border inline-flex items-center gap-1 ${TONE_CLASS[card.tone].pill}`}><ToolGlyph name={TONE_ICON[card.tone]} className="h-3 w-3" />{TONE_LABEL[card.tone]}</span>
              </div>
              <h2 className="font-semibold mt-2 leading-snug">{card.title}</h2>
              <CardEvidenceSection cardId={card.id} evidence={evidence!} open />
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted"><Link href={toolRoute(tool.id)} className="underline">← Back to the decision aid</Link>. This is an educational page, not medical advice; it cannot see your scans or your history.</p>
      </Container>
    </>
  );
}
