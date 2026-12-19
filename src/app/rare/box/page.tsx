import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { BOX } from "@/data/rare/box";
import { generatedPages } from "@/data/rare/generated";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Rare disease drafts", description: "Unpublished drafts, for comparison.", path: "/rare/box/", noindex: true });

const published = new Set(generatedPages.map((p) => p.slug));

/**
 * Every unpublished draft. Those with a published page come first, beside it, so the two can be read one after the
 * other; the rest, diseases with no page yet, are listed by name only, as there will be thousands.
 */
export default function BoxDrafts() {
  const both = BOX.filter((g) => published.has(g.slug));
  const only = BOX.filter((g) => !published.has(g.slug)).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHeader title="Rare disease drafts" lede="Not published. Each draft was written by an open model on OnCo's own computer and checked by a program and by Claude. Where a published page exists for the same disease, it was written by Claude." />
      <Container className="pb-16">
        <ul className="grid gap-4 sm:grid-cols-2">
          {both.map((g) => (
            <li key={g.slug} className="rounded-xl border border-border p-5">
              <p className="text-lg font-semibold">{g.name}</p>
              <p className="mt-2 text-sm leading-relaxed">{g.tldr.text}</p>
              <p className="mt-3 flex gap-4 text-sm"><Link href={`/rare/box/${g.slug}/`} className="underline">Draft</Link><Link href={`/rare/${g.slug}/`} className="underline">Published</Link></p>
            </li>
          ))}
        </ul>
        {only.length > 0 && (
          <>
            <h2 className="mb-3 mt-10 text-xl font-semibold">Diseases with no published page ({only.length})</h2>
            <ul className="columns-1 gap-6 text-[15px] sm:columns-2 lg:columns-3">
              {only.map((g) => <li key={g.slug} className="break-inside-avoid py-0.5"><Link href={`/rare/box/${g.slug}/`} className="underline">{g.name}</Link></li>)}
            </ul>
          </>
        )}
      </Container>
    </>
  );
}
