import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field, Empty } from "../ui";
import { createGuardrail, deleteRow } from "../actions";
import type { GuardrailRules } from "@/lib/guardrails";
export const metadata = { title: "Guardrails" };

export default async function Guardrails() {
  const db = await createClient();
  const { data } = await db.from("guardrails").select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageHead title="Guardrails" sub="Policies evaluated on every request before it reaches a model. Attach a policy to an API key." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>{data?.length ? <div className="space-y-3">{data.map((g) => { const r = g.rules as GuardrailRules; return (
          <div key={g.id} className="card !p-5"><div className="flex items-start justify-between gap-3"><p className="font-medium">{g.name}</p><form action={deleteRow}><input type="hidden" name="table" value="guardrails" /><input type="hidden" name="id" value={g.id} /><button className="text-sm text-rose-300 hover:underline">Delete</button></form></div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">{r.pii_redact && <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">PII redaction</span>}{r.block_injection && <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-300">Injection blocking</span>}{!!r.blocked_terms?.length && <span className="rounded-full bg-sky-500/10 px-2.5 py-1 text-sky-300">{r.blocked_terms.length} banned terms</span>}{r.max_input_chars && <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-violet-300">max {r.max_input_chars} chars</span>}</div></div>); })}</div> : <Empty>No policies yet.</Empty>}</div>
        <div className="card"><p className="mb-4 font-medium">New policy</p>
          <ActionForm action={createGuardrail} submit="Create policy">
            <Field label="Name"><input name="name" required className="input" placeholder="customer-data" /></Field>
            <label className="flex items-center gap-2.5 text-sm text-[#c4c4cc]"><input type="checkbox" name="pii_redact" defaultChecked className="h-4 w-4 accent-cyan-400" /> Redact PII (emails, phones, IDs, IPs, cards)</label>
            <label className="flex items-center gap-2.5 text-sm text-[#c4c4cc]"><input type="checkbox" name="block_injection" className="h-4 w-4 accent-cyan-400" /> Block prompt-injection phrases (paid)</label>
            <Field label="Banned terms" hint="Comma-separated. Paid plans."><input name="blocked_terms" className="input" placeholder="internal-codename, confidential" /></Field>
            <Field label="Max input characters" hint="Paid plans."><input name="max_input_chars" type="number" min={1} className="input" /></Field>
          </ActionForm></div>
      </div>
    </>
  );
}
