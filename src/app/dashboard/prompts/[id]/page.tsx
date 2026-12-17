import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead } from "../../ui";
import { deleteRow } from "../../actions";
import { PromptRunner } from "./runner";
export const metadata = { title: "Prompt" };

export default async function PromptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const db = await createClient();
  const { data: prompt } = await db.from("prompts").select("*").eq("id", id).maybeSingle();
  if (!prompt) notFound();
  const { data: versions } = await db.from("prompt_versions").select("*").eq("prompt_id", id).order("version", { ascending: false });
  return (
    <>
      <Link href="/dashboard/prompts" className="mb-4 inline-block text-sm text-[#8d8d99] hover:text-white">← All prompts</Link>
      <PageHead title={prompt.name} sub={prompt.description ?? undefined}>
        <form action={deleteRow}><input type="hidden" name="table" value="prompts" /><input type="hidden" name="id" value={id} /><button className="btn-outline btn-sm !border-rose-500/40 text-rose-300">Delete prompt</button></form>
      </PageHead>
      <PromptRunner promptId={id} versions={(versions ?? []).map((v) => ({ id: v.id, version: v.version, template: v.template, model: v.model, note: v.note }))} />
    </>
  );
}
