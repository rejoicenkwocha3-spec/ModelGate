"use client";
import { useActionState, useEffect, useRef } from "react";
import type { ActionState } from "./actions";

export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-1.5 max-w-2xl text-[#a3a3a3]">{sub}</p>}</div>{children}</div>;
}
export function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return <div className="card !p-5"><p className="text-sm text-[#8d8d99]">{label}</p><p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>{sub && <p className="mt-1 text-xs text-[#6b6b78]">{sub}</p>}</div>;
}
export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-dashed border-line p-10 text-center text-[#8d8d99]">{children}</div>;
}
/** Form wrapper wired to a server action with inline error/success feedback. */
export function ActionForm({ action, children, submit = "Save", success = "Saved", className = "", reset = true }: { action: (s: ActionState, f: FormData) => Promise<ActionState>; children: React.ReactNode; submit?: string; success?: string; className?: string; reset?: boolean }) {
  const [state, run, pending] = useActionState(async (s: ActionState, f: FormData) => { const r = await action(s, f); return r; }, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.ok && reset) ref.current?.reset(); }, [state, reset]);
  return (
    <form ref={ref} action={run} className={`space-y-4 ${className}`}>
      {children}
      {state?.error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300">{state.error}</p>}
      {state?.ok && !state.secret && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-300">{success}</p>}
      {state?.secret && <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4"><p className="text-sm font-medium text-amber-200">Copy your key now — it won’t be shown again.</p><code className="mt-2 block break-all rounded bg-black/40 p-3 font-mono text-sm text-white">{state.secret}</code></div>}
      <button disabled={pending} className="btn-primary btn-sm disabled:opacity-60">{pending ? "Working…" : submit}</button>
    </form>
  );
}
export const Field = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => <div><label className="label">{label}</label>{children}{hint && <p className="mt-1.5 text-xs text-[#6b6b78]">{hint}</p>}</div>;
