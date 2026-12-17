"use client";
import { useState } from "react";
import { CATALOG } from "@/lib/catalog";

type R = { choices?: { message: { content: string } }[]; usage?: { prompt_tokens: number; completion_tokens: number }; model?: string; modelgate?: { provider: string; cost_usd: number; latency_ms: number; cached: boolean; guardrail_flags: string[] }; error?: { message: string; code?: string } };
export function PlaygroundClient({ configs, guardrails }: { configs: { id: string; name: string }[]; guardrails: { id: string; name: string }[] }) {
  const [model, setModel] = useState("gemini-2.5-flash"); const [system, setSystem] = useState("You are a concise, helpful assistant.");
  const [prompt, setPrompt] = useState("Explain what an AI gateway does in two sentences."); const [config, setConfig] = useState(""); const [guard, setGuard] = useState("");
  const [temp, setTemp] = useState(0.7); const [busy, setBusy] = useState(false); const [res, setRes] = useState<R | null>(null);
  async function run() {
    setBusy(true); setRes(null);
    try {
      const r = await fetch("/api/playground", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ model, temperature: temp, configId: config || null, guardrailId: guard || null, messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: prompt }] }) });
      setRes(await r.json());
    } catch { setRes({ error: { message: "Network error" } }); }
    setBusy(false);
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Model</label><select className="input" value={model} onChange={(e) => setModel(e.target.value)} disabled={!!config}>{CATALOG.map((m) => <option key={m.id} value={m.id}>{m.name} ({m.provider})</option>)}</select></div>
          <div><label className="label">Temperature · {temp}</label><input type="range" min={0} max={1} step={0.1} value={temp} onChange={(e) => setTemp(+e.target.value)} className="mt-3 w-full accent-cyan-400" /></div>
          <div><label className="label">Routing config</label><select className="input" value={config} onChange={(e) => setConfig(e.target.value)}><option value="">None (use model)</option>{configs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label className="label">Guardrail policy</label><select className="input" value={guard} onChange={(e) => setGuard(e.target.value)}><option value="">None</option>{guardrails.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        </div>
        <div><label className="label">System prompt</label><textarea className="input" rows={2} value={system} onChange={(e) => setSystem(e.target.value)} /></div>
        <div><label className="label">User message</label><textarea className="input" rows={6} value={prompt} onChange={(e) => setPrompt(e.target.value)} /></div>
        <button onClick={run} disabled={busy || !prompt.trim()} className="btn-primary disabled:opacity-60">{busy ? "Running…" : "Send request"}</button>
      </div>
      <div className="card min-h-[320px]">
        <p className="mb-3 font-medium">Response</p>
        {!res && !busy && <p className="text-[#6b6b78]">Your response will appear here.</p>}{busy && <p className="animate-pulse text-[#8d8d99]">Waiting for the model…</p>}
        {res?.error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300">{res.error.message}{res.error.code && <span className="ml-2 font-mono text-xs opacity-70">({res.error.code})</span>}</p>}
        {res?.choices && (<><p className="whitespace-pre-wrap leading-7 text-[#e5e5ea]">{res.choices[0].message.content || "(empty response)"}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm sm:grid-cols-3">
            {[["Provider", res.modelgate?.provider], ["Model", res.model], ["Latency", `${res.modelgate?.latency_ms} ms`], ["Tokens", `${res.usage?.prompt_tokens} / ${res.usage?.completion_tokens}`], ["Cost", `$${(res.modelgate?.cost_usd ?? 0).toFixed(6)}`], ["Cached", res.modelgate?.cached ? "yes" : "no"]].map(([k, v]) => <div key={k}><dt className="text-[#6b6b78]">{k}</dt><dd className="font-mono">{v}</dd></div>)}
          </dl>{!!res.modelgate?.guardrail_flags?.length && <p className="mt-4 text-sm text-amber-300">Guardrail flags: {res.modelgate.guardrail_flags.join(", ")}</p>}</>)}
      </div>
    </div>
  );
}
