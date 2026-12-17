import Link from "next/link";
import { CTAButtons, FinalCTA, IconBox, Marquee, SectionHead } from "@/components/site/ui";
import { GatewayPattern, HeroDiagram } from "@/components/site/Diagrams";
import { OrchestrationTabs, ProductTabs } from "@/components/site/HomeTabs";
import { CodeTabs } from "@/components/site/CodeTabs";
import { Icon } from "@/components/site/Icon";
import { CATALOG } from "@/lib/catalog";
import { redactPII } from "@/lib/guardrails";
import { POSTS } from "@/content/blog";

const works = [["OpenAI SDK", "Set the base URL"], ["LangChain", "ChatOpenAI base_url"], ["LlamaIndex", "OpenAILike client"], ["Vercel AI SDK", "createOpenAI"], ["Cursor", "Custom endpoint"], ["Cline", "OpenAI-compatible"], ["Open WebUI", "Connections"], ["n8n", "OpenAI node"], ["cURL", "One POST request"]];
const sample = "Hi, I'm Dana (dana.reyes@example.com, +1 415 555 0134). My card 4242 4242 4242 4242 was charged twice.";

export default function Home() {
  const red = redactPII(sample).text;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-glow absolute inset-0 opacity-50" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="reveal">
            <h1 className="display-1">One gateway for every model you ship</h1>
            <p className="lead mt-7 max-w-xl">Observe, govern, and secure every AI interaction across your product. Route to any provider, enforce guardrails, and see exactly what every request costs.</p>
            <CTAButtons className="mt-10" />
          </div>
          <div className="reveal [animation-delay:.15s]"><HeroDiagram /></div>
        </div>
      </section>

      {/* PRODUCTION STACK BAND */}
      <section className="gradient-band relative py-24 sm:py-32">
        <div className="container-x">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="display-1 !text-[40px] sm:!text-6xl lg:!text-[88px]">Production Stack for Gen AI Builders</h2>
            <p className="lead mx-auto mt-8 max-w-4xl !text-white/80">ModelGate equips AI teams with everything they need to go to production — AI Gateway, Observability, Guardrails, Governance, and Prompt Management, all in one platform.</p>
            <CTAButtons className="mt-9 justify-center" />
          </div>
          <div className="mt-16"><ProductTabs /></div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-line py-20">
        <div className="container-x">
          <p className="mb-10 text-center font-mono text-sm uppercase tracking-widest text-[#8d8d99]">Everything in one request path</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["1", "OpenAI-compatible API"], ["6", "provider adapters, plus any custom endpoint"], ["3", "routing strategies: single, fallback, load-balance"], ["100%", "of requests logged with tokens, latency and cost"]].map(([n, l]) => (
              <div key={l} className="card text-center"><p className="text-5xl font-semibold tracking-tight text-white">{n}</p><p className="mt-3 text-[15px] text-[#a3a3a3]">{l}</p></div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="card flex flex-col justify-between gap-6 !p-8">
              <p className="text-xl leading-relaxed text-white sm:text-2xl">“Stop copy-pasting provider keys and hoping nothing breaks. Put one gateway in front of every model and let the logs tell you what’s really happening.”</p>
              <p className="font-mono text-sm text-[#8d8d99]">The ModelGate thesis</p>
            </div>
            <div className="card !p-8"><p className="mb-5 text-lg font-semibold">Why ModelGate <span className="text-rose-400">♥</span></p>
              <div className="flex flex-wrap gap-2.5">{["Caching", "Clear ROI", "Easy set-up", "Per-key budgets", "PII redaction"].map((c) => <span key={c} className="rounded-full border border-line bg-[#0d0e12] px-4 py-2 text-sm text-[#d4d4d8]">{c}</span>)}</div></div>
          </div>
        </div>
      </section>

      {/* GATEWAY PATTERN */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="hero-glow absolute inset-0 opacity-60" />
        <div className="container-x relative">
          <SectionHead eyebrow="Unified Access" title="Introducing the AI Gateway Pattern" />
          <div className="mt-16"><GatewayPattern /></div>
        </div>
      </section>

      {/* ORCHESTRATION */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead title="End-to-end LLM Orchestration" sub="From the first prototype to the millionth request, the same gateway handles integration, safety, prompts and agents." />
          <div className="mt-14"><OrchestrationTabs /></div>
        </div>
      </section>

      {/* WORKS WITH */}
      <section className="border-y border-line bg-[#0a0b0e] py-20">
        <div className="container-x mb-10 text-center"><p className="font-mono text-sm uppercase tracking-widest text-[#8d8d99]">Works with any OpenAI-compatible client</p></div>
        <Marquee>{works.map(([n, t]) => <div key={n} className="card w-64 shrink-0 !p-5"><p className="text-lg font-medium">{n}</p><p className="mt-1 text-sm text-[#8d8d99]">{t}</p></div>)}</Marquee>
      </section>

      {/* MCP */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-6">Model Context Protocol</span>
            <h2 className="display-2">Secure access to MCP tools</h2>
            <p className="lead mt-6">ModelGate’s MCP Gateway centralises authentication, access and observability of MCP servers, so teams can focus on building with MCP, not maintaining it.</p>
            <Link href="/features/mcp-gateway" className="btn-outline mt-8">Explore the MCP Gateway <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["lock", "One credential vault", "Tool credentials stay on the server, never in agents."], ["users", "Scoped access", "Decide which keys can reach which tools."], ["list", "Full call logs", "Every tool call recorded with its outcome."], ["bolt", "Rate limits", "Protect downstream systems from runaway agents."]].map(([i, t, d]) => (
              <div key={t} className="card card-hover"><IconBox name={i} /><p className="mt-4 font-medium">{t}</p><p className="mt-1.5 text-sm text-[#8d8d99]">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATE */}
      <section className="relative overflow-hidden border-t border-line py-24 sm:py-32">
        <div className="hero-glow absolute inset-0 opacity-50" />
        <div className="container-x relative">
          <div className="mb-14 text-center"><span className="eyebrow mb-6">Plug &amp; Play</span><h2 className="display-2">Integrate in a minute</h2>
            <p className="lead mt-5">Change two lines — the base URL and the key — and keep the rest of your stack exactly as it is.</p></div>
          <CodeTabs />
        </div>
      </section>

      {/* PRICING SOURCE OF TRUTH */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="eyebrow mb-6">Model Catalog</span>
            <h2 className="display-2">A reliable source of truth for LLM pricing</h2>
            <p className="lead mt-6">LLM pricing changes frequently: models launch, names shift and billing rules expand. ModelGate keeps a versioned catalog in code, so every request’s cost is computed the same way, every time.</p>
            <Link href="/rankings" className="btn-primary mt-8">Browse model rankings</Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-[#111216] font-mono text-xs uppercase tracking-wider text-[#8d8d99]"><tr><th className="px-5 py-3.5">Model</th><th className="px-5 py-3.5">Input / 1M</th><th className="px-5 py-3.5">Output / 1M</th></tr></thead>
              <tbody className="divide-y divide-line">{CATALOG.slice(0, 7).map((m) => <tr key={m.id} className="bg-[#0d0e12]"><td className="px-5 py-3.5"><span className="font-medium">{m.name}</span><span className="ml-2 font-mono text-xs text-[#6b6b78]">{m.provider}</span></td><td className="px-5 py-3.5 text-[#c4c4cc]">${m.inputPerM}</td><td className="px-5 py-3.5 text-[#c4c4cc]">${m.outputPerM}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      {/* GOVERNANCE */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Democratized Access" title={<>Take the driver’s seat with AI Governance</>} sub="Build a production-ready platform to manage, observe and govern GenAI for multiple teams." />
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <div className="card !p-8"><IconBox name="users" /><h3 className="display-3 mt-6">Collaborate while staying secure</h3><p className="mt-3 text-[#a3a3a3]">Issue a key per team, feature or environment. Attach its own routing config and guardrail policy, and revoke it instantly without touching anyone else.</p>
              <div className="mt-6 space-y-2">{["production-web", "support-bot", "internal-tools"].map((k, i) => <div key={k} className="flex items-center justify-between rounded-lg border border-line bg-[#0b0c10] px-4 py-2.5 font-mono text-sm"><span>{k}</span><span className="text-xs text-[#6b6b78]">mg_••••{["x9Fa", "Qr2L", "7bKd"][i]}</span></div>)}</div></div>
            <div className="card !p-8"><IconBox name="dollar" /><h3 className="display-3 mt-6">Cut costs, not corners</h3><p className="mt-3 text-[#a3a3a3]">Monitor spend in real time. Set a monthly budget per key and ModelGate stops traffic before it becomes a surprise on the invoice.</p>
              <div className="mt-6 rounded-xl border border-line bg-[#0b0c10] p-5"><div className="flex items-baseline justify-between"><span className="text-sm text-[#8d8d99]">Monthly budget</span><span className="font-mono text-xl">$59.99</span></div><div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[62%] rounded-full bg-gradient-to-r from-brand to-blue-500" /></div><p className="mt-2 text-xs text-[#6b6b78]">Example key at 62% of budget</p></div></div>
            <div className="card !p-8"><IconBox name="shield" /><h3 className="display-3 mt-6">Keep it secure with PII redaction</h3><p className="mt-3 text-[#a3a3a3]">ModelGate redacts sensitive data from requests before they are sent to the model. This is the real redaction function, run on a sample message:</p>
              <div className="mt-5 space-y-2 font-mono text-[13px] leading-6"><p className="rounded-lg bg-rose-500/10 p-3 text-rose-200/90">{sample}</p><p className="rounded-lg bg-emerald-500/10 p-3 text-emerald-200/90">{red}</p></div></div>
            <div className="card !p-8"><IconBox name="list" /><h3 className="display-3 mt-6">Stay in control with full visibility</h3><p className="mt-3 text-[#a3a3a3]">Every request is logged with who made it, which model answered, how long it took and what it cost, so incidents can be investigated in minutes.</p>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-[#c4c4cc]">{["Latency", "Token usage", "Cost", "Guardrail flags", "Cache hits", "Errors"].map((x) => <li key={x} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-brand-400" />{x}</li>)}</ul></div>
          </div>
          <div className="card mt-5 flex flex-col items-start justify-between gap-5 !p-8 sm:flex-row sm:items-center"><div><h3 className="display-3">Single Sign-On <span className="ml-2 rounded-full border border-line px-2.5 py-0.5 align-middle font-mono text-xs text-[#8d8d99]">Roadmap</span></h3><p className="mt-2 text-[#a3a3a3]">Onboard teams instantly and have governance rules apply from day zero. Email and password auth is live today; SSO is on the roadmap.</p></div><Link href="/for/enterprise" className="btn-outline shrink-0">Enterprise</Link></div>
        </div>
      </section>

      {/* BUILT ON SOLID FOUNDATIONS */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Built to be trusted" title="Security you can inspect" sub="Setting the standard for LLMOps starts with the boring parts done properly." />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {[["SHA-256", "API keys are hashed", "Only a hash of each key is stored. The secret is shown once, at creation."], ["AES-256", "Provider keys are encrypted", "Upstream provider credentials are encrypted at rest with AES-256-GCM."], ["RLS", "Row-level isolation", "Every table is protected by Postgres Row Level Security: your data is only yours."]].map(([n, t, d]) => (
              <div key={t} className="card !p-8"><p className="font-mono text-4xl font-semibold text-brand-400">{n}</p><p className="mt-5 text-lg font-medium">{t}</p><p className="mt-2 text-[#a3a3a3]">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TEAMS */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead title={<>Built for the way teams<br className="hidden sm:block" /> actually ship</>} />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[["bolt", "Fast to adopt", "Point any OpenAI-compatible client at ModelGate. No SDK to learn."], ["refresh", "Resilient by default", "Retries and fallbacks keep requests alive through provider incidents."], ["dollar", "Cost-aware", "Cost per request, per key, per model. Caching removes repeat spend."], ["shield", "Safe by policy", "Guardrails apply in the request path, not in a wiki page."], ["prompt", "Prompt-friendly", "Version prompts, test them in the studio and roll back safely."], ["key", "Credential-clean", "Applications hold one ModelGate key; provider secrets stay in the vault."]].map(([i, t, d]) => (
              <div key={t} className="card card-hover"><IconBox name={i} /><p className="mt-5 text-lg font-medium">{t}</p><p className="mt-2 text-[#a3a3a3]">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <div className="mb-12 flex items-end justify-between"><h2 className="display-2 !text-4xl sm:!text-5xl">Latest guides and resources</h2><Link href="/blog" className="hidden text-brand-400 hover:underline sm:block">View all →</Link></div>
          <div className="grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover group flex flex-col !p-0 overflow-hidden">
                <div className="grid-bg flex h-44 items-center justify-center bg-gradient-to-br from-[#0b2a35] to-[#0d0e12]"><span className="rounded-md border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-sm text-brand-400">{p.tag}</span></div>
                <div className="flex flex-1 flex-col p-6"><h3 className="text-xl font-semibold leading-snug tracking-tight">{p.title}</h3><p className="mt-3 flex-1 text-[15px] text-[#a3a3a3]">{p.excerpt}</p><p className="mt-5 text-sm text-[#6b6b78]">{p.read} read</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
