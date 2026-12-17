"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const shell = "w-full max-w-md rounded-2xl border border-line bg-[#0d0e12]/90 p-8 shadow-2xl backdrop-blur";
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard");
const origin = () => process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;

function Msg({ kind, children }: { kind: "error" | "ok"; children: React.ReactNode }) {
  return <p role={kind === "error" ? "alert" : "status"} className={`rounded-lg border px-3.5 py-2.5 text-sm ${kind === "error" ? "border-rose-500/30 bg-rose-500/10 text-rose-300" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"}`}>{children}</p>;
}

function LoginInner() {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(sp.get("error") ? "That link has expired or is invalid. Please sign in again." : "");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) { setErr(error.message); setBusy(false); return; }
    router.replace(safeNext(sp.get("next"))); router.refresh();
  }
  return (
    <form onSubmit={submit} className={`${shell} space-y-5`}>
      <div><h1 className="text-3xl font-semibold tracking-tight">Sign in</h1><p className="mt-1.5 text-[#a3a3a3]">Welcome back to ModelGate.</p></div>
      {err && <Msg kind="error">{err}</Msg>}
      <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required className="input" /></div>
      <div><div className="flex items-center justify-between"><label className="label" htmlFor="password">Password</label><Link href="/forgot-password" className="mb-1.5 text-sm text-brand-400 hover:underline">Forgot?</Link></div><input id="password" name="password" type="password" autoComplete="current-password" required className="input" /></div>
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
      <p className="text-center text-sm text-[#a3a3a3]">New to ModelGate? <Link href="/signup" className="text-white underline underline-offset-4">Get started</Link></p>
    </form>
  );
}
export const LoginForm = () => <Suspense><LoginInner /></Suspense>;

function SignupInner() {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [sent, setSent] = useState(false);
  const plan = sp.get("plan");
  const dest = plan ? `/dashboard/billing?plan=${encodeURIComponent(plan)}` : "/dashboard";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget); const password = String(f.get("password"));
    if (password.length < 8) { setErr("Password must be at least 8 characters."); setBusy(false); return; }
    const { data, error } = await createClient().auth.signUp({ email: String(f.get("email")), password, options: { data: { full_name: String(f.get("name")) }, emailRedirectTo: `${origin()}/auth/callback?next=${encodeURIComponent(dest)}` } });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.session) { router.replace(dest); router.refresh(); } else { setSent(true); setBusy(false); }
  }
  if (sent) return <div className={`${shell} text-center`}><h1 className="text-3xl font-semibold tracking-tight">Check your email</h1><p className="mt-3 text-[#a3a3a3]">We sent a confirmation link. Open it to activate your account and continue to the dashboard.</p><Link href="/login" className="btn-outline mt-7">Back to sign in</Link></div>;
  return (
    <form onSubmit={submit} className={`${shell} space-y-5`}>
      <div><h1 className="text-3xl font-semibold tracking-tight">Get started</h1><p className="mt-1.5 text-[#a3a3a3]">Create your free ModelGate account.</p></div>
      {err && <Msg kind="error">{err}</Msg>}
      <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required className="input" /></div>
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" required className="input" /></div>
      <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className="input" /><p className="mt-1.5 text-xs text-[#6b6b78]">At least 8 characters.</p></div>
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button>
      <p className="text-center text-xs text-[#6b6b78]">By continuing you agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
      <p className="text-center text-sm text-[#a3a3a3]">Already have an account? <Link href="/login" className="text-white underline underline-offset-4">Sign in</Link></p>
    </form>
  );
}
export const SignupForm = () => <Suspense><SignupInner /></Suspense>;

export function ForgotForm() {
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [ok, setOk] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${origin()}/auth/callback?next=/reset-password` });
    setBusy(false); if (error) setErr(error.message); else setOk(true);
  }
  return (
    <form onSubmit={submit} className={`${shell} space-y-5`}>
      <div><h1 className="text-3xl font-semibold tracking-tight">Reset password</h1><p className="mt-1.5 text-[#a3a3a3]">We’ll email you a link to choose a new one.</p></div>
      {err && <Msg kind="error">{err}</Msg>}{ok && <Msg kind="ok">If an account exists for that email, a reset link is on its way.</Msg>}
      <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" /></div>
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Sending…" : "Send reset link"}</button>
      <p className="text-center text-sm"><Link href="/login" className="text-[#a3a3a3] hover:text-white">← Back to sign in</Link></p>
    </form>
  );
}

export function ResetForm() {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget); const p = String(f.get("password"));
    if (p !== String(f.get("confirm"))) { setErr("Passwords don’t match."); setBusy(false); return; }
    const { error } = await createClient().auth.updateUser({ password: p });
    if (error) { setErr(error.message); setBusy(false); return; }
    router.replace("/dashboard"); router.refresh();
  }
  return (
    <form onSubmit={submit} className={`${shell} space-y-5`}>
      <div><h1 className="text-3xl font-semibold tracking-tight">Choose a new password</h1></div>
      {err && <Msg kind="error">{err}</Msg>}
      <div><label className="label" htmlFor="password">New password</label><input id="password" name="password" type="password" minLength={8} required className="input" /></div>
      <div><label className="label" htmlFor="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" minLength={8} required className="input" /></div>
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Saving…" : "Update password"}</button>
    </form>
  );
}
