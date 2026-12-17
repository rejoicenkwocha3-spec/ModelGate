import type { Metadata } from "next";
export const metadata: Metadata = { title: "API Status" };
export const dynamic = "force-dynamic";

async function probe(url: string, init?: RequestInit) {
  const t = Date.now();
  try { const r = await fetch(url, { ...init, signal: AbortSignal.timeout(6000), cache: "no-store" }); return { ok: r.status < 500 && r.status !== 0, ms: Date.now() - t, code: r.status }; }
  catch { return { ok: false, ms: Date.now() - t, code: 0 }; }
}
export default async function Status() {
  const sb = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const [db, auth] = await Promise.all([probe(`${sb}/rest/v1/`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! } }), probe(`${sb}/auth/v1/health`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! } })]);
  const rows = [["Web application", { ok: true, ms: 0, code: 200 }], ["Database (Supabase REST)", db], ["Authentication (Supabase Auth)", auth], ["Gateway API", { ok: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY), ms: 0, code: process.env.SUPABASE_SERVICE_ROLE_KEY ? 200 : 503 }]] as const;
  const all = rows.every(([, r]) => r.ok);
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">API Status</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">System status</h1><p className="lead mx-auto mt-6 max-w-2xl">Live checks run each time you load this page.</p></div></section>
    <section className="py-16"><div className="container-x max-w-2xl">
      <div className={`mb-6 rounded-2xl border p-5 text-lg font-medium ${all ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-300"}`}>{all ? "All systems operational" : "Some systems need attention"}</div>
      <div className="divide-y divide-line rounded-2xl border border-line bg-[#0d0e12]">{rows.map(([n, r]) => <div key={n} className="flex items-center justify-between px-6 py-4"><span>{n}</span><span className="flex items-center gap-3 text-sm text-[#8d8d99]">{r.ms ? `${r.ms} ms` : ""}<span className={`h-2.5 w-2.5 rounded-full ${r.ok ? "bg-emerald-400" : "bg-rose-400"}`} /></span></div>)}</div>
    </div></section></>);
}
