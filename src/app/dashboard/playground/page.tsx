import { createClient } from "@/lib/supabase/server";
import { PageHead } from "../ui";
import { PlaygroundClient } from "./client";
export const metadata = { title: "Playground" };
export default async function Playground() {
  const db = await createClient();
  const [{ data: configs }, { data: guards }] = await Promise.all([db.from("routing_configs").select("id,name"), db.from("guardrails").select("id,name")]);
  return (<><PageHead title="Playground" sub="Send a real request through the gateway — guardrails, routing, caching, limits and logging all apply." /><PlaygroundClient configs={configs ?? []} guardrails={guards ?? []} /></>);
}
