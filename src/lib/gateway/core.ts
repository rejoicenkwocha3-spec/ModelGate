import type { SupabaseClient } from "@supabase/supabase-js";
import { createHash, randomUUID } from "node:crypto";
import { applyGuardrails, type GuardrailRules, type Message } from "../guardrails";
import { costFor, parseModel } from "../catalog";
import { decrypt } from "../crypto";
import { getPlan } from "../plans";
import { callProvider, ProviderError, type ChatParams } from "./providers";

export type ChatRequest = { model?: string; messages: Message[] } & ChatParams & { stream?: boolean };
export type Target = { provider?: string; model: string; weight?: number };
export type GatewayCtx = {
  db: SupabaseClient; userId: string; source: "api" | "playground"; apiKeyId?: string;
  configId?: string | null; guardrailId?: string | null; budgetUsd?: number | null; rateLimitPerMin?: number | null;
};
export class GatewayError extends Error {
  constructor(message: string, public status: number, public code: string) { super(message); }
}

const defaultModel = () => process.env.GEMINI_DEFAULT_MODEL || "gemini-2.5-flash";

async function providerKey(ctx: GatewayCtx, provider: string) {
  const { data } = await ctx.db.from("provider_keys").select("encrypted_key, base_url").eq("user_id", ctx.userId).eq("provider", provider).order("created_at", { ascending: false }).limit(1);
  if (data?.[0]) return { apiKey: decrypt(data[0].encrypted_key), baseUrl: data[0].base_url as string | null };
  if (provider === "gemini" && process.env.GEMINI_API_KEY) return { apiKey: process.env.GEMINI_API_KEY, baseUrl: null };
  throw new GatewayError(`No ${provider} credential found. Add one under Dashboard → Providers.`, 400, "provider_key_missing");
}

function pickTargets(strategy: string, targets: Target[]) {
  if (strategy === "loadbalance" && targets.length > 1) {
    const total = targets.reduce((n, t) => n + (t.weight ?? 1), 0);
    let r = Math.random() * total;
    const first = targets.find((t) => (r -= t.weight ?? 1) < 0) ?? targets[0];
    return [first, ...targets.filter((t) => t !== first)]; // others act as fallbacks
  }
  return strategy === "single" ? targets.slice(0, 1) : targets;
}

export async function runChat(ctx: GatewayCtx, req: ChatRequest) {
  const started = Date.now();
  const { db, userId } = ctx;
  const messages = (req.messages ?? []).map((m) => ({ role: String(m.role), content: typeof m.content === "string" ? m.content : JSON.stringify(m.content) }));
  if (!messages.length) throw new GatewayError("`messages` must be a non-empty array.", 400, "invalid_request");

  const { data: profile } = await db.from("profiles").select("plan").eq("id", userId).maybeSingle();
  const plan = getPlan(profile?.plan);

  const log = async (row: Record<string, unknown>) => {
    await db.from("request_logs").insert({ user_id: userId, api_key_id: ctx.apiKeyId ?? null, source: ctx.source, latency_ms: Date.now() - started, ...row });
  };

  // 1. plan limit (deterministic count of this month's requests)
  const { data: used } = await db.rpc("monthly_request_count", { uid: userId });
  if ((used as number) >= plan.requests)
    throw new GatewayError(`Monthly limit of ${plan.requests.toLocaleString()} requests reached for the ${plan.name} plan. Upgrade in Dashboard → Billing.`, 429, "plan_limit_reached");

  // 2. per-key rate limit and budget
  if (ctx.apiKeyId) {
    const since = new Date(Date.now() - 60_000).toISOString();
    const { count } = await db.from("request_logs").select("id", { count: "exact", head: true }).eq("api_key_id", ctx.apiKeyId).gte("created_at", since);
    if (ctx.rateLimitPerMin && (count ?? 0) >= ctx.rateLimitPerMin) throw new GatewayError("Rate limit exceeded for this API key.", 429, "rate_limited");
    if (ctx.budgetUsd) {
      const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
      const { data: rows } = await db.from("request_logs").select("cost_usd").eq("api_key_id", ctx.apiKeyId).gte("created_at", month.toISOString());
      const spent = (rows ?? []).reduce((n, r: any) => n + Number(r.cost_usd), 0);
      if (spent >= ctx.budgetUsd) throw new GatewayError(`Monthly budget of $${ctx.budgetUsd} reached for this API key.`, 402, "budget_exceeded");
    }
  }

  // 3. guardrails
  let rules: GuardrailRules | null = null;
  if (ctx.guardrailId) { const { data } = await db.from("guardrails").select("rules").eq("id", ctx.guardrailId).maybeSingle(); rules = data?.rules ?? null; }
  const guard = applyGuardrails(messages, rules);
  if (guard.blocked) {
    await log({ status: "blocked", http_status: 400, model: req.model, guardrail_flags: guard.flags, request: { messages: guard.messages }, error: guard.blocked });
    throw new GatewayError(guard.blocked, 400, "guardrail_blocked");
  }

  // 4. routing
  let strategy = "single", targets: Target[] = [{ model: req.model || defaultModel() }], cacheOn = false, ttl = 3600, retries = 1;
  if (ctx.configId) {
    const { data: cfg } = await db.from("routing_configs").select("*").eq("id", ctx.configId).maybeSingle();
    if (cfg?.targets?.length) { strategy = cfg.strategy; targets = cfg.targets; cacheOn = cfg.cache_enabled; ttl = cfg.cache_ttl_seconds; retries = cfg.retries; }
  } else if (req.model) targets = [{ model: req.model }];
  const params: ChatParams = { temperature: req.temperature, max_tokens: req.max_tokens, top_p: req.top_p };

  // 5. cache (plans above Developer)
  const cacheHash = createHash("sha256").update(JSON.stringify({ targets, messages: guard.messages, params })).digest("hex");
  if (cacheOn && plan.id !== "free") {
    const { data: hit } = await db.from("cache_entries").select("response, expires_at").eq("user_id", userId).eq("hash", cacheHash).maybeSingle();
    if (hit && new Date(hit.expires_at) > new Date()) {
      await log({ status: "success", http_status: 200, cached: true, model: hit.response.model, provider: hit.response.modelgate?.provider, guardrail_flags: guard.flags, request: { messages: guard.messages }, response: { text: hit.response.choices?.[0]?.message?.content } });
      return { ...hit.response, modelgate: { ...hit.response.modelgate, cached: true } };
    }
  }

  // 6. execute with retries + fallback
  const ordered = pickTargets(strategy, targets);
  let lastErr: unknown;
  for (const t of ordered) {
    const parsed = t.provider ? { provider: t.provider, model: t.model } : parseModel(t.model);
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const key = await providerKey(ctx, parsed.provider);
        const r = await callProvider(parsed.provider, key, parsed.model, guard.messages, params);
        const cost = costFor(parsed.model, r.promptTokens, r.completionTokens);
        const response = {
          id: "mg-" + randomUUID(), object: "chat.completion", created: Math.floor(Date.now() / 1000), model: parsed.model,
          choices: [{ index: 0, message: { role: "assistant", content: r.text }, finish_reason: "stop" }],
          usage: { prompt_tokens: r.promptTokens, completion_tokens: r.completionTokens, total_tokens: r.promptTokens + r.completionTokens },
          modelgate: { provider: parsed.provider, cost_usd: cost, latency_ms: Date.now() - started, cached: false, guardrail_flags: guard.flags },
        };
        await log({ status: "success", http_status: 200, provider: parsed.provider, model: parsed.model, prompt_tokens: r.promptTokens, completion_tokens: r.completionTokens, cost_usd: cost, guardrail_flags: guard.flags, request: { messages: guard.messages, ...params }, response: { text: r.text } });
        if (cacheOn && plan.id !== "free")
          await db.from("cache_entries").upsert({ user_id: userId, hash: cacheHash, response, expires_at: new Date(Date.now() + ttl * 1000).toISOString() });
        return response;
      } catch (e) {
        lastErr = e;
        if (e instanceof GatewayError) break; // config problem → try next target
        if (e instanceof ProviderError && !e.retryable) break;
      }
    }
  }
  const msg = lastErr instanceof Error ? lastErr.message : "All targets failed";
  await log({ status: "error", http_status: 502, model: targets[0]?.model, guardrail_flags: guard.flags, request: { messages: guard.messages }, error: msg });
  if (lastErr instanceof GatewayError) throw lastErr;
  throw new GatewayError(msg, lastErr instanceof ProviderError ? lastErr.status : 502, "upstream_error");
}
