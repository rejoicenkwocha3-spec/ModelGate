export const CHANGELOG = [
  { date: "2026-12-17", v: "1.0.0", title: "ModelGate launches", items: ["OpenAI-compatible gateway endpoint with Gemini, OpenAI, Anthropic, Mistral, Groq and custom providers", "Routing configs: single, fallback, load-balance, retries and caching", "Guardrails: PII redaction, injection blocking, banned terms, input caps", "Prompt Studio with immutable versions", "Request logs, analytics, per-key budgets and rate limits", "Stripe-verified plan upgrades"] },
  { date: "Planned", v: "next", title: "Roadmap", items: ["MCP Gateway", "Team workspaces and roles", "SSO", "Native Anthropic Messages endpoint", "True token streaming", "Output guardrails"] },
];
export const USE_CASES = [
  ["Customer support copilots", "Route to a fast model, fall back to a stronger one, and redact customer identifiers before they leave your stack."],
  ["Internal knowledge assistants", "Give each department a key with its own budget and see which teams use AI the most."],
  ["Coding assistants", "Put developer tools behind one gateway for visibility and spend control."],
  ["Agent platforms", "Attribute every call to a customer key and cap runaway loops with budgets."],
  ["Content pipelines", "Cache repeated generations and load-balance between providers to control cost."],
  ["Education", "One key per course with a hard monthly budget."],
];
export const MCP_SERVERS = [
  ["Filesystem", "Read and write files in a scoped directory."], ["GitHub", "Issues, pull requests and repository search."], ["PostgreSQL", "Read-only SQL access for analytics agents."],
  ["Slack", "Post and read messages in permitted channels."], ["Google Drive", "Search and fetch documents."], ["Browser automation", "Navigate and extract from web pages."],
  ["Memory", "Persistent key-value memory for agents."], ["Fetch", "Retrieve and convert web content."],
];
export const ALTERNATIVES: Record<string, { name: string; blurb: string; points: [string, string][] }> = {
  "litellm-alternatives": { name: "LiteLLM", blurb: "LiteLLM is a popular open-source proxy and SDK for calling many providers with one format, typically self-hosted. If you want the same single-API convenience with a hosted dashboard, built-in guardrails and plan-based billing, here is how to think about the choice.",
    points: [["Operating model", "A self-hosted proxy means you run, scale and patch it. ModelGate ships as a managed Next.js + Supabase app you deploy once; day-to-day operations are lighter."], ["Governance UI", "ModelGate includes keys, budgets, guardrails, prompt versions and logs in one dashboard."], ["Flexibility", "If you need deep customisation of the proxy itself, a self-hosted open-source proxy may fit better."]] },
  "openrouter-alternatives": { name: "OpenRouter", blurb: "OpenRouter is a marketplace-style router: one account and one bill for many models. ModelGate takes a different approach, putting a gateway in front of provider accounts you own.",
    points: [["Billing", "With ModelGate you bring your own provider keys, so you pay providers directly at your negotiated rates."], ["Control", "Guardrails, per-key budgets, caching and routing configs are first-class."], ["Convenience", "If you want a single consolidated bill and no provider accounts, a marketplace may be simpler."]] },
  "cloudflare-ai-gateway-alternatives": { name: "Cloudflare AI Gateway", blurb: "Cloudflare’s AI Gateway sits at the edge of the Cloudflare platform. If you’re looking for a gateway with application-level policy, prompt management and per-key governance in one workspace, consider the following.",
    points: [["Scope", "ModelGate focuses on the LLM request path: routing, guardrails, prompts and analytics together."], ["Portability", "ModelGate deploys on any Node.js host; it is not tied to a single cloud."], ["Edge", "If you’re all-in on Cloudflare and want edge-native caching, their offering is naturally integrated."]] },
};
