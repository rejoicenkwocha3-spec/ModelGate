"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";

const tabs = [
  { label: "Observability", icon: "chart", href: "/features/observability", text: "Monitor LLM behaviour, catch anomalies early, and manage usage proactively with a real-time observability dashboard.", points: ["Every request logged with latency, tokens and cost", "Filter by model, provider, key and status", "Cache hits and guardrail flags on every call"] },
  { label: "Model Catalog", icon: "catalog", href: "/features/model-catalog", text: "One searchable catalog of models, context windows and prices, so teams pick the right model and spend with intent.", points: ["Indicative pricing used for deterministic cost tracking", "Switch models by changing one string", "Add any OpenAI-compatible endpoint"] },
  { label: "Guardrails", icon: "shield", href: "/features/guardrails", text: "Enforce safety policies on every request before it reaches a model: redact PII, block injections, ban terms and cap input size.", points: ["Checksum-validated card and ID redaction", "Prompt-injection pattern blocking", "Policies attached per API key"] },
  { label: "Prompts", icon: "prompt", href: "/features/prompt-management", text: "Keep prompts out of your codebase. Version them, test them against any model and roll forward or back in one click.", points: ["Immutable version history", "{{variable}} templates rendered server-side", "Run any version straight from the studio"] },
  { label: "AI Governance", icon: "users", href: "/features/security-compliance", text: "Give every team access to AI with the controls a platform owner needs: budgets, rate limits, key vaulting and an audit trail.", points: ["Per-key monthly budgets and rate limits", "Provider keys encrypted at rest", "Revoke any key instantly"] },
];

export function ProductTabs() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div className="mx-auto max-w-[1130px]">
      <div className="mx-auto flex max-w-fit flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 p-2 backdrop-blur">
        {tabs.map((x, n) => (
          <button key={x.label} onClick={() => setI(n)} className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] transition ${n === i ? "bg-white text-black" : "text-white/80 hover:bg-white/10"}`}>
            <Icon name={x.icon} className="h-4 w-4" />{x.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-8 rounded-[28px] border border-white/10 bg-black/45 p-8 backdrop-blur md:grid-cols-[1.1fr_1fr] md:p-12">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight">{t.label}</h3>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{t.text}</p>
          <Link href={t.href} className="mt-6 inline-flex items-center gap-2 font-medium text-brand-400 hover:underline">Learn more <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <ul className="space-y-3.5 self-center">
          {t.points.map((p) => <li key={p} className="flex gap-3 rounded-xl border border-white/10 bg-white/[.03] p-4 text-[15px] text-white/85"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />{p}</li>)}
        </ul>
      </div>
    </div>
  );
}

const orch = [
  { title: "Stop wasting time integrating models", icon: "gateway", text: "ModelGate gives you one OpenAI-compatible API in front of Gemini, OpenAI, Anthropic, Mistral, Groq and any custom endpoint, so you can focus on building, not managing.", href: "/features/ai-gateway" },
  { title: "Eliminate the guesswork", icon: "chart", text: "Every request is logged with latency, token counts and cost, so you can see what is slow, what is expensive and what is failing without adding instrumentation.", href: "/features/observability" },
  { title: "Keep AI outputs in check", icon: "shield", text: "Attach guardrails to a key and every call is screened on the way in: PII is redacted, injections are blocked and policy violations never reach the model.", href: "/features/guardrails" },
  { title: "No need to hard-code prompts", icon: "prompt", text: "Move prompts into the studio, version them and call them by name. Ship prompt changes without shipping code.", href: "/features/prompt-management" },
  { title: "Production-ready agent workflows", icon: "agent", text: "Route agent traffic through retries, fallbacks and budgets so a single flaky provider can’t take a workflow down.", href: "/features/agents" },
];
export function OrchestrationTabs() {
  const [i, setI] = useState(0);
  const t = orch[i];
  return (
    <div className="mx-auto grid max-w-[1130px] gap-6 md:grid-cols-[1fr_1.15fr]">
      <ul className="space-y-3">
        {orch.map((o, n) => (
          <li key={o.title}>
            <button onClick={() => setI(n)} className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${n === i ? "border-brand/50 bg-brand/[.07]" : "border-line bg-[#0d0e12] hover:border-[#383a47]"}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${n === i ? "border-brand/50 text-brand-400" : "border-line text-[#8d8d99]"}`}><Icon name={o.icon} className="h-5 w-5" /></span>
              <span className="text-[17px] font-medium">{o.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-[#0d0e12] p-8">
        <div className="hero-glow absolute inset-0 opacity-60" />
        <div className="relative"><span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10 text-brand-400"><Icon name={t.icon} className="h-7 w-7" /></span>
          <h4 className="mt-6 text-2xl font-semibold tracking-tight">{t.title}</h4><p className="mt-3 text-lg leading-relaxed text-[#a3a3a3]">{t.text}</p></div>
        <Link href={t.href} className="relative mt-8 inline-flex items-center gap-2 font-medium text-brand-400 hover:underline">Learn more <Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
    </div>
  );
}
