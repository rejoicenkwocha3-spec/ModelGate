import Link from "next/link";
import { Logo } from "@/components/site/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="hero-glow absolute inset-0 opacity-60" /><div className="grid-bg absolute inset-0 opacity-30 [mask-image:linear-gradient(#000,transparent_75%)]" />
      <header className="container-x relative flex h-20 items-center justify-between"><Logo /><Link href="/" className="text-sm text-[#a3a3a3] hover:text-white">← Back to site</Link></header>
      <main className="relative flex flex-1 items-center justify-center px-5 pb-16">{children}</main>
    </div>
  );
}
