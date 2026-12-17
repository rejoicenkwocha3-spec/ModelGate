import type { Metadata } from "next";
import { Prose } from "@/components/site/Prose";
import { FinalCTA } from "@/components/site/ui";
export const metadata: Metadata = { title: "Best AI gateway solutions — a buyer’s guide" };
const md = `
## What to evaluate
- **Provider coverage and API shape.** Is it OpenAI-compatible? Can you add custom endpoints?
- **Reliability controls.** Retries, fallbacks and load balancing, and how each decides when to act.
- **Governance.** Per-team keys, budgets, rate limits and policy enforcement.
- **Observability.** Are tokens, latency and cost captured on every call without instrumentation?
- **Safety.** Where does redaction happen, and what does it not cover?
- **Operating model.** Hosted, self-hosted or both, and who patches it.
- **Honesty.** Does the vendor state clearly what is shipped and what is roadmap?

## Questions to ask every vendor
- What happens to my request if your service is down?
- Where are prompts and responses stored, and for how long?
- How are upstream provider keys protected?
- How is cost calculated, and can I reconcile it with my provider invoice?

## Where ModelGate fits
ModelGate is a good fit for teams that want routing, guardrails, prompts and analytics in one workspace, deployed on a standard Node.js host. See the comparisons for [LiteLLM](/alternatives/litellm-alternatives), [OpenRouter](/alternatives/openrouter-alternatives) and [Cloudflare AI Gateway](/alternatives/cloudflare-ai-gateway-alternatives).`;
export default function Guide() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Buyer’s guide</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">How to choose an AI gateway</h1><p className="lead mx-auto mt-6 max-w-2xl">A vendor-neutral checklist for evaluating gateways.</p></div></section>
    <section className="py-16"><div className="container-x max-w-3xl"><Prose md={md} /></div></section><FinalCTA /></>);
}
