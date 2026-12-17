import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead, Empty } from "../ui";
import { Status } from "../status";

export const metadata = { title: "Logs" };
export default async function Logs({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  const sp = await searchParams; const page = Math.max(1, Number(sp.page) || 1); const PER = 25;
  const db = await createClient();
  let q = db.from("request_logs").select("*", { count: "exact" }).order("created_at", { ascending: false }).range((page - 1) * PER, page * PER - 1);
  if (sp.status && ["success", "error", "blocked"].includes(sp.status)) q = q.eq("status", sp.status);
  const { data, count } = await q;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PER));
  const qs = (o: Record<string, string | number | undefined>) => { const p = new URLSearchParams(); Object.entries({ status: sp.status, ...o }).forEach(([k, v]) => v && p.set(k, String(v))); return `?${p}`; };
  return (
    <>
      <PageHead title="Logs" sub="Every request that passed through the gateway, with its guardrail outcome and cost." />
      <div className="mb-5 flex flex-wrap gap-2">{[["All", undefined], ["Success", "success"], ["Errors", "error"], ["Blocked", "blocked"]].map(([l, s]) => <Link key={l} href={`/dashboard/logs${s ? `?status=${s}` : ""}`} className={`rounded-full border px-4 py-1.5 text-sm ${sp.status === s || (!sp.status && !s) ? "border-brand/50 bg-brand/10 text-white" : "border-line text-[#a3a3a3] hover:text-white"}`}>{l}</Link>)}</div>
      {data?.length ? (
        <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-[#0d0e12]">
          {data.map((r) => (
            <details key={r.id} className="group">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-3 px-4 py-3.5 text-sm hover:bg-white/[.03] sm:grid-cols-[170px_1fr_90px_90px_90px]">
                <span className="text-[#8d8d99]">{new Date(r.created_at).toLocaleString()}</span>
                <span className="font-mono">{r.model ?? "—"} <span className="text-[#6b6b78]">{r.provider}</span>{r.cached && <span className="ml-2 rounded bg-sky-500/15 px-1.5 text-xs text-sky-300">cached</span>}</span>
                <span className="hidden sm:block"><Status s={r.status} /></span><span className="hidden text-[#8d8d99] sm:block">{r.latency_ms} ms</span><span className="hidden text-right text-[#8d8d99] sm:block">${Number(r.cost_usd).toFixed(5)}</span>
                <span className="sm:hidden"><Status s={r.status} /></span>
              </summary>
              <div className="space-y-3 border-t border-line bg-[#0a0b0e] p-4 text-sm">
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-[#8d8d99]"><span>Source: {r.source}</span><span>Tokens: {r.prompt_tokens} in / {r.completion_tokens} out</span><span>HTTP {r.http_status ?? "—"}</span>{r.guardrail_flags?.length > 0 && <span className="text-amber-300">Flags: {r.guardrail_flags.join(", ")}</span>}</div>
                {r.error && <p className="rounded-lg bg-rose-500/10 p-3 text-rose-300">{r.error}</p>}
                <div><p className="mb-1 font-mono text-xs uppercase text-[#6b6b78]">Request</p><pre className="max-h-64 overflow-auto rounded-lg bg-black/40 p-3 font-mono text-xs leading-5 text-[#d6d6de]">{JSON.stringify(r.request, null, 2)}</pre></div>
                {r.response && <div><p className="mb-1 font-mono text-xs uppercase text-[#6b6b78]">Response</p><pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-black/40 p-3 font-mono text-xs leading-5 text-[#d6d6de]">{r.response.text}</pre></div>}
              </div>
            </details>
          ))}
        </div>
      ) : <Empty>No requests match yet.</Empty>}
      {pages > 1 && <div className="mt-6 flex items-center justify-between text-sm"><span className="text-[#8d8d99]">Page {page} of {pages}</span><div className="flex gap-2">{page > 1 && <Link className="btn-outline btn-sm" href={qs({ page: page - 1 })}>Previous</Link>}{page < pages && <Link className="btn-outline btn-sm" href={qs({ page: page + 1 })}>Next</Link>}</div></div>}
    </>
  );
}
