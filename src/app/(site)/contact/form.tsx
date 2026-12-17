"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("contact_messages").insert({ name: f.get("name"), email: f.get("email"), company: f.get("company") || null, message: f.get("message") });
    if (error) { setErr(error.message); setState("error"); } else setState("done");
  }
  if (state === "done") return <div className="card text-center !p-10"><p className="text-2xl font-semibold">Message sent</p><p className="mt-2 text-[#a3a3a3]">Thanks — we’ll be in touch.</p></div>;
  return (
    <form onSubmit={submit} className="card space-y-5 !p-8">
      <div className="grid gap-5 sm:grid-cols-2"><div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="input" /></div><div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="input" /></div></div>
      <div><label className="label" htmlFor="company">Company (optional)</label><input id="company" name="company" className="input" /></div>
      <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" required minLength={5} rows={6} className="input" /></div>
      {state === "error" && <p className="text-sm text-rose-400">Couldn’t send: {err}</p>}
      <button disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
