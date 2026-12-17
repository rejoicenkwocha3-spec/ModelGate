import Image from "next/image";

const box = "rounded-xl border border-[#1f6f8b]/60 bg-[#0a1a22]/80 px-3 py-2.5 text-center text-[11px] leading-tight text-white shadow-[0_0_18px_rgba(6,182,212,.12)]";
const left = ["AI Apps", "Coding Assistants", "Enterprise Agents", "Copilots", "SaaS Agents", "Browser Agents"];
const right = ["Other AI Agents", "Models · Fine-tuned & custom", "MCP Servers", "SaaS Tools", "Databases"];
const top = ["Prompt Management", "Unified API to LLMs", "Load Balancing", "Semantic Routing", "FinOps & Usage"];
const bottom = ["Safety", "Runtime Security", "Identity Security", "Governance", "Observability"];

/** Hero architecture diagram — pure HTML/SVG, no screenshots. */
export function HeroDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[680px] rounded-2xl border border-[#12303c] bg-[#050b10] p-4 sm:p-6">
      <div className="mb-3 grid grid-cols-5 gap-1 text-center font-mono text-[9px] leading-tight text-brand-400 sm:text-[10px]">{top.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="grid grid-cols-[1fr_1.15fr_1fr] items-center gap-2 sm:gap-4">
        <div className="space-y-2">{left.map((l) => <div key={l} className={box}>{l}</div>)}</div>
        <div className="relative">
          <svg className="absolute -inset-x-3 inset-y-0 h-full w-[calc(100%+24px)]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0 50H100" stroke="#06b6d4" strokeOpacity=".5" strokeWidth=".6" strokeDasharray="2 2" className="animate-dash" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="relative rounded-2xl border border-brand/50 bg-gradient-to-b from-[#0a2a36] to-[#06131a] p-4 text-center shadow-[0_0_50px_rgba(6,182,212,.25)]">
            <p className="font-mono text-[10px] tracking-[.2em] text-brand-400">MODELGATE</p>
            <p className="text-[10px] text-white/70">AI GATEWAY</p>
            <div className="mx-auto my-3 flex h-24 w-24 items-center justify-center rounded-full border border-brand/40 bg-black/40 sm:h-28 sm:w-28"><Image src="/logo.png" alt="" width={72} height={72} /></div>
            <p className="text-[10px] leading-tight text-white/60">Unified LLM, MCP & agent gateway</p>
          </div>
        </div>
        <div className="space-y-2">{right.map((l) => <div key={l} className={box}>{l}</div>)}</div>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1 text-center font-mono text-[9px] leading-tight text-brand-400 sm:text-[10px]">{bottom.map((t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
}

const tile = (c: string) => `rounded-lg border px-2 py-3 text-center font-mono text-[11px] tracking-wide ${c}`;
const prov = ["OpenAI", "Anthropic", "Gemini", "Mistral", "Groq", "Custom"];

/** "AI Gateway Pattern" diagram: app → gateway → models. */
export function GatewayPattern() {
  return (
    <div className="mx-auto grid max-w-[1140px] items-center gap-6 lg:grid-cols-[1fr_1.4fr_1fr]">
      <div className="card !p-0 overflow-hidden"><p className="border-b border-line py-3 text-center text-sm text-[#d4d4d8]">Your AI App</p>
        <div className="p-4"><div className="grid-bg flex h-44 items-center justify-center rounded-xl border border-blue-500/20 bg-[#0b1530]"><Image src="/logo.png" alt="" width={88} height={88} /></div>
          <div className="mt-4 space-y-2"><div className="mx-auto h-2 w-3/4 rounded bg-white/10" /><div className="mx-auto h-2 w-1/2 rounded bg-white/10" /></div></div></div>
      <div className="card relative !p-0">
        <div className="pointer-events-none absolute -left-6 top-1/2 hidden h-px w-6 border-t border-dashed border-brand/60 lg:block" />
        <div className="pointer-events-none absolute -right-6 top-1/2 hidden h-px w-6 border-t border-dashed border-brand/60 lg:block" />
        <p className="border-b border-line py-3 text-center text-sm text-[#d4d4d8]">ModelGate AI Gateway</p>
        <div className="grid grid-cols-2 gap-3 p-4">
          <span className={tile("border-orange-400/30 bg-orange-500/5 text-orange-300")}>OBSERVABILITY</span><span className={tile("border-violet-400/30 bg-violet-500/5 text-violet-300")}>GOVERNANCE</span>
          <span className={tile("border-emerald-400/30 bg-emerald-500/5 text-emerald-300")}>ROUTING</span><span className={tile("border-sky-400/30 bg-sky-500/5 text-sky-300")}>PROMPT MANAGEMENT</span>
          <span className={tile("border-pink-400/30 bg-pink-500/5 text-pink-300")}>GUARDRAILS</span><span className={tile("border-blue-400/30 bg-blue-500/5 text-blue-300")}>FINOPS</span>
          <div className="col-span-2 flex h-24 items-center justify-center rounded-xl border border-brand/30 bg-gradient-to-br from-brand/10 to-transparent"><Image src="/logo.png" alt="" width={56} height={56} className="opacity-90" /></div>
        </div></div>
      <div className="space-y-4">
        <div className="card !p-0"><p className="border-b border-line py-3 text-center text-sm text-[#d4d4d8]">Multiple LLM providers</p>
          <div className="grid grid-cols-3 gap-2 p-3">{prov.map((p) => <span key={p} className="rounded-lg border border-line bg-[#0d0e12] py-3.5 text-center text-xs text-[#d4d4d8]">{p}</span>)}</div></div>
        <div className="card !p-3 space-y-2"><span className="block rounded-lg border border-line bg-[#0d0e12] py-2.5 text-center text-xs text-[#d4d4d8]">Custom Models</span><span className="block rounded-lg border border-line bg-[#0d0e12] py-2.5 text-center text-xs text-[#d4d4d8]">Fine-Tuned Models</span></div>
      </div>
    </div>
  );
}
