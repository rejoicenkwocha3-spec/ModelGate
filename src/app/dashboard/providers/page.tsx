import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field, Empty } from "../ui";
import { addProvider, deleteRow } from "../actions";
import { PROVIDERS } from "@/lib/catalog";
export const metadata = { title: "Providers" };

export default async function Providers() {
  const db = await createClient();
  const { data } = await db.from("provider_keys").select("id,provider,label,base_url,created_at").order("created_at", { ascending: false });
  return (
    <>
      <PageHead title="Providers" sub="Credentials for the model providers ModelGate calls on your behalf. Keys are encrypted at rest and never shown again." />
      <div className="mb-6 rounded-xl border border-brand/20 bg-brand/5 p-4 text-sm text-[#c4c4cc]">Gemini models work out of the box on the platform key when it is enabled. Add your own key to use your own account, or to use OpenAI, Anthropic, Mistral, Groq or a custom endpoint.</div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>{data?.length ? <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-[#0d0e12]">{data.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-3 p-4"><div><p className="font-medium">{p.label} <span className="ml-1 font-mono text-xs text-[#6b6b78]">{p.provider}</span></p><p className="mt-0.5 font-mono text-sm text-[#8d8d99]">••••••••••••{p.base_url ? ` · ${p.base_url}` : ""}</p></div>
            <form action={deleteRow}><input type="hidden" name="table" value="provider_keys" /><input type="hidden" name="id" value={p.id} /><button className="btn-outline btn-sm !border-rose-500/40 text-rose-300 hover:!bg-rose-500/10">Remove</button></form></div>))}</div> : <Empty>No provider credentials added.</Empty>}</div>
        <div className="card"><p className="mb-4 font-medium">Add provider key</p>
          <ActionForm action={addProvider} submit="Encrypt & save">
            <Field label="Provider"><select name="provider" className="input">{PROVIDERS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
            <Field label="Label"><input name="label" className="input" placeholder="Production account" /></Field>
            <Field label="API key"><input name="key" type="password" required autoComplete="off" className="input" /></Field>
            <Field label="Base URL" hint="Required for custom providers; optional otherwise. Must be https."><input name="base_url" className="input" placeholder="https://…/v1" /></Field>
          </ActionForm></div>
      </div>
    </>
  );
}
