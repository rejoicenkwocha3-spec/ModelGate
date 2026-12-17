import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LEGAL } from "@/content/legal";
import { Prose } from "@/components/site/Prose";
type P = { params: Promise<{ legal: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((legal) => ({ legal }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const l = LEGAL[(await params).legal]; return l ? { title: l.title } : {}; }
export default async function Legal({ params }: P) {
  const l = LEGAL[(await params).legal]; if (!l) notFound();
  return <div className="container-x max-w-3xl py-20"><h1 className="display-2 !text-4xl sm:!text-5xl">{l.title}</h1><Prose md={l.md.replace(/\*([^*]+)\*/, "$1")} /></div>;
}
