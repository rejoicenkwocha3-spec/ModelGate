export function Status({ s }: { s: string }) {
  const c = s === "success" ? "text-emerald-300 bg-emerald-500/10" : s === "blocked" ? "text-amber-300 bg-amber-500/10" : "text-rose-300 bg-rose-500/10";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs ${c}`}>{s}</span>;
}
