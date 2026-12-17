import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field, Empty } from "../ui";
import { createKey, revokeKey } from "../actions";
import { getPlan } from "@/lib/plans";
export const metadata = { title: "API keys" };

export default async function Keys() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  const [{ data: keys }, { data: configs }, { data: guards }, { data: profile }] = await Promise.all([
    db.from("api_keys").select("*").order("created_at", { ascending: false }),
    db.from("routing_configs").select("id,name"), db.from("guardrails").select("id,name"), db.from("profiles").select("plan").eq("id", user!.id).maybeSingle(),
  ]);
  const plan = getPlan(profile?.plan); const active = (keys ?? []).filter((k) => !k.revoked).length;
  const cfg = Object.fromEntries((configs ?? []).map((c) => [c.id, c.name])), gd = Object.fromEntries((guards ?? []).map((c) => [c.id, c.name]));
  return (
    <>
      <PageHead title="API keys" sub={`Virtual keys your applications use to call the gateway. ${active} of ${plan.maxKeys} active on the ${plan.name} plan.`} />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>{keys?.length ? <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-[#0d0e12]">{keys.map((k) => (
          <div key={k.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-medium">{k.name} {k.revoked && <span className="ml-2 rounded-full bg-rose-500/10 px-2 py-0.5 text-xs text-rose-300">revoked</span>}</p>
              <p className="mt-1 font-mono text-sm text-[#8d8d99]">{k.prefix}••••••••</p>
              <p className="mt-1 text-xs text-[#6b6b78]">{k.config_id ? `Config: ${cfg[k.config_id] ?? "—"} · ` : ""}{k.guardrail_id ? `Policy: ${gd[k.guardrail_id] ?? "—"} · ` : ""}{k.rate_limit_per_min}/min{k.monthly_budget_usd ? ` · $${k.monthly_budget_usd} budget` : ""} · {k.last_used_at ? `last used ${new Date(k.last_used_at).toLocaleDateString()}` : "never used"}</p></div>
            {!k.revoked && <form action={revokeKey}><input type="hidden" name="id" value={k.id} /><button className="btn-outline btn-sm !border-rose-500/40 text-rose-300 hover:!bg-rose-500/10">Revoke</button></form>}
          </div>))}</div> : <Empty>No keys yet. Create your first key to call the gateway.</Empty>}</div>
        <div className="card"><p className="mb-4 font-medium">Create key</p>
          <ActionForm action={createKey} submit="Create key" success="Key created">
            <Field label="Name"><input name="name" required className="input" placeholder="production-web" /></Field>
            <Field label="Routing config"><select name="config" className="input"><option value="">None — use request model</option>{configs?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
            <Field label="Guardrail policy"><select name="guardrail" className="input"><option value="">None</option>{guards?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
            <div className="grid grid-cols-2 gap-3"><Field label="Rate limit / min"><input name="rate" type="number" min={1} defaultValue={60} className="input" /></Field><Field label="Monthly budget (USD)" hint="Pro & Scale"><input name="budget" type="number" min={0} step="0.01" className="input" /></Field></div>
          </ActionForm></div>
      </div>
      <p className="mt-6 text-sm text-[#6b6b78]">Use a key as <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono">Authorization: Bearer mg_…</code> against <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono">/api/v1/chat/completions</code>. See the <a className="text-brand-400 underline" href="/docs/quickstart">quickstart</a>.</p>
    </>
  );
}
