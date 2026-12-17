"use client";
import { useMemo, useState } from "react";
import { ActionForm, Field } from "../../ui";
import { addPromptVersion } from "../../actions";
import { CATALOG } from "@/lib/catalog";

type V = { id: string; version: number; template: string; model: string; note: string | null };
export function PromptRunner({ promptId, versions }: { promptId: string; versions: V[] }) {
  const [sel, setSel] = useState(versions[0]?.version); const v = versions.find((x) => x.version === sel) ?? versions[0];
  const vars = useMemo(() => [...new Set([...(v?.template.matchAll(/{{\s*(\w+)\s*}}/g) ?? [])].map((m) => m[1]))], [v]);
  const [vals, setVals] = useState<Record<string, string>>({}); const [out, setOut] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const rendered = v?.template.replace(/{{\s*(\w+)\s*}}/g, (_, k) => vals[k] ?? "") ?? "";
  async function run() {
    setBusy(true); setErr(""); setOut("");
    const r = await fetch("/api/playground", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ model: v.model, messages: [{ role: "user", content: rendered }] }) });
    const j = await r.json(); setBusy(false);
    if (j.error) setErr(j.error.message); else setOut(j.choices?.[0]?.message?.content ?? "");
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="card"><div className="mb-4 flex flex-wrap items-center gap-2"><p className="mr-2 font-medium">Versions</p>{versions.map((x) => <button key={x.id} onClick={() => setSel(x.version)} className={`rounded-full border px-3 py-1 font-mono text-sm ${x.version === v?.version ? "border-brand/50 bg-brand/10" : "border-line text-[#a3a3a3]"}`}>v{x.version}</button>)}</div>
          {v && <><pre className="whitespace-pre-wrap rounded-lg bg-black/40 p-3 font-mono text-sm leading-6">{v.template}</pre><p className="mt-2 text-xs text-[#6b6b78]">{v.model}{v.note ? ` · ${v.note}` : ""}</p></>}</div>
        <div className="card"><p className="mb-4 font-medium">New version</p>
          <ActionForm action={addPromptVersion} submit="Save new version" success="Version saved — refresh to see it">
            <input type="hidden" name="prompt_id" value={promptId} />
            <Field label="Template"><textarea name="template" rows={5} required defaultValue={v?.template} className="input font-mono text-sm" /></Field>
            <div className="grid grid-cols-2 gap-3"><Field label="Model"><select name="model" defaultValue={v?.model} className="input">{CATALOG.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></Field><Field label="Note"><input name="note" className="input" /></Field></div>
          </ActionForm></div>
      </div>
      <div className="card h-fit"><p className="mb-4 font-medium">Run v{v?.version}</p>
        {vars.map((k) => <Field key={k} label={k}><textarea rows={2} className="input" value={vals[k] ?? ""} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} /></Field>)}
        <button onClick={run} disabled={busy} className="btn-primary btn-sm mt-4 disabled:opacity-60">{busy ? "Running…" : "Run prompt"}</button>
        {err && <p role="alert" className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{err}</p>}
        {out && <div className="mt-5 border-t border-line pt-4"><p className="mb-2 text-sm text-[#8d8d99]">Output</p><p className="whitespace-pre-wrap leading-7">{out}</p></div>}</div>
    </div>
  );
}
