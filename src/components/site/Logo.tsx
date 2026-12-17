import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 40, href = "/" }: { size?: number; href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="ModelGate home">
      <Image src="/logo.png" alt="" width={size} height={size} priority className="shrink-0" style={{ width: size, height: size }} />
      <span className="text-[26px] font-semibold tracking-[-0.04em] text-white leading-none">modelgate</span>
    </Link>
  );
}
