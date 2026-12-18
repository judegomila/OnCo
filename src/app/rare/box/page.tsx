import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { BOX } from "@/data/rare/box";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Rare disease drafts", description: "Unpublished drafts, for comparison.", path: "/rare/box/", noindex: true });

/** Every unpublished draft beside the page that is live, so the two can be read one after the other. */
export default function BoxDrafts() {
  return (
    <>
      <PageHeader title="Rare disease drafts" lede="Not published. Each draft was written by an open model on OnCo's own computer and checked by a program and by Claude. The published page for the same disease was written by Claude." />
      <Container className="pb-16">
        <ul className="grid gap-4 sm:grid-cols-2">
          {BOX.map((g) => (
            <li key={g.slug} className="rounded-xl border border-border p-5">
              <p className="text-lg font-semibold">{g.name}</p>
              <p className="mt-2 text-sm leading-relaxed">{g.tldr.text}</p>
              <p className="mt-3 flex gap-4 text-sm"><Link href={`/rare/box/${g.slug}/`} className="underline">Draft</Link><Link href={`/rare/${g.slug}/`} className="underline">Published</Link></p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
