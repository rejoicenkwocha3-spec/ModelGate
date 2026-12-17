import type { Metadata } from "next";
import { USE_CASES } from "@/content/misc";
import { FinalCTA } from "@/components/site/ui";
export const metadata: Metadata = { title: "Use cases" };
export default function UseCases() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Use cases</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">How teams use a gateway</h1><p className="lead mx-auto mt-6 max-w-2xl">Six patterns where a single control point pays for itself.</p></div></section>
    <section className="py-16"><div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">{USE_CASES.map(([t, d]) => <div key={t} className="card card-hover"><h2 className="text-xl font-semibold">{t}</h2><p className="mt-3 text-[#a3a3a3]">{d}</p></div>)}</div></section><FinalCTA /></>);
}
