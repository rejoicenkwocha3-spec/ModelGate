import Link from "next/link";
import { Icon } from "./Icon";

export function CTAButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Link href="/signup" className="btn-primary px-7 py-3.5 text-base">Get started</Link>
      <Link href="/login" className="btn-outline px-7 py-3.5 text-base">Sign in</Link>
    </div>
  );
}
export function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: React.ReactNode; sub?: React.ReactNode; center?: boolean }) {
  return (
    <div className={`mx-auto max-w-3xl ${center ? "text-center" : "mx-0 text-left"}`}>
      {eyebrow && <span className="eyebrow mb-6">{eyebrow}</span>}
      <h2 className="display-2">{title}</h2>
      {sub && <p className="lead mt-5">{sub}</p>}
    </div>
  );
}
export function Check({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-2.5 text-[15px] text-[#c4c4cc]"><Icon name="check" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-400" />{children}</li>;
}
export function IconBox({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-[#0d0e12] text-brand-400 ${className}`}><Icon name={name} className="h-[22px] w-[22px]" /></span>;
}
export function FinalCTA({ title = "The last platform you’ll need in your AI stack", sub = "Create a free account and send your first request through ModelGate in under five minutes." }: { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line py-28">
      <div className="hero-glow absolute inset-0 opacity-70" />
      <div className="container-x relative text-center">
        <h2 className="display-2 mx-auto max-w-3xl">{title}</h2>
        <p className="lead mx-auto mt-5 max-w-xl">{sub}</p>
        <CTAButtons className="mt-9 justify-center" />
      </div>
    </section>
  );
}
export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line rounded-2xl border border-line bg-[#0d0e12]">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium text-white">
            {f.q}<Icon name="chevron" className="h-4 w-4 shrink-0 text-[#8d8d99] transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 leading-7 text-[#a3a3a3]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function Marquee({ children, reverse = false }: { children: React.ReactNode; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className={`flex w-max animate-marquee gap-4 ${reverse ? "[animation-direction:reverse]" : ""}`}>
        <div className="flex gap-4">{children}</div><div className="flex gap-4" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
