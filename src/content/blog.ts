export type Post = { slug: string; title: string; excerpt: string; date: string; read: string; tag: string; body: string[] };
export const POSTS: Post[] = [
  { slug: "what-is-an-ai-gateway", title: "What is an AI gateway, and when do you need one?", tag: "Fundamentals", date: "2026-11-04", read: "6 min",
    excerpt: "A gateway sits between your application and the model providers. Here is what it does, what it costs you, and the signals that say it is time.",
    body: [
      "The first LLM call in a product is usually a direct API call: one provider, one key, one model. It works, and for a prototype it should stay that way.",
      "The trouble starts when the second provider arrives, or the second team. Keys get copied into environment files, nobody can say what last month’s bill was made of, and a provider outage becomes your outage.",
      "An AI gateway is a thin layer that every model request passes through. Because it sees all traffic, it can do four things well: translate one request format to many providers, apply policy (redaction, limits, budgets), record what happened, and recover when a provider fails.",
      "The cost is an extra hop and one more component to operate. A well-built gateway adds milliseconds, not seconds, and removes far more complexity than it introduces.",
      "You probably need one when: more than one team ships AI features, you use more than one provider, you need to answer ‘who spent what’, or you handle data that must never reach a model unredacted.",
    ] },
  { slug: "retries-fallbacks-and-load-balancing", title: "Retries, fallbacks and load balancing for LLM traffic", tag: "Reliability", date: "2026-11-18", read: "7 min",
    excerpt: "Provider errors are a fact of life. Three routing strategies turn them from incidents into log lines.",
    body: [
      "Model providers return 429s and 5xx responses. If your application treats each one as fatal, your reliability is capped by the least reliable provider you use.",
      "Retries handle transient failures: the same request, sent again. Retry only on errors that can succeed later (429, 5xx, timeouts). Never retry a 400 – it will fail identically.",
      "Fallbacks handle sustained failures: when a target keeps failing, try the next one in an ordered list, for example a flagship model falling back to a cheaper sibling on another provider.",
      "Load balancing spreads traffic by weight, useful for rate-limit headroom and for gradual migrations: send 10% to the new model, watch cost and latency in your logs, then raise it.",
      "In ModelGate, all three live in a routing config you attach to an API key. Your application keeps calling one endpoint and one model name.",
    ] },
  { slug: "pii-redaction-before-the-model", title: "Redacting PII before it reaches the model", tag: "Security", date: "2026-12-02", read: "5 min",
    excerpt: "Redaction belongs in the request path, not in a policy document. How pattern-based redaction works and where it stops.",
    body: [
      "Prompts contain more personal data than teams expect: support tickets with email addresses, forms with phone numbers, pasted logs with IPs.",
      "Pattern-based redaction replaces recognisable identifiers with placeholders before the request leaves your infrastructure. Emails, phone numbers, national ID formats and IP addresses have predictable shapes; card numbers can additionally be validated with the Luhn checksum so ordinary long numbers are left alone.",
      "This is a strong first layer but not a guarantee. Names and free-text addresses have no fixed shape, and pattern matching will miss them. Treat redaction as defence in depth alongside provider data-processing terms, not a replacement for them.",
      "Because the gateway logs the redacted request, your own logs also stay clean.",
    ] },
  { slug: "tracking-llm-cost-per-team", title: "Tracking LLM cost per team, key and feature", tag: "FinOps", date: "2026-12-10", read: "6 min",
    excerpt: "Provider invoices tell you the total. Attribution tells you what to do about it.",
    body: [
      "A single provider invoice cannot tell you which feature drove a spike. Attribution has to happen per request.",
      "Cost is simple arithmetic: input tokens times the input price plus output tokens times the output price. The hard part is capturing token counts and the model name on every call, consistently, across providers.",
      "Issue one API key per team or per feature and the gateway’s logs give you attribution for free. Add a monthly budget to each key and an overrun becomes a rejected request instead of a surprise.",
      "Caching identical requests is the cheapest optimisation there is: a cache hit costs nothing and returns in milliseconds.",
    ] },
];
