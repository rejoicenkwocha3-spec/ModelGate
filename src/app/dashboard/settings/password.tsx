"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function PasswordForm() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); const p = String(f.get("password"));
    if (p !== String(f.get("confirm"))) return setMsg({ ok: false, t: "Passwords don’t match." });
    setBusy(true); const { error } = await createClient().auth.updateUser({ password: p }); setBusy(false);
    if (error) setMsg({ ok: false, t: error.message }); else { setMsg({ ok: true, t: "Password updated." }); form.reset(); }
  }
  return (<form onSubmit={submit} className="space-y-4"><div><label className="label">New password</label><input name="password" type="password" minLength={8} required className="input" /></div><div><label className="label">Confirm</label><input name="confirm" type="password" minLength={8} required className="input" /></div>
    {msg && <p role={msg.ok ? "status" : "alert"} className={`rounded-lg border px-3.5 py-2.5 text-sm ${msg.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-rose-500/30 bg-rose-500/10 text-rose-300"}`}>{msg.t}</p>}
    <button disabled={busy} className="btn-primary btn-sm disabled:opacity-60">{busy ? "Updating…" : "Update password"}</button></form>);
}
