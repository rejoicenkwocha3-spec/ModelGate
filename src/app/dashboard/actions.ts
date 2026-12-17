"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { encrypt, newApiKey } from "@/lib/crypto";
import { getPlan } from "@/lib/plans";
import { PROVIDERS } from "@/lib/catalog";

export type ActionState = { ok?: boolean; error?: string; secret?: string } | null;

async function ctx() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) throw new Error("Not signed in");
  return { db, user };
}
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => { const v = str(f, k); return v === "" ? null : Number(v); };

export async function createKey(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const name = str(f, "name"); if (!name) return { error: "Give the key a name." };
    const { data: profile } = await db.from("profiles").select("plan").eq("id", user.id).maybeSingle();
    const plan = getPlan(profile?.plan);
    const { count } = await db.from("api_keys").select("id", { count: "exact", head: true }).eq("revoked", false);
    if ((count ?? 0) >= plan.maxKeys) return { error: `The ${plan.name} plan allows ${plan.maxKeys} active keys. Revoke one or upgrade.` };
    const budget = num(f, "budget"), rate = num(f, "rate");
    if (budget !== null && (Number.isNaN(budget) || budget < 0)) return { error: "Budget must be a positive number." };
    const paid = plan.id !== "free" && plan.id !== "starter";
    if (budget && !paid) return { error: "Per-key budgets are available on Pro and Scale." };
    const k = newApiKey();
    const { error } = await db.from("api_keys").insert({ user_id: user.id, name, prefix: k.prefix, key_hash: k.hash, config_id: str(f, "config") || null, guardrail_id: str(f, "guardrail") || null, monthly_budget_usd: budget || null, rate_limit_per_min: rate && rate > 0 ? Math.floor(rate) : 60 });
    if (error) return { error: error.message };
    revalidatePath("/dashboard/keys");
    return { ok: true, secret: k.raw };
  } catch (e) { return { error: (e as Error).message }; }
}
export async function revokeKey(f: FormData) {
  const { db } = await ctx();
  await db.from("api_keys").update({ revoked: true }).eq("id", str(f, "id"));
  revalidatePath("/dashboard/keys");
}

export async function addProvider(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const provider = str(f, "provider"), key = str(f, "key"), base = str(f, "base_url");
    if (!PROVIDERS.some((p) => p.id === provider)) return { error: "Unknown provider." };
    if (key.length < 8) return { error: "Paste the provider API key." };
    if (provider === "custom" && !/^https:\/\//.test(base)) return { error: "Custom providers need an https:// base URL." };
    if (base && !/^https:\/\//.test(base)) return { error: "Base URL must start with https://" };
    const { error } = await db.from("provider_keys").insert({ user_id: user.id, provider, label: str(f, "label") || provider, base_url: base || null, encrypted_key: encrypt(key) });
    if (error) return { error: error.message };
    revalidatePath("/dashboard/providers");
    return { ok: true };
  } catch (e) { return { error: (e as Error).message.includes("ENCRYPTION_SECRET") ? "Server is missing ENCRYPTION_SECRET." : (e as Error).message }; }
}
export async function deleteRow(f: FormData) {
  const { db } = await ctx();
  const table = str(f, "table");
  if (!["provider_keys", "guardrails", "routing_configs", "prompts"].includes(table)) return;
  await db.from(table).delete().eq("id", str(f, "id"));
  revalidatePath("/dashboard", "layout");
}

export async function createGuardrail(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const name = str(f, "name"); if (!name) return { error: "Name is required." };
    const max = num(f, "max_input_chars");
    const rules = { pii_redact: f.get("pii_redact") === "on", block_injection: f.get("block_injection") === "on", blocked_terms: str(f, "blocked_terms").split(",").map((s) => s.trim()).filter(Boolean), ...(max ? { max_input_chars: max } : {}) };
    const { data: profile } = await db.from("profiles").select("plan").eq("id", user.id).maybeSingle();
    const { count } = await db.from("guardrails").select("id", { count: "exact", head: true });
    if (profile?.plan === "free" && (count ?? 0) >= 1) return { error: "Developer plan includes one guardrail policy. Upgrade for more." };
    if (profile?.plan === "free" && (rules.block_injection || rules.blocked_terms.length || rules.max_input_chars)) return { error: "Developer plan supports PII redaction only. Upgrade for custom policies." };
    const { error } = await db.from("guardrails").insert({ user_id: user.id, name, rules });
    if (error) return { error: error.message };
    revalidatePath("/dashboard/guardrails"); return { ok: true };
  } catch (e) { return { error: (e as Error).message }; }
}

export async function createConfig(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const name = str(f, "name"); if (!name) return { error: "Name is required." };
    const targets = str(f, "targets").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const [model, w] = l.split(":"); return { model: model.trim(), weight: w ? Number(w) : 1 }; });
    if (!targets.length) return { error: "Add at least one target model (one per line)." };
    if (targets.some((t) => Number.isNaN(t.weight) || t.weight <= 0)) return { error: "Weights must be positive numbers, e.g. gpt-4.1:70" };
    const strategy = str(f, "strategy");
    const { data: profile } = await db.from("profiles").select("plan").eq("id", user.id).maybeSingle();
    const free = profile?.plan === "free";
    if (free && (strategy !== "single" || f.get("cache") === "on")) return { error: "Fallback, load-balancing and caching need a paid plan." };
    if (!["single", "fallback", "loadbalance"].includes(strategy)) return { error: "Invalid strategy." };
    if (strategy === "loadbalance" && profile?.plan === "starter") return { error: "Load balancing is available on Pro and Scale." };
    const { error } = await db.from("routing_configs").insert({ user_id: user.id, name, strategy, targets, cache_enabled: f.get("cache") === "on", cache_ttl_seconds: num(f, "ttl") || 3600, retries: Math.min(5, Math.max(0, num(f, "retries") ?? 1)) });
    if (error) return { error: error.message };
    revalidatePath("/dashboard/configs"); return { ok: true };
  } catch (e) { return { error: (e as Error).message }; }
}

export async function createPrompt(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const name = str(f, "name"), template = str(f, "template");
    if (!name || !template) return { error: "Name and template are required." };
    const { data: p, error } = await db.from("prompts").insert({ user_id: user.id, name, description: str(f, "description") || null }).select("id").single();
    if (error) return { error: error.message };
    await db.from("prompt_versions").insert({ prompt_id: p.id, user_id: user.id, version: 1, template, model: str(f, "model") || "gemini-2.5-flash", note: "Initial version" });
    revalidatePath("/dashboard/prompts"); return { ok: true };
  } catch (e) { return { error: (e as Error).message }; }
}
export async function addPromptVersion(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const id = str(f, "prompt_id"), template = str(f, "template");
    if (!template) return { error: "Template is required." };
    const { data: last } = await db.from("prompt_versions").select("version").eq("prompt_id", id).order("version", { ascending: false }).limit(1);
    const { error } = await db.from("prompt_versions").insert({ prompt_id: id, user_id: user.id, version: (last?.[0]?.version ?? 0) + 1, template, model: str(f, "model") || "gemini-2.5-flash", note: str(f, "note") || null, params: { temperature: num(f, "temperature") ?? undefined } });
    if (error) return { error: error.message };
    revalidatePath(`/dashboard/prompts/${id}`); return { ok: true };
  } catch (e) { return { error: (e as Error).message }; }
}

export async function updateProfile(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    const { db, user } = await ctx();
    const { error } = await db.from("profiles").update({ full_name: str(f, "name"), company: str(f, "company") }).eq("id", user.id);
    if (error) return { error: error.message };
    revalidatePath("/dashboard", "layout"); return { ok: true };
  } catch (e) { return { error: (e as Error).message }; }
}
export async function markNotificationsRead() {
  const { db, user } = await ctx();
  await db.from("notifications").update({ read: true }).eq("user_id", user.id).eq("read", false);
  revalidatePath("/dashboard", "layout");
}
