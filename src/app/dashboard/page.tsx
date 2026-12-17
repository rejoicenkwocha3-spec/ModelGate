import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getPlan } from "@/lib/plans";
import { PageHead, Stat, Empty } from "./ui";
import { Status } from "./status";

const fmt = (n: number) => n.toLocaleString();
export default async function Overview() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  const since = new Date(Date.now() - 13 * 86400000); since.setUTCHours(0, 0, 0, 0);
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const [{ data: profile }, { data: rows }, { data: recent }, { count: keys }, { count: provs }] = await Promise.all([
    db.from("profiles").select("plan, full_name").eq("id", user!.id).maybeSingle(),
    db.from("request_logs").select("created_at,status,model,provider,prompt_tokens,completion_tokens,cost_usd,cached,latency_ms").gte("created_at", since.toISOString()).order("created_at", { ascending: false }).limit(5000),
    db.from("request_logs").select("id,created_at,model,status,latency_ms,cost_usd,source").order("created_at", { ascending: false }).limit(6),
    db.from("api_keys").select("id", { count: "exact", head: true }).eq("revoked", false),
    db.from("provider_keys").select("id", { count: "exact", head: true }),
  ]);
  const plan = getPlan(profile?.plan);
  const all = rows ?? [];
  const m = all.filter((r) => new Date(r.created_at) >= month);
  const countable = m.filter((r) => r.status !== "blocked").length;
  const tokens = m.reduce((n, r) => n + r.prompt_tokens + r.completion_tokens, 0);
  const cost = m.reduce((n, r) => n + Number(r.cost_usd), 0);
  const errors = m.filter((r) => r.status === "error").length;
  const cached = m.filter((r) => r.cached).length;
  const lat = m.filter((r) => r.latency_ms && r.status === "success"); const avgLat = lat.length ? Math.round(lat.reduce((n, r) => n + (r.latency_ms ?? 0), 0) / lat.length) : 0;
  // daily series
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(since.getTime() + i * 86400000); return { key: d.toISOString().slice(0, 10), label: d.toISOString().slice(5, 10), n: 0 }; });
  all.forEach((r) => { const d = days.find((x) => x.key === r.created_at.slice(0, 10)); if (d) d.n++; });
  const max = Math.max(1, ...days.map((d) => d.n));
  const W = 700, H = 180, step = W / (days.length - 1);
  const pts = days.map((d, i) => `${i * step},${H - (d.n / max) * (H - 20) - 4}`);
  const byModel = Object.entries(m.reduce<Record<string, number>>((a, r) => { const k = r.model ?? "—"; a[k] = (a[k] ?? 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const pct = Math.min(100, (countable / plan.requests) * 100);
  const first = !all.length;
  return (
    <>
      <PageHead title={`Welcome${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`} sub="Usage across your gateway this month." />
      {first && (
        <div className="card mb-8 !p-6"><p className="text-lg font-semibold">Get started in three steps</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3">
            {[["1", "Create an API key", "/dashboard/keys", (keys ?? 0) > 0], ["2", "Add a provider (optional)", "/dashboard/providers", (provs ?? 0) > 0], ["3", "Send a request in the Playground", "/dashboard/playground", false]].map(([n, t, h, done]) => (
              <li key={String(n)}><Link href={String(h)} className="flex items-center gap-3 rounded-xl border border-line bg-[#0b0c10] p-4 hover:border-[#383a47]"><span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-sm ${done ? "bg-emerald-500/20 text-emerald-300" : "bg-brand/15 text-brand-400"}`}>{done ? "✓" : n}</span><span className="text-[15px]">{t}</span></Link></li>
            ))}
          </ol></div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Requests this month" value={fmt(countable)} sub={`of ${fmt(plan.requests)} on ${plan.name}`} />
        <Stat label="Tokens" value={tokens >= 1e6 ? (tokens / 1e6).toFixed(2) + "M" : fmt(tokens)} sub="prompt + completion" />
        <Stat label="Estimated cost" value={`$${cost.toFixed(cost < 1 ? 4 : 2)}`} sub="from catalog prices" />
        <Stat label="Avg latency" value={avgLat ? `${fmt(avgLat)} ms` : "—"} sub={`${errors} errors · ${cached} cache hits`} />
      </div>
      <div className="card mt-4 !p-5"><div className="mb-3 flex items-center justify-between text-sm"><span className="text-[#8d8d99]">Plan usage</span><span>{pct.toFixed(1)}%</span></div><div className="h-2.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${pct > 90 ? "bg-rose-500" : "bg-gradient-to-r from-brand to-blue-500"}`} style={{ width: `${pct}%` }} /></div></div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.7fr_1fr]">
        <div className="card !p-5"><p className="mb-4 font-medium">Requests · last 14 days</p>
          <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full" role="img" aria-label="Requests per day">
            <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#06b6d4" stopOpacity=".35" /><stop offset="100%" stopColor="#06b6d4" stopOpacity="0" /></linearGradient></defs>
            {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2={W} y1={4 + i * ((H - 20) / 3)} y2={4 + i * ((H - 20) / 3)} stroke="#23242b" />)}
            <polygon points={`0,${H} ${pts.join(" ")} ${W},${H}`} fill="url(#g)" /><polyline points={pts.join(" ")} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" />
            {days.map((d, i) => (i % 2 === 0 ? <text key={d.key} x={i * step} y={H + 18} fill="#6b6b78" fontSize="11" textAnchor="middle">{d.label}</text> : null))}
            <text x="0" y="14" fill="#6b6b78" fontSize="11">{max}</text>
          </svg></div>
        <div className="card !p-5"><p className="mb-4 font-medium">Top models</p>{byModel.length ? <ul className="space-y-3">{byModel.map(([k, v]) => <li key={k}><div className="flex justify-between text-sm"><span className="font-mono">{k}</span><span className="text-[#8d8d99]">{v}</span></div><div className="mt-1.5 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-brand" style={{ width: `${(v / byModel[0][1]) * 100}%` }} /></div></li>)}</ul> : <p className="text-sm text-[#6b6b78]">No requests yet.</p>}</div>
      </div>
      <div className="mt-4"><div className="mb-3 flex items-center justify-between"><p className="font-medium">Recent requests</p><Link href="/dashboard/logs" className="text-sm text-brand-400 hover:underline">View all →</Link></div>
        {recent?.length ? <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full min-w-[560px] text-left text-sm"><tbody className="divide-y divide-line">{recent.map((r) => <tr key={r.id} className="bg-[#0d0e12]"><td className="px-4 py-3 text-[#8d8d99]">{new Date(r.created_at).toLocaleString()}</td><td className="px-4 py-3 font-mono">{r.model}</td><td className="px-4 py-3"><Status s={r.status} /></td><td className="px-4 py-3 text-[#8d8d99]">{r.latency_ms} ms</td><td className="px-4 py-3 text-right text-[#8d8d99]">${Number(r.cost_usd).toFixed(5)}</td></tr>)}</tbody></table></div> : <Empty>No requests yet. Try the <Link href="/dashboard/playground" className="text-brand-400 underline">Playground</Link>.</Empty>}</div>
    </>
  );
}
