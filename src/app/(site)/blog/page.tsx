import Link from "next/link";
import type { Metadata } from "next";
import { POSTS } from "@/content/blog";
export const metadata: Metadata = { title: "Blog" };
export default function Blog() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Blog</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Guides and engineering notes</h1><p className="lead mx-auto mt-6 max-w-2xl">Practical writing on running LLM features in production.</p></div></section>
    <section className="py-16"><div className="container-x grid gap-5 md:grid-cols-2">
      {POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover !p-8"><span className="rounded-md border border-brand/30 bg-brand/10 px-2.5 py-1 font-mono text-xs text-brand-400">{p.tag}</span><h2 className="mt-5 text-2xl font-semibold leading-snug tracking-tight">{p.title}</h2><p className="mt-3 text-[#a3a3a3]">{p.excerpt}</p><p className="mt-5 text-sm text-[#6b6b78]">{p.date} · {p.read} read</p></Link>)}
    </div></section></>);
}
