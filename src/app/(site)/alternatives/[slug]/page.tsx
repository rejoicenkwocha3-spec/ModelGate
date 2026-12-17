import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALTERNATIVES } from "@/content/misc";
import { FinalCTA, IconBox } from "@/components/site/ui";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => Object.keys(ALTERNATIVES).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const a = ALTERNATIVES[(await params).slug]; return a ? { title: `${a.name} alternatives` } : {}; }
export default async function Alt({ params }: P) {
  const a = ALTERNATIVES[(await params).slug]; if (!a) notFound();
  return (<>
    <section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24"><span className="eyebrow mb-6">Compare</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">{a.name} alternatives</h1><p className="lead mx-auto mt-6 max-w-2xl">{a.blurb}</p></div></section>
    <section className="py-16"><div className="container-x grid gap-5 md:grid-cols-3">{a.points.map(([t, d], i) => <div key={t} className="card !p-8"><IconBox name={["cube", "shield", "refresh"][i]} /><h2 className="mt-5 text-xl font-semibold">{t}</h2><p className="mt-2 text-[#a3a3a3]">{d}</p></div>)}</div>
      <p className="container-x mt-8 max-w-3xl text-center text-sm text-[#6b6b78]">Product descriptions reflect general public positioning and may change; verify details with each vendor.</p></section><FinalCTA /></>);
}
