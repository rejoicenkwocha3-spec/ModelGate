import type { Metadata } from "next";
import { CHANGELOG } from "@/content/misc";
export const metadata: Metadata = { title: "Changelog" };
export default function Changelog() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Changelog</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">What shipped</h1><p className="lead mx-auto mt-6 max-w-2xl">Release notes and the roadmap, in one place.</p></div></section>
    <section className="py-16"><div className="container-x max-w-3xl space-y-6">{CHANGELOG.map((c) => <div key={c.v} className="card !p-8"><p className="font-mono text-sm text-brand-400">{c.date} · {c.v}</p><h2 className="mt-2 text-2xl font-semibold">{c.title}</h2><ul className="mt-4 list-disc space-y-1.5 pl-5 text-[#b4b4be]">{c.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div></section></>);
}
