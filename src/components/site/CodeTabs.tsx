"use client";
import { useState } from "react";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";
const tabs: { id: string; label: string; lines: [string, string][][] }[] = [
  { id: "node", label: "Node.js", lines: [
    [["k", "import"], ["t", " OpenAI "], ["k", "from"], ["s", ' "openai"'], ["t", ";"]], [],
    [["k", "const"], ["t", " client = "], ["k", "new"], ["t", " OpenAI({"]],
    [["t", "  baseURL: "], ["s", `"${SITE}/api/v1"`], ["t", ","]],
    [["t", "  apiKey: process.env."], ["v", "MODELGATE_API_KEY"], ["t", ","]], [["t", "});"]], [],
    [["k", "const"], ["t", " res = "], ["k", "await"], ["t", " client.chat.completions.create({"]],
    [["t", "  model: "], ["s", '"gemini-2.5-flash"'], ["t", ","]],
    [["t", "  messages: [{ role: "], ["s", '"user"'], ["t", ", content: "], ["s", '"What is a gateway?"'], ["t", " }],"]], [["t", "});"]], [],
    [["t", "console.log(res.choices[0].message.content);"]],
  ]},
  { id: "python", label: "Python", lines: [
    [["k", "from"], ["t", " openai "], ["k", "import"], ["t", " OpenAI"]], [["k", "import"], ["t", " os"]], [],
    [["t", "client = OpenAI("]], [["t", "    base_url="], ["s", `"${SITE}/api/v1"`], ["t", ","]],
    [["t", "    api_key=os.environ["], ["s", '"MODELGATE_API_KEY"'], ["t", "],"]], [["t", ")"]], [],
    [["t", "res = client.chat.completions.create("]], [["t", "    model="], ["s", '"gemini-2.5-flash"'], ["t", ","]],
    [["t", "    messages=[{"], ["s", '"role"'], ["t", ": "], ["s", '"user"'], ["t", ", "], ["s", '"content"'], ["t", ": "], ["s", '"What is a gateway?"'], ["t", "}],"]], [["t", ")"]],
    [["k", "print"], ["t", "(res.choices[0].message.content)"]],
  ]},
  { id: "fetch", label: "fetch", lines: [
    [["k", "const"], ["t", " res = "], ["k", "await"], ["t", " fetch("], ["s", `"${SITE}/api/v1/chat/completions"`], ["t", ", {"]],
    [["t", "  method: "], ["s", '"POST"'], ["t", ","]],
    [["t", "  headers: {"]], [["t", "    "], ["s", '"Content-Type"'], ["t", ": "], ["s", '"application/json"'], ["t", ","]],
    [["t", "    Authorization: `Bearer ${process.env."], ["v", "MODELGATE_API_KEY"], ["t", "}`,"]], [["t", "  },"]],
    [["t", "  body: JSON.stringify({ model: "], ["s", '"@openai/gpt-4.1-mini"'], ["t", ", messages }),"]], [["t", "});"]],
  ]},
  { id: "curl", label: "cURL", lines: [
    [["t", "curl "], ["s", `${SITE}/api/v1/chat/completions`], ["t", " \\"]],
    [["t", "  -H "], ["s", '"Authorization: Bearer $MODELGATE_API_KEY"'], ["t", " \\"]],
    [["t", "  -H "], ["s", '"Content-Type: application/json"'], ["t", " \\"]],
    [["t", "  -d "], ["s", `'{"model":"gemini-2.5-flash","messages":[{"role":"user","content":"Hello"}]}'`]],
  ]},
];
const color: Record<string, string> = { k: "text-[#c792ea]", s: "text-[#57d1b7]", v: "text-[#f78c6c]", t: "text-[#dfe3f0]" };

export function CodeTabs() {
  const [i, setI] = useState(0);
  return (
    <div className="mx-auto max-w-[1130px] rounded-[28px] border border-line bg-[#15161b] p-3.5">
      <div className="rounded-[20px] bg-[#07080a] p-5 sm:p-7">
        <div className="mb-5 flex gap-2"><i className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" /><i className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" /><i className="h-3.5 w-3.5 rounded-full bg-[#28c840]" /></div>
        <div className="mb-5 flex flex-wrap gap-2.5">
          {tabs.map((t, n) => (
            <button key={t.id} onClick={() => setI(n)} className={`rounded-lg border px-4 py-2 text-[15px] transition ${i === n ? "border-[#4a4b5c] bg-[#15161b] text-white" : "border-line text-[#a3a3a3] hover:text-white"}`}>{t.label}</button>
          ))}
        </div>
        <pre className="overflow-x-auto font-mono text-[13px] leading-7 sm:text-[15px]">
          {tabs[i].lines.map((l, n) => <div key={n} className="min-h-7 whitespace-pre">{l.map(([c, t], j) => <span key={j} className={color[c]}>{t}</span>)}</div>)}
        </pre>
      </div>
    </div>
  );
}
