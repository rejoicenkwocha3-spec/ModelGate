import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { POSTS } from "@/content/blog";
import { FinalCTA } from "@/components/site/ui";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const slug = (await params).slug; const p = POSTS.find((x) => x.slug === slug); return p ? { title: p.title, description: p.excerpt } : {}; }
export default async function Post({ params }: P) {
  const slug = (await params).slug; const p = POSTS.find((x) => x.slug === slug); if (!p) notFound();
  return (<><article className="container-x max-w-3xl py-20">
    <Link href="/blog" className="text-sm text-brand-400 hover:underline">← All posts</Link>
    <span className="mt-8 block font-mono text-sm text-brand-400">{p.tag} · {p.date} · {p.read} read</span>
    <h1 className="display-2 mt-4 !text-4xl sm:!text-5xl">{p.title}</h1>
    <div className="prose-mg mt-10 text-lg">{p.body.map((t, i) => <p key={i} className="!text-[18px] !leading-8">{t}</p>)}</div>
  </article><FinalCTA /></>);
}
