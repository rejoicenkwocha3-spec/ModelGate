import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPlan } from "@/lib/plans";
import { Logo } from "@/components/site/Logo";
import { DashNav } from "./nav";
import { Icon } from "@/components/site/Icon";

export const dynamic = "force-dynamic";
export const metadata = { title: { default: "Dashboard", template: "%s · ModelGate" }, robots: { index: false } };

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  const [{ data: profile }, { count: unread }] = await Promise.all([
    db.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    db.from("notifications").select("id", { count: "exact", head: true }).eq("read", false),
  ]);
  const plan = getPlan(profile?.plan);
  return (
    <div className="min-h-screen bg-[#07080a] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="hidden border-r border-line bg-[#0a0b0e] lg:block"><div className="sticky top-0 flex h-screen flex-col p-4"><div className="px-2 py-3"><Logo size={32} href="/dashboard" /></div><DashNav /><div className="mt-auto rounded-xl border border-line bg-[#0d0e12] p-4 text-sm"><p className="text-[#8d8d99]">Current plan</p><p className="mt-0.5 text-lg font-semibold">{plan.name}</p>{plan.id !== "scale" && <Link href="/dashboard/billing" className="mt-3 block text-brand-400 hover:underline">Upgrade →</Link>}</div></div></aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-[#07080a]/90 px-4 backdrop-blur sm:px-8">
          <div className="lg:hidden"><Logo size={28} href="/dashboard" /></div><div className="hidden lg:block" />
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/dashboard/notifications" className="relative rounded-lg p-2 text-[#a3a3a3] hover:bg-white/5 hover:text-white" aria-label="Notifications"><Icon name="bell" />{!!unread && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-black">{unread}</span>}</Link>
            <span className="hidden text-sm text-[#a3a3a3] sm:block">{profile?.email ?? user.email}</span>
            <form action="/auth/signout" method="post"><button className="btn-outline btn-sm">Sign out</button></form>
          </div>
        </header>
        <div className="border-b border-line lg:hidden"><DashNav mobile /></div>
        <main className="mx-auto max-w-[1180px] p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
