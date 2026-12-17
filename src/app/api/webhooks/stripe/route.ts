import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyStripeSignature } from "@/lib/crypto";
import { planByAmount } from "@/lib/plans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Verified payment confirmation. A redirect back from Stripe is NEVER trusted;
 * the plan is upgraded only when Stripe sends a correctly signed checkout.session.completed event.
 * Payment Links are opened with ?client_reference_id=<user id>, which Stripe echoes back here.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const db = createAdminClient();
  if (!secret || !db) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const payload = await req.text();
  if (!verifyStripeSignature(payload, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  const event = JSON.parse(payload);
  if (event.type !== "checkout.session.completed") return NextResponse.json({ received: true });
  const s = event.data.object;
  if (s.payment_status !== "paid") return NextResponse.json({ received: true, note: "not paid" });
  const plan = planByAmount(s.amount_total);
  const email: string | undefined = s.customer_details?.email ?? s.customer_email ?? undefined;
  let userId: string | undefined = s.client_reference_id ?? undefined;
  if (!userId && email) { const { data } = await db.from("profiles").select("id").ilike("email", email).maybeSingle(); userId = data?.id; }
  const { error: dup } = await db.from("payment_events").insert({ stripe_event_id: event.id, user_id: userId ?? null, email, amount_cents: s.amount_total, plan: plan?.id ?? null });
  if (dup) return NextResponse.json({ received: true, duplicate: true });
  if (userId && plan) {
    await db.from("profiles").update({ plan: plan.id, plan_updated_at: new Date().toISOString(), stripe_customer_id: s.customer ?? null }).eq("id", userId);
    await db.from("notifications").insert({ user_id: userId, title: `Plan upgraded to ${plan.name}`, body: "Your payment was confirmed. New limits are active immediately." });
  }
  return NextResponse.json({ received: true, upgraded: Boolean(userId && plan) });
}
