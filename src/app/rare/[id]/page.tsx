import type { Metadata } from "next";
import { rareDiseases } from "@/lib/rare-diseases";
import { pageMeta } from "@/lib/seo";
import { RareView } from "../rare-view";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return rareDiseases().map((d) => ({ id: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const d = rareDiseases().find((x) => x.slug === id);
  return d ? pageMeta({ title: d.hub.name, description: d.hub.tldr, path: `/rare/${id}/`, noindex: true }) : {};
}

export default async function RareDiseasePage({ params }: Props) {
  const { id } = await params;
  return <RareView id={id} />;
}
