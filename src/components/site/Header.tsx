"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV } from "@/content/nav";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Header({ stars }: { stars?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [banner, setBanner] = useState(true);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);
  return (
    <div className="sticky top-0 z-50">
      {banner && (
        <div className="relative border-b border-white/5 bg-gradient-to-r from-[#07151c] via-[#0f5a73] to-[#07151c] px-10 py-3.5 text-center text-[13px] sm:text-[15px] text-white">
          ModelGate 1.0 is live — one gateway for every model your team ships.{" "}
          <Link href="/signup" className="font-medium text-brand-400 hover:underline">Get started free.</Link>
          <button onClick={() => setBanner(false)} aria-label="Dismiss" className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"><Icon name="x" className="h-4 w-4" /></button>
        </div>
      )}
      <header className="border-b border-line bg-[#0a0b0e]/95 backdrop-blur" onMouseLeave={() => setOpen(null)}>
        <div className="container-x flex h-[76px] items-center justify-between">
          <div className="flex items-center gap-10">
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex">
              {Object.keys(NAV).map((k) => (
                <button key={k} onMouseEnter={() => setOpen(k)} onFocus={() => setOpen(k)} onClick={() => setOpen(open === k ? null : k)}
                  className={`flex items-center gap-1 rounded-md px-3.5 py-2 text-[17px] transition ${open === k ? "text-white" : "text-[#d4d4d8] hover:text-white"}`}>
                  {k}<Icon name="chevron" className={`h-3.5 w-3.5 transition ${open === k ? "rotate-180" : ""}`} />
                </button>
              ))}
              <Link href="/rankings" onMouseEnter={() => setOpen(null)} className="rounded-md px-3.5 py-2 text-[17px] text-[#d4d4d8] hover:text-white">Rankings</Link>
              <Link href="/pricing" onMouseEnter={() => setOpen(null)} className="rounded-md px-3.5 py-2 text-[17px] text-[#d4d4d8] hover:text-white">Pricing</Link>
            </nav>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <a href="https://github.com/rejoicenkwocha3-spec/ModelGate" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] font-medium text-white hover:bg-white/5">
              <Icon name="github" fill className="h-6 w-6" />{stars ?? "Star"}
            </a>
            <Link href="/login" className="btn-outline btn-sm !px-5">Sign in</Link>
            <Link href="/signup" className="btn-primary btn-sm !px-5">Get started</Link>
          </div>
          <button className="lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu"><Icon name="menu" className="h-7 w-7" /></button>
        </div>
        {open && NAV[open] && (
          <div className="absolute inset-x-0 top-full hidden border-b border-line bg-[#0a0b0e] shadow-2xl lg:block" onMouseEnter={() => setOpen(open)}>
            <div className="container-x grid gap-8 py-8" style={{ gridTemplateColumns: `repeat(${NAV[open].cols.length}, minmax(0,1fr))` }}>
              {NAV[open].cols.map((c, i) => (
                <div key={i}>
                  {c.title && <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#6b6b78]">{c.title}</p>}
                  <ul className="space-y-1">
                    {c.items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} onClick={() => setOpen(null)} className="group flex gap-3 rounded-xl p-3 transition hover:bg-white/5">
                          {it.icon && <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-[#111216] text-brand-400"><Icon name={it.icon} className="h-[18px] w-[18px]" /></span>}
                          <span><span className="block text-[15px] font-medium text-white">{it.label}</span>{it.desc && <span className="mt-0.5 block text-sm text-[#8d8d99]">{it.desc}</span>}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
      {mobile && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#07080a] lg:hidden">
          <div className="flex h-[76px] items-center justify-between border-b border-line px-5">
            <Logo /><button onClick={() => setMobile(false)} aria-label="Close menu"><Icon name="x" className="h-7 w-7" /></button>
          </div>
          <div className="space-y-2 p-5">
            {Object.entries(NAV).map(([k, v]) => (
              <details key={k} className="group rounded-xl border border-line bg-[#0d0e12]">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-lg font-medium">{k}<Icon name="chevron" className="h-4 w-4 transition group-open:rotate-180" /></summary>
                <div className="space-y-4 px-4 pb-4">
                  {v.cols.map((c, i) => (
                    <div key={i}>{c.title && <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-[#6b6b78]">{c.title}</p>}
                      {c.items.map((it) => <Link key={it.href} href={it.href} onClick={() => setMobile(false)} className="block py-2 text-[#d4d4d8]">{it.label}</Link>)}</div>
                  ))}
                </div>
              </details>
            ))}
            <Link href="/rankings" onClick={() => setMobile(false)} className="block rounded-xl border border-line px-4 py-4 text-lg font-medium">Rankings</Link>
            <Link href="/pricing" onClick={() => setMobile(false)} className="block rounded-xl border border-line px-4 py-4 text-lg font-medium">Pricing</Link>
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Link href="/login" className="btn-outline" onClick={() => setMobile(false)}>Sign in</Link>
              <Link href="/signup" className="btn-primary" onClick={() => setMobile(false)}>Get started</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
