import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PAGES, getPage } from "@/content/pages";
import { PageTemplate } from "@/components/site/PageTemplate";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => PAGES.filter((p) => p.group === "features").map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPage("features", (await params).slug);
  return p ? { title: p.title, description: p.sub } : {};
}
export default async function Page({ params }: P) {
  const p = getPage("features", (await params).slug);
  if (!p) notFound();
  return <PageTemplate page={p} />;
}
