"use client";
import { useMemo, useState } from "react";
import { CATALOG } from "@/lib/catalog";

type Key = "name" | "inputPerM" | "outputPerM" | "context" | "blended";
export function RankingsTable() {
  const [key, setKey] = useState<Key>("blended"); const [dir, setDir] = useState(1); const [q, setQ] = useState(""); const [prov, setProv] = useState("all");
  const rows = useMemo(() => CATALOG.map((m) => ({ ...m, blended: (m.inputPerM * 3 + m.outputPerM) / 4 }))
    .filter((m) => (prov === "all" || m.provider === prov) && (m.name + m.tags.join(" ")).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (key === "name" ? a.name.localeCompare(b.name) : (a[key] as number) - (b[key] as number)) * dir), [key, dir, q, prov]);
  const th = (k: Key, l: string) => <th className="cursor-pointer select-none px-5 py-3.5 hover:text-white" onClick={() => { if (k === key) setDir(-dir); else { setKey(k); setDir(1); } }}>{l}{key === k ? (dir === 1 ? " ↑" : " ↓") : ""}</th>;
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-3"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search models or tags…" className="input max-w-xs" />
        <select value={prov} onChange={(e) => setProv(e.target.value)} className="input max-w-[200px]"><option value="all">All providers</option>{[...new Set(CATALOG.map((m) => m.provider))].map((p) => <option key={p}>{p}</option>)}</select></div>
      <div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full min-w-[720px] text-left text-[15px]">
        <thead className="bg-[#111216] font-mono text-xs uppercase tracking-wider text-[#8d8d99]"><tr><th className="px-5 py-3.5">#</th>{th("name", "Model")}{th("inputPerM", "Input / 1M")}{th("outputPerM", "Output / 1M")}{th("blended", "Blended*")}{th("context", "Context")}<th className="px-5 py-3.5">Tags</th></tr></thead>
        <tbody className="divide-y divide-line">{rows.map((m, i) => <tr key={m.id} className="bg-[#0d0e12] hover:bg-[#14151a]"><td className="px-5 py-3.5 text-[#6b6b78]">{i + 1}</td><td className="px-5 py-3.5"><span className="font-medium">{m.name}</span><span className="ml-2 font-mono text-xs text-[#6b6b78]">{m.provider}</span></td><td className="px-5 py-3.5">${m.inputPerM}</td><td className="px-5 py-3.5">${m.outputPerM}</td><td className="px-5 py-3.5">${m.blended.toFixed(2)}</td><td className="px-5 py-3.5">{(m.context / 1000).toLocaleString()}K</td><td className="px-5 py-3.5"><div className="flex flex-wrap gap-1.5">{m.tags.map((t) => <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-[#a3a3a3]">{t}</span>)}</div></td></tr>)}</tbody>
      </table></div>
      <p className="mt-3 text-xs text-[#6b6b78]">*Blended = (3 × input + output) ÷ 4, a common 3:1 input-to-output mix.</p>
    </div>
  );
}
