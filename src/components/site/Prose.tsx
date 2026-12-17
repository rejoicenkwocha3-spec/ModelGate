import Link from "next/link";
import React from "react";

function inline(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = []; const re = /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g; let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("`")) out.push(<code key={k++}>{t.slice(1, -1)}</code>);
    else if (t.startsWith("**")) out.push(<strong key={k++} className="text-white">{t.slice(2, -2)}</strong>);
    else { const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!; out.push(href.startsWith("/") ? <Link key={k++} href={href}>{label}</Link> : <a key={k++} href={href} target="_blank" rel="noreferrer">{label}</a>); }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

/** Minimal markdown: ## ### headings, paragraphs, - lists, ``` code, tables not supported. */
export function Prose({ md }: { md: string }) {
  const lines = md.trim().split("\n"); const els: React.ReactNode[] = []; let i = 0, k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```")) { const buf: string[] = []; i++; while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]); i++; els.push(<pre key={k++}><code>{buf.join("\n")}</code></pre>); continue; }
    if (l.startsWith("### ")) { els.push(<h3 key={k++}>{inline(l.slice(4))}</h3>); i++; continue; }
    if (l.startsWith("## ")) { els.push(<h2 key={k++}>{inline(l.slice(3))}</h2>); i++; continue; }
    if (l.startsWith("- ")) { const items: string[] = []; while (i < lines.length && lines[i].startsWith("- ")) items.push(lines[i++].slice(2)); els.push(<ul key={k++}>{items.map((x, n) => <li key={n}>{inline(x)}</li>)}</ul>); continue; }
    if (!l.trim()) { i++; continue; }
    const buf = [l]; i++; while (i < lines.length && lines[i].trim() && !/^(#|- |```)/.test(lines[i])) buf.push(lines[i++]);
    els.push(<p key={k++}>{inline(buf.join(" "))}</p>);
  }
  return <div className="prose-mg">{els}</div>;
}
