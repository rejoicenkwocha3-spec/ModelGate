import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field, Empty } from "../ui";
import { createConfig, deleteRow } from "../actions";
export const metadata = { title: "Configs" };

export default async function Configs() {
  const db = await createClient();
  const { data } = await db.from("routing_configs").select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageHead title="Routing configs" sub="Control which models answer, in what order, with retries and caching. Attach a config to an API key." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>{data?.length ? <div className="space-y-3">{data.map((c) => (
          <div key={c.id} className="card !p-5"><div className="flex items-start justify-between gap-3"><div><p className="font-medium">{c.name}</p><p className="mt-1 text-sm text-[#8d8d99]"><span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">{c.strategy}</span> · {c.retries} retries{c.cache_enabled ? ` · cache ${c.cache_ttl_seconds}s` : ""}</p></div>
            <form action={deleteRow}><input type="hidden" name="table" value="routing_configs" /><input type="hidden" name="id" value={c.id} /><button className="text-sm text-rose-300 hover:underline">Delete</button></form></div>
            <ol className="mt-3 space-y-1.5">{(c.targets as { model: string; weight?: number }[]).map((t, i) => <li key={i} className="flex justify-between rounded-lg bg-[#0b0c10] px-3 py-2 font-mono text-sm"><span>{i + 1}. {t.model}</span>{c.strategy === "loadbalance" && <span className="text-[#8d8d99]">weight {t.weight}</span>}</li>)}</ol></div>))}</div> : <Empty>No configs yet. Without one, requests go to the model named in the request.</Empty>}</div>
        <div className="card"><p className="mb-4 font-medium">New config</p>
          <ActionForm action={createConfig} submit="Create config">
            <Field label="Name"><input name="name" required className="input" placeholder="resilient-chat" /></Field>
            <Field label="Strategy"><select name="strategy" className="input"><option value="single">Single target</option><option value="fallback">Fallback (paid)</option><option value="loadbalance">Load balance (Pro+)</option></select></Field>
            <Field label="Targets" hint="One per line: model or @provider/model. Add :weight for load balancing."><textarea name="targets" rows={4} required className="input font-mono text-sm" defaultValue={"gemini-2.5-pro\ngemini-2.5-flash"} /></Field>
            <div className="grid grid-cols-2 gap-3"><Field label="Retries"><input name="retries" type="number" min={0} max={5} defaultValue={1} className="input" /></Field><Field label="Cache TTL (s)"><input name="ttl" type="number" min={10} defaultValue={3600} className="input" /></Field></div>
            <label className="flex items-center gap-2.5 text-sm text-[#c4c4cc]"><input type="checkbox" name="cache" className="h-4 w-4 accent-cyan-400" /> Enable response caching (paid)</label>
          </ActionForm></div>
      </div>
    </>
  );
}
