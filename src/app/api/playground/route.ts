import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { GatewayError, runChat } from "@/lib/gateway/core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return NextResponse.json({ error: { message: "Not signed in" } }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body?.messages) return NextResponse.json({ error: { message: "messages required" } }, { status: 400 });
  try {
    const result = await runChat({ db, userId: user.id, source: "playground", configId: body.configId || null, guardrailId: body.guardrailId || null }, body);
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof GatewayError) return NextResponse.json({ error: { message: e.message, code: e.code } }, { status: e.status });
    return NextResponse.json({ error: { message: "Internal error" } }, { status: 500 });
  }
}
