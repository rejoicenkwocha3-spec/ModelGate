export type GuardrailRules = {
  pii_redact?: boolean;
  block_injection?: boolean;
  blocked_terms?: string[];
  max_input_chars?: number;
};
export type Message = { role: string; content: string };
export type GuardResult = { messages: Message[]; flags: string[]; blocked?: string };

const luhn = (digits: string) => {
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = +digits[i];
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
};

const PII: [string, RegExp, string][] = [
  ["email", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[REDACTED_EMAIL]"],
  ["ssn", /\b\d{3}-\d{2}-\d{4}\b/g, "[REDACTED_SSN]"],
  ["phone", /(?<!\d)(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}(?!\d)/g, "[REDACTED_PHONE]"],
  ["ipv4", /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, "[REDACTED_IP]"],
];
const INJECTION = [
  /ignore (all |any |the )?(previous|prior|above) (instructions|prompts?|rules)/i,
  /disregard (all |any |the )?(previous|prior|above|system) (instructions|prompt)/i,
  /reveal (your |the )?(system|hidden) prompt/i,
  /you are now (dan|in developer mode)/i,
];

export function redactPII(text: string) {
  const hits = new Set<string>();
  let out = text.replace(/\b(?:\d[ -]?){13,19}\b/g, (m) => {
    const d = m.replace(/\D/g, "");
    if (d.length >= 13 && d.length <= 19 && luhn(d)) { hits.add("credit_card"); return "[REDACTED_CARD]"; }
    return m;
  });
  for (const [name, re, rep] of PII) out = out.replace(re, () => { hits.add(name); return rep; });
  return { text: out, hits: [...hits] };
}

export function applyGuardrails(messages: Message[], rules: GuardrailRules | null | undefined): GuardResult {
  if (!rules) return { messages, flags: [] };
  const flags: string[] = [];
  const total = messages.reduce((n, m) => n + m.content.length, 0);
  if (rules.max_input_chars && total > rules.max_input_chars)
    return { messages, flags: ["max_input_chars"], blocked: `Input is ${total} characters; the limit is ${rules.max_input_chars}.` };
  for (const m of messages) {
    if (m.role !== "user") continue;
    if (rules.block_injection && INJECTION.some((re) => re.test(m.content)))
      return { messages, flags: ["prompt_injection"], blocked: "Request blocked: possible prompt-injection attempt." };
    const term = rules.blocked_terms?.find((t) => t && m.content.toLowerCase().includes(t.toLowerCase()));
    if (term) return { messages, flags: ["blocked_term"], blocked: "Request blocked by a banned-term rule." };
  }
  if (!rules.pii_redact) return { messages, flags };
  const out = messages.map((m) => {
    const r = redactPII(m.content);
    r.hits.forEach((h) => flags.push(`pii:${h}`));
    return { ...m, content: r.text };
  });
  return { messages: out, flags: [...new Set(flags)] };
}
