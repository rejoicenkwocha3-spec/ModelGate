import Link from "next/link";
import type { PageDef } from "@/content/pages";
import { PAGES } from "@/content/pages";
import { CTAButtons, Check, FAQ, FinalCTA, IconBox, SectionHead } from "./ui";
import { Icon } from "./Icon";

function Visual({ icon, bullets, i }: { icon: string; bullets: string[]; i: number }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0d0e12] p-6 sm:p-8">
      <div className={`absolute inset-0 opacity-60 ${i % 2 ? "bg-[radial-gradient(60%_60%_at_100%_0%,rgba(6,182,212,.18),transparent)]" : "bg-[radial-gradient(60%_60%_at_0%_0%,rgba(59,130,246,.2),transparent)]"}`} />
      <div className="relative">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/40 bg-brand/10 text-brand-400"><Icon name={icon} className="h-8 w-8" /></div>
        <div className="space-y-3">
          {bullets.map((b, n) => (
            <div key={b} className="flex items-center gap-3 rounded-xl border border-line bg-[#0b0c10]/90 px-4 py-3.5 text-[15px]" style={{ marginLeft: n % 2 ? 16 : 0, marginRight: n % 2 ? 0 : 16 }}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-xs text-brand-400">{n + 1}</span>{b}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PageTemplate({ page }: { page: PageDef }) {
  const related = PAGES.filter((p) => p.group === page.group && p.slug !== page.slug).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-glow absolute inset-0 opacity-60" /><div className="grid-bg absolute inset-0 opacity-40 [mask-image:linear-gradient(#000,transparent_70%)]" />
        <div className="container-x relative py-20 text-center sm:py-28">
          <span className="eyebrow mb-7">{page.eyebrow}</span>
          <h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl lg:!text-[72px]">{page.title}</h1>
          <p className="lead mx-auto mt-7 max-w-2xl">{page.sub}</p>
          <CTAButtons className="mt-10 justify-center" />
        </div>
      </section>

      {page.blocks.map((b, i) => (
        <section key={b.title} className={`py-20 sm:py-28 ${i % 2 ? "border-y border-line bg-[#0a0b0e]" : ""}`}>
          <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div className={i % 2 ? "lg:order-2" : ""}>
              <IconBox name={b.icon} />
              <h2 className="display-2 mt-6 !text-3xl sm:!text-[42px]">{b.title}</h2>
              <p className="lead mt-5">{b.body}</p>
              <ul className="mt-7 space-y-3">{b.bullets.map((x) => <Check key={x}>{x}</Check>)}</ul>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}><Visual icon={b.icon} bullets={b.bullets} i={i} /></div>
          </div>
        </section>
      ))}

      <section className="border-t border-line py-24 sm:py-28">
        <div className="container-x">
          <SectionHead title={page.group === "features" ? "Everything you need to measure and control" : "What you get"} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.grid.map((g) => <div key={g.title} className="card card-hover"><IconBox name={g.icon} /><p className="mt-5 text-lg font-medium">{g.title}</p><p className="mt-1.5 text-[#a3a3a3]">{g.body}</p></div>)}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-28">
        <div className="container-x"><SectionHead title="Frequently Asked Questions" /><div className="mt-12"><FAQ items={page.faq} /></div></div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-x">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight">Keep exploring</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/${r.group}/${r.slug}`} className="card card-hover group"><p className="font-mono text-xs uppercase tracking-widest text-brand-400">{r.eyebrow}</p><p className="mt-3 text-xl font-semibold tracking-tight">{r.title}</p><p className="mt-2 line-clamp-2 text-[#a3a3a3]">{r.sub}</p></Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA title={page.ctaTitle ?? "Start building with ModelGate"} />
    </>
  );
}
