import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sha256 } from "@/lib/crypto";
import { GatewayError, runChat } from "@/lib/gateway/core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const err = (status: number, message: string, code: string) =>
  NextResponse.json({ error: { message, type: code, code } }, { status });

export async function POST(req: Request) {
  const db = createAdminClient();
  if (!db) return err(503, "Gateway is not configured: SUPABASE_SERVICE_ROLE_KEY is missing on the server.", "server_not_configured");
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "") || req.headers.get("x-modelgate-api-key") || "";
  if (!token.startsWith("mg_")) return err(401, "Missing or malformed API key. Send `Authorization: Bearer mg_...`.", "invalid_api_key");
  const { data: key } = await db.from("api_keys").select("*").eq("key_hash", sha256(token)).eq("revoked", false).maybeSingle();
  if (!key) return err(401, "Invalid or revoked API key.", "invalid_api_key");
  let body: any;
  try { body = await req.json(); } catch { return err(400, "Body must be valid JSON.", "invalid_request"); }
  db.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", key.id).then(() => {});
  try {
    const result = await runChat({ db, userId: key.user_id, source: "api", apiKeyId: key.id, configId: key.config_id, guardrailId: key.guardrail_id, budgetUsd: key.monthly_budget_usd, rateLimitPerMin: key.rate_limit_per_min }, body);
    if (body.stream) {
      // Non-incremental SSE: the full completion is delivered as a single chunk, then [DONE].
      const chunk = { id: result.id, object: "chat.completion.chunk", created: result.created, model: result.model, choices: [{ index: 0, delta: { role: "assistant", content: result.choices[0].message.content }, finish_reason: "stop" }] };
      return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, { headers: { "content-type": "text/event-stream", "cache-control": "no-cache" } });
    }
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof GatewayError) return err(e.status, e.message, e.code);
    return err(500, "Internal gateway error.", "internal_error");
  }
}
