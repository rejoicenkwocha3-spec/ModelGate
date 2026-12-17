import Link from "next/link";
import type { Metadata } from "next";
import { DOCS } from "@/content/docs";
export const metadata: Metadata = { title: "Documentation" };
export default function Docs() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Documentation</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Build with ModelGate</h1><p className="lead mx-auto mt-6 max-w-2xl">Everything you need to integrate, configure and operate the gateway.</p></div></section>
    <section className="py-16"><div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {DOCS.map((d) => <Link key={d.slug} href={`/docs/${d.slug}`} className="card card-hover"><h2 className="text-xl font-semibold">{d.title}</h2><p className="mt-2 text-[#a3a3a3]">{d.desc}</p></Link>)}
    </div></section></>);
}
