import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead, ActionForm, Field, Empty } from "../ui";
import { createPrompt } from "../actions";
import { CATALOG } from "@/lib/catalog";
export const metadata = { title: "Prompts" };

export default async function Prompts() {
  const db = await createClient();
  const { data } = await db.from("prompts").select("id,name,description,created_at,prompt_versions(version)").order("created_at", { ascending: false });
  return (
    <>
      <PageHead title="Prompt Studio" sub="Version prompts, fill variables and run them through the gateway." />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>{data?.length ? <div className="space-y-3">{data.map((p) => (
          <Link key={p.id} href={`/dashboard/prompts/${p.id}`} className="card card-hover block !p-5"><div className="flex justify-between"><p className="font-medium">{p.name}</p><span className="font-mono text-xs text-[#8d8d99]">{(p.prompt_versions as unknown[])?.length ?? 0} versions</span></div>{p.description && <p className="mt-1 text-sm text-[#8d8d99]">{p.description}</p>}</Link>))}</div> : <Empty>No prompts yet. Create your first template.</Empty>}</div>
        <div className="card"><p className="mb-4 font-medium">New prompt</p>
          <ActionForm action={createPrompt} submit="Create prompt">
            <Field label="Name"><input name="name" required className="input" placeholder="support-summary" /></Field>
            <Field label="Description"><input name="description" className="input" /></Field>
            <Field label="Model"><select name="model" className="input">{CATALOG.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></Field>
            <Field label="Template" hint="Use {{variables}} for inputs."><textarea name="template" rows={5} required className="input font-mono text-sm" defaultValue={"Summarise the following ticket in {{tone}} tone:\n\n{{ticket}}"} /></Field>
          </ActionForm></div>
      </div>
    </>
  );
}
