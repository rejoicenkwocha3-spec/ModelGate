import Link from "next/link";
import type { Metadata } from "next";
import { PLANS } from "@/lib/plans";
import { Check, FAQ, FinalCTA } from "@/components/site/ui";
export const metadata: Metadata = { title: "Pricing", description: "Simple plans from free to 1M requests a month." };

const rows: [string, (p: (typeof PLANS)[number]) => string][] = [
  ["Gateway requests / month", (p) => p.requests.toLocaleString()], ["API keys", (p) => String(p.maxKeys)], ["Log retention", (p) => `${p.logRetentionDays} days`],
  ["Fallback & load-balance routing", (p) => (p.id === "free" ? "—" : "✓")], ["Response caching", (p) => (p.id === "free" ? "—" : "✓")],
  ["Per-key budgets & limits", (p) => (p.id === "free" || p.id === "starter" ? "—" : "✓")], ["Prompt versioning", (p) => (p.id === "free" || p.id === "starter" ? "—" : "✓")],
];
export default function Pricing() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Pricing</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Simple, predictable pricing</h1><p className="lead mx-auto mt-6 max-w-2xl">Start free. Upgrade when your traffic does. The core gateway is on every plan; higher plans add volume, routing, caching and governance controls.</p></div></section>
    <section className="py-20"><div className="container-x">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => (
          <div key={p.id} className={`card relative flex flex-col !p-7 ${p.highlight ? "border-brand/60 bg-gradient-to-b from-[#0b2a35] to-[#111216]" : ""}`}>
            {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 font-mono text-xs font-medium text-black">Most popular</span>}
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-1 min-h-[44px] text-sm text-[#a3a3a3]">{p.tagline}</p>
            <p className="mt-5 flex items-baseline gap-1"><span className="text-5xl font-semibold tracking-tight">${p.price}</span><span className="text-[#8d8d99]">/ month</span></p>
            <Link href={p.price ? `/signup?plan=${p.id}` : "/signup"} className={`mt-6 ${p.highlight ? "btn-primary" : "btn-outline"}`}>{p.price ? "Get started" : "Start free"}</Link>
            <ul className="mt-7 space-y-3 border-t border-line pt-6">{p.features.map((f) => <Check key={f}>{f}</Check>)}</ul>
          </div>))}
      </div>
      <p className="mt-6 text-center text-sm text-[#6b6b78]">Payments are processed by Stripe. Plans activate once Stripe confirms the payment.</p>
    </div></section>
    <section className="border-t border-line py-20"><div className="container-x">
      <h2 className="mb-8 text-center text-3xl font-semibold tracking-tight">Compare plans</h2>
      <div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full min-w-[640px] text-left text-[15px]">
        <thead className="bg-[#111216]"><tr><th className="px-5 py-4 font-medium text-[#8d8d99]">Feature</th>{PLANS.map((p) => <th key={p.id} className="px-5 py-4 font-semibold">{p.name}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">{rows.map(([l, f]) => <tr key={l} className="bg-[#0d0e12]"><td className="px-5 py-3.5 text-[#c4c4cc]">{l}</td>{PLANS.map((p) => <td key={p.id} className="px-5 py-3.5">{f(p)}</td>)}</tr>)}</tbody>
      </table></div>
    </div></section>
    <section className="border-t border-line py-20"><div className="container-x"><h2 className="mb-10 text-center text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
      <FAQ items={[
        { q: "What counts as a request?", a: "One call to the gateway that is not blocked by a guardrail. Cache hits count; blocked requests do not." },
        { q: "Do plan prices include model usage?", a: "No. ModelGate fees cover the gateway. Model usage is billed by the provider whose key you use. The Gemini models can run on the platform key where it is enabled." },
        { q: "How do upgrades work?", a: "Pay through the secure Stripe checkout. Your plan is activated automatically when Stripe confirms the payment — a redirect alone never upgrades an account." },
        { q: "Can I cancel?", a: "Yes. Manage or cancel your subscription from the Stripe receipt email or contact us." },
        { q: "What happens if I hit my limit?", a: "The gateway returns a 429 plan_limit_reached error until the next month or until you upgrade." }]} />
    </div></section>
    <FinalCTA />
  </>);
}
