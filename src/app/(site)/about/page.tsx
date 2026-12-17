import type { Metadata } from "next";
import { FinalCTA, IconBox } from "@/components/site/ui";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">About</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Making production AI boring, in the best way</h1><p className="lead mx-auto mt-6 max-w-2xl">ModelGate exists so that teams can spend their time on what their AI product does, not on the plumbing underneath it.</p></div></section>
    <section className="py-20"><div className="container-x grid gap-5 md:grid-cols-3">
      {[["gateway", "Our mission", "Give every team a safe, observable, resilient path to every model, with the controls a platform owner needs."], ["shield", "Our principles", "Say only what is true. Ship real functionality. Default to security, and be open about the roadmap."], ["users", "Who it’s for", "Developers, platform teams and founders putting LLM features into production."]].map(([i, t, d]) => <div key={t} className="card !p-8"><IconBox name={i} /><h3 className="display-3 mt-6">{t}</h3><p className="mt-3 text-[#a3a3a3]">{d}</p></div>)}
    </div></section>
    <FinalCTA />
  </>);
}
