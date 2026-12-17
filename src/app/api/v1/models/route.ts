import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog";
export const dynamic = "force-static";
export const GET = () => NextResponse.json({ object: "list", data: CATALOG.map((m) => ({ id: m.id, object: "model", owned_by: m.provider, context_window: m.context })) });
