export type NavItem = { label: string; href: string; desc?: string; icon?: string };
export const NAV: Record<string, { cols: { title?: string; items: NavItem[] }[] }> = {
  Product: { cols: [
    { title: "Platform", items: [
      { label: "AI Gateway", href: "/features/ai-gateway", desc: "One API for every model, with routing and retries.", icon: "gateway" },
      { label: "Observability", href: "/features/observability", desc: "Logs, latency, cost and errors for every request.", icon: "chart" },
      { label: "Guardrails", href: "/features/guardrails", desc: "PII redaction, injection checks and policy rules.", icon: "shield" },
      { label: "Prompt Studio", href: "/features/prompt-management", desc: "Version, test and deploy prompts safely.", icon: "prompt" },
    ]},
    { title: "Extend", items: [
      { label: "Model Catalog", href: "/features/model-catalog", desc: "Every model, price and context window.", icon: "catalog" },
      { label: "Agents", href: "/features/agents", desc: "Run agent workloads with traces and limits.", icon: "agent" },
      { label: "MCP Gateway", href: "/features/mcp-gateway", desc: "Secure access to MCP tools and servers.", icon: "mcp" },
      { label: "Security & Compliance", href: "/features/security-compliance", desc: "Key vaulting, access control, audit trails.", icon: "lock" },
    ]},
  ]},
  Solutions: { cols: [
    { title: "By team", items: [
      { label: "Startups", href: "/for/startup" }, { label: "Enterprise", href: "/for/enterprise" },
      { label: "AI Agent Companies", href: "/for/agent-companies" }, { label: "Education", href: "/for/education" },
    ]},
    { title: "By goal", items: [
      { label: "Optimize Your Costs", href: "/for/optimize-costs" }, { label: "Centralized Model Access", href: "/for/centralized-access" },
      { label: "Role-Based Access Control", href: "/for/rbac" }, { label: "Org-Wide Audit Logs", href: "/for/audit-logs" },
    ]},
    { title: "By stack", items: [
      { label: "Network-Level Guardrails", href: "/for/network-guardrails" }, { label: "Azure", href: "/for/azure" }, { label: "Coding Assistants", href: "/for/coding-assistants" },
    ]},
  ]},
  Developers: { cols: [
    { title: "Build", items: [
      { label: "Documentation", href: "/docs", desc: "Guides for every part of the platform." },
      { label: "API Reference", href: "/docs/chat-completions", desc: "OpenAI-compatible chat completions." },
      { label: "Cookbooks", href: "/docs/cookbooks", desc: "Copy-paste recipes." },
      { label: "Integrations", href: "/docs/integrations", desc: "SDKs, frameworks and tools." },
    ]},
    { title: "Operate", items: [
      { label: "Error Library", href: "/docs/errors", desc: "Every error code, explained." },
      { label: "Changelog", href: "/changelog", desc: "What shipped, release by release." },
      { label: "API Status", href: "/status", desc: "Live service health." },
    ]},
  ]},
  Resources: { cols: [
    { title: "Learn", items: [
      { label: "Blog", href: "/blog" }, { label: "Use Cases", href: "/use-cases" }, { label: "MCP Ecosystem", href: "/mcp-servers" },
      { label: "Best AI Gateway Solutions", href: "/buyers-guide" },
    ]},
    { title: "Compare", items: [
      { label: "LiteLLM Alternatives", href: "/alternatives/litellm-alternatives" }, { label: "OpenRouter Alternatives", href: "/alternatives/openrouter-alternatives" },
      { label: "Cloudflare AI Gateway Alternatives", href: "/alternatives/cloudflare-ai-gateway-alternatives" },
    ]},
    { title: "Company", items: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }]},
  ]},
};
export const FOOTER = {
  Products: [["AI Gateway", "/features/ai-gateway"], ["Prompt Studio", "/features/prompt-management"], ["Observability", "/features/observability"], ["Guardrails", "/features/guardrails"], ["Agents", "/features/agents"], ["MCP Gateway", "/features/mcp-gateway"], ["Security & Compliance", "/features/security-compliance"]],
  Developers: [["Documentation", "/docs"], ["API Status", "/status"], ["Changelog", "/changelog"], ["Integrations", "/docs/integrations"], ["Error Library", "/docs/errors"], ["Cookbooks", "/docs/cookbooks"]],
  Company: [["About", "/about"], ["Contact", "/contact"], ["Pricing", "/pricing"], ["Privacy Policy", "/privacy-policy"], ["Cookie Policy", "/cookie-policy"], ["Terms of Service", "/terms"], ["DPA", "/dpa"]],
  Solutions: [["Startups", "/for/startup"], ["Enterprise", "/for/enterprise"], ["Role-Based Access Control", "/for/rbac"], ["Optimize Your Costs", "/for/optimize-costs"], ["Centralized Model Access", "/for/centralized-access"], ["Org-Wide Audit Logs", "/for/audit-logs"], ["Network-Level Guardrails", "/for/network-guardrails"], ["Azure", "/for/azure"], ["AI Agent Companies", "/for/agent-companies"], ["Education", "/for/education"], ["Coding Assistants", "/for/coding-assistants"]],
  Resources: [["Blog", "/blog"], ["Use Cases", "/use-cases"], ["MCP Ecosystem", "/mcp-servers"], ["Best AI Gateway Solutions", "/buyers-guide"], ["LiteLLM Alternatives", "/alternatives/litellm-alternatives"], ["OpenRouter Alternatives", "/alternatives/openrouter-alternatives"], ["Cloudflare AI Gateway Alternatives", "/alternatives/cloudflare-ai-gateway-alternatives"]],
  Models: [["Model Catalog", "/features/model-catalog"], ["Model Rankings", "/rankings"]],
} as Record<string, string[][]>;
