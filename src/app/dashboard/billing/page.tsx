import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PLANS, getPlan } from "@/lib/plans";
import { PageHead, Stat } from "../ui";
export const metadata = { title: "Billing" };

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const sp = await searchParams; const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  const { data: profile } = await db.from("profiles").select("plan,plan_updated_at,email").eq("id", user!.id).maybeSingle();
  const { data: used } = await db.rpc("monthly_request_count", { uid: user!.id });
  const plan = getPlan(profile?.plan);
  const checkout = (link?: string) => { if (!link) return undefined; const u = new URL(link); u.searchParams.set("client_reference_id", user!.id); if (user!.email) u.searchParams.set("prefilled_email", user!.email); return u.toString(); };
  const pct = Math.min(100, (Number(used ?? 0) / plan.requests) * 100);
  return (
    <>
      <PageHead title="Billing & subscription" sub="Plans are activated automatically once Stripe confirms your payment." />
      {sp.paid && <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">Thanks! We’re waiting for Stripe to confirm your payment. Your plan updates automatically as soon as it does — refresh in a moment. A redirect alone never upgrades an account.</div>}
      <div className="grid gap-4 sm:grid-cols-3"><Stat label="Current plan" value={plan.name} sub={plan.price ? `$${plan.price} / month` : "Free"} /><Stat label="Requests this month" value={Number(used ?? 0).toLocaleString()} sub={`of ${plan.requests.toLocaleString()}`} /><Stat label="Active since" value={profile?.plan_updated_at ? new Date(profile.plan_updated_at).toLocaleDateString() : "—"} /></div>
      <div className="card mt-4 !p-5"><div className="h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-brand to-blue-500" style={{ width: `${pct}%` }} /></div></div>
      <h2 className="mb-4 mt-10 text-xl font-semibold">Choose a plan</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => { const cur = p.id === plan.id; const href = checkout(p.link); return (
          <div key={p.id} className={`card flex flex-col !p-6 ${sp.plan === p.id ? "border-brand/60" : ""} ${cur ? "bg-brand/[.06]" : ""}`}>
            <div className="flex items-center justify-between"><h3 className="text-lg font-semibold">{p.name}</h3>{cur && <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs text-brand-400">Current</span>}</div>
            <p className="mt-3 text-4xl font-semibold">${p.price}<span className="text-base font-normal text-[#8d8d99]"> /mo</span></p>
            <ul className="mt-4 flex-1 space-y-1.5 text-sm text-[#b4b4be]">{p.features.slice(0, 5).map((f) => <li key={f}>• {f}</li>)}</ul>
            {cur ? <button disabled className="btn-outline mt-5 opacity-60">Active</button> : p.price === 0 ? <p className="mt-5 text-center text-sm text-[#6b6b78]">Cancel your paid plan via Stripe</p> : href ? <a href={href} className="btn-primary mt-5">Upgrade to {p.name}</a> : <button disabled className="btn-outline mt-5 opacity-60">Link not configured</button>}
          </div>); })}
      </div>
      <div className="card mt-8 !p-6 text-sm text-[#a3a3a3]"><p className="font-medium text-white">How verification works</p><p className="mt-2">Checkout opens in Stripe with your account id attached. When Stripe sends a signed <code className="rounded bg-white/10 px-1.5 font-mono">checkout.session.completed</code> event to our webhook, your plan is upgraded and a notification is created. Need help? <Link href="/contact" className="text-brand-400 underline">Contact us</Link>.</p></div>
    </>
  );
}
