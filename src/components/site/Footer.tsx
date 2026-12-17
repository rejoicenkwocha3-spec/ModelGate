import Link from "next/link";
import { FOOTER } from "@/content/nav";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#07080a]">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[15px] leading-relaxed text-[#8d8d99]">ModelGate is a comprehensive platform designed to streamline and enhance AI integration for developers and organisations.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/signup" className="btn-primary btn-sm">Get started</Link>
              <Link href="/login" className="btn-outline btn-sm">Sign in</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {Object.entries(FOOTER).map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-4 text-[15px] font-semibold text-white">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map(([label, href]) => <li key={href}><Link href={href} className="text-[14px] text-[#8d8d99] transition hover:text-white">{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-[#6b6b78] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ModelGate. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/status" className="flex items-center gap-2 hover:text-white"><span className="h-2 w-2 rounded-full bg-emerald-400" />System status</Link>
            <a href="https://github.com/rejoicenkwocha3-spec/ModelGate" className="hover:text-white" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
