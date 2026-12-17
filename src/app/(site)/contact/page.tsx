import type { Metadata } from "next";
import { ContactForm } from "./form";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (<>
<section className="relative overflow-hidden border-b border-line"><div className="hero-glow absolute inset-0 opacity-50" /><div className="container-x relative py-20 text-center sm:py-24">
  <span className="eyebrow mb-6">Contact</span><h1 className="display-1 mx-auto max-w-4xl !text-[40px] sm:!text-6xl">Talk to the team</h1><p className="lead mx-auto mt-6 max-w-2xl">Questions about the platform, billing or a security review? Send a message and we’ll get back to you.</p></div></section>
    <section className="py-16"><div className="container-x max-w-2xl"><ContactForm /></div></section>
  </>);
}
