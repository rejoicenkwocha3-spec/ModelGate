import { createClient } from "@/lib/supabase/server";
import { PageHead, Empty } from "../ui";
import { markNotificationsRead } from "../actions";
export const metadata = { title: "Notifications" };

export default async function Notifications() {
  const db = await createClient();
  const { data } = await db.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (
    <>
      <PageHead title="Notifications"><form action={markNotificationsRead}><button className="btn-outline btn-sm">Mark all read</button></form></PageHead>
      {data?.length ? <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-[#0d0e12]">{data.map((n) => <div key={n.id} className="flex gap-3 p-4">{!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />}<div className={n.read ? "pl-5" : ""}><p className="font-medium">{n.title}</p><p className="mt-0.5 text-sm text-[#a3a3a3]">{n.body}</p><p className="mt-1 text-xs text-[#6b6b78]">{new Date(n.created_at).toLocaleString()}</p></div></div>)}</div> : <Empty>You’re all caught up.</Empty>}
    </>
  );
}
