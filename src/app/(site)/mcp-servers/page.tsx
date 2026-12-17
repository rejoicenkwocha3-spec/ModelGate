import type { Metadata } from "next";
import Link from "next/link";
import { MCP_SERVERS } from "@/content/misc";
export const metadata: Metadata = { title: "MCP Ecosystem" };
export default function Mcp() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">MCP Ecosystem</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">The Model Context Protocol landscape</h1><p className="lead mx-auto mt-6 max-w-2xl">Common MCP server types teams connect to agents. The ModelGate MCP Gateway for governing them is on the roadmap.</p></div></section>
    <section className="py-16"><div className="container-x"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{MCP_SERVERS.map(([t, d]) => <div key={t} className="card"><h2 className="font-semibold">{t}</h2><p className="mt-2 text-sm text-[#a3a3a3]">{d}</p></div>)}</div>
      <p className="mt-10 text-center"><Link href="/features/mcp-gateway" className="btn-outline">About the MCP Gateway</Link></p></div></section></>);
}
