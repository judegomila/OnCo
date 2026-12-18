import Link from "next/link";
import type { Metadata } from "next";
import { BOX } from "@/data/rare/box";
import { page } from "@/data/rare/generated";
import { pageMeta } from "@/lib/seo";
import { RareView } from "../../rare-view";

/** An unpublished draft of a rare-disease page, at an address nothing links to and search engines are told to skip. */
type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return BOX.map((g) => ({ id: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const g = BOX.find((x) => x.slug === id);
  return g ? pageMeta({ title: `${g.name} (draft)`, description: g.tldr.text, path: `/rare/box/${id}/`, noindex: true }) : {};
}

export default async function BoxDraftPage({ params }: Props) {
  const { id } = await params;
  const g = BOX.find((x) => x.slug === id)!;
  const banner = (
    <>
      <p className="font-semibold">Draft, not published</p>
      <p className="mt-1">Drafted by an open model ({g.model.split(" (")[0]}) on OnCo&apos;s own computer, then checked claim by claim against its sources by a program and by Claude, as every published page is. <Link href={`/rare/${id}/`} className="underline">Compare with the published page</Link> · <Link href="/rare/box/" className="underline">All drafts</Link></p>
    </>
  );
  return <RareView id={id} preview={{ page: page(g), tldr: g.tldr.text, banner }} />;
}
