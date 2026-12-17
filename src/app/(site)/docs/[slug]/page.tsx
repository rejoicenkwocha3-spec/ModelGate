import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { DOCS, getDoc } from "@/content/docs";
import { Prose } from "@/components/site/Prose";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => DOCS.map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const d = getDoc((await params).slug); return d ? { title: d.title, description: d.desc } : {}; }
export default async function Doc({ params }: P) {
  const slug = (await params).slug; const d = getDoc(slug); if (!d) notFound();
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";
  return (
    <div className="container-x grid gap-10 py-14 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-32 lg:self-start"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#6b6b78]">Docs</p>
        <nav className="flex flex-wrap gap-1 lg:flex-col">{DOCS.map((x) => <Link key={x.slug} href={`/docs/${x.slug}`} className={`rounded-lg px-3 py-2 text-[15px] ${x.slug === slug ? "bg-white/10 text-white" : "text-[#a3a3a3] hover:text-white"}`}>{x.title}</Link>)}</nav></aside>
      <article className="max-w-3xl"><h1 className="display-2 !text-4xl sm:!text-5xl">{d.title}</h1><p className="lead mt-3">{d.desc}</p><Prose md={d.md.replaceAll("https://YOUR-DOMAIN", site)} /></article>
    </div>
  );
}
