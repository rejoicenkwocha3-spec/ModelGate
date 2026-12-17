"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/site/Icon";

const items = [["Overview", "/dashboard", "chart"], ["Playground", "/dashboard/playground", "play"], ["Logs", "/dashboard/logs", "list"], ["API keys", "/dashboard/keys", "key"], ["Providers", "/dashboard/providers", "cube"], ["Configs", "/dashboard/configs", "refresh"], ["Guardrails", "/dashboard/guardrails", "shield"], ["Prompts", "/dashboard/prompts", "prompt"], ["Billing", "/dashboard/billing", "card"], ["Settings", "/dashboard/settings", "settings"]];
export function DashNav({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  const active = (h: string) => (h === "/dashboard" ? path === h : path.startsWith(h));
  return (
    <nav className={mobile ? "flex gap-1 overflow-x-auto px-3 py-2" : "mt-4 space-y-0.5"}>
      {items.map(([l, h, i]) => (
        <Link key={h} href={h} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-[14.5px] transition ${active(h) ? "bg-white/10 text-white" : "text-[#a3a3a3] hover:bg-white/5 hover:text-white"}`}><Icon name={i} className="h-[18px] w-[18px]" />{l}</Link>
      ))}
    </nav>
  );
}
