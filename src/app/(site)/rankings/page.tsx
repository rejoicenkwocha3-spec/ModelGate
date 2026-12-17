import type { Metadata } from "next";
import { RankingsTable } from "./table";
export const metadata: Metadata = { title: "Model Rankings" };
export default function Rankings() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Rankings</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Model rankings</h1><p className="lead mx-auto mt-6 max-w-2xl">Sort the ModelGate catalog by price, context window and capability to shortlist the right model.</p></div></section>
    <section className="py-16"><div className="container-x"><RankingsTable /><p className="mt-5 text-sm text-[#6b6b78]">Prices are indicative list prices in USD per million tokens. Confirm with each provider.</p></div></section></>);
}
