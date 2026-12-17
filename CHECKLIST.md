# Reference audit & implementation checklist

Reference: portkey.ai (public pages only; nothing behind login was accessed). Brand, logo, copy and illustrations are original; the *structure, visual system and product scope* follow the reference.

## Stage 1 – Audit findings
**Design system:** near-black canvas (`#07080a`), Inter / Inter Display, Geist Mono for eyebrow pills and code, cyan accent `#06B6D4`, 1px `#23242b` card borders on `#111216`, 16px radii, white primary buttons / outlined secondary, blue→rust gradient band behind the hero stack, sticky announcement bar + header with mega-menus, dark code window with traffic-light dots and language tabs.

**Page inventory (reference → ModelGate):**
| Reference | ModelGate route |
|---|---|
| Home | `/` |
| Features: ai-gateway, observability, guardrails, prompt-management, model-catalog, agents, security-compliance, MCP | `/features/*` (8 pages) |
| Solutions: startup, enterprise, rbac, cost, access, audit logs, network guardrails, azure, agent companies, education, claude-code | `/for/*` (11 pages; Claude-code page reframed honestly as *Coding Assistants*) |
| Pricing | `/pricing` |
| Rankings | `/rankings` (sortable, searchable, real catalog data) |
| Blog / case studies / resources | `/blog`, `/use-cases`, `/mcp-servers`, `/buyers-guide`, `/alternatives/*` |
| Docs, changelog, error library, integrations, cookbooks, status | `/docs/*`, `/changelog`, `/status` |
| Privacy, Terms, Cookie, DPA | `/privacy-policy`, `/terms`, `/cookie-policy`, `/dpa` |
| Contact | `/contact` (persists to Supabase) |
| Sign up / sign in / dashboard | `/signup`, `/login`, `/forgot-password`, `/reset-password`, `/dashboard/*` |

**Homepage section order (all reproduced):** announcement bar → header → hero + architecture diagram → "Production Stack" gradient band with product tabs → stats/quote/"Why" chips → "Introducing the AI Gateway Pattern" diagram → End-to-end orchestration tabs → integrations marquee → MCP → "Integrate in a minute" code tabs → pricing source-of-truth table → AI Governance (4 tiles + SSO) → trust / "recognised" band → "Trusted by" band → latest guides → final CTA → footer (6 link columns).

## Deliberate deviations from the reference (per your instructions and for honesty)
- **No demo / mockup imagery:** the dashboard screenshot and product-UI mockups were replaced by tabbed copy panels, CSS/SVG architecture diagrams and live data (e.g. the PII demo runs the real redaction function).
- **CTAs are "Get started" and "Sign in"** everywhere (no "Contact us", "Book a demo" or webinar buttons).
- **No fabricated social proof.** The reference's customer logos, testimonials, "3000+ teams", token counts, analyst badges and uptime claims were *not* copied, because ModelGate is new and those would be false. They are replaced with verifiable facts (adapter counts, security controls) and value-prop cards in the same layout slots.
- SOC2/HIPAA-style badges are omitted; no certifications exist.

## Stage 2/4 – Feature checklist
- [x] Public site, nav mega-menus, mobile drawer, footer
- [x] Auth: sign up, sign in, sign out, password reset, protected routes (middleware + server check)
- [x] Gateway API (OpenAI-compatible), multi-provider adapters, retries, fallback, weighted load-balance, caching, rate limits, budgets, plan quotas
- [x] Guardrails: PII redaction (Luhn-validated cards), injection blocking, banned terms, size cap
- [x] Dashboard: analytics, playground, logs (filter/paginate/inspect), keys, provider vault, configs, guardrails, prompts (versioned + runnable), billing, settings, notifications
- [x] Supabase schema with RLS; encrypted provider keys; hashed API keys
- [x] Stripe Payment Links ($47/$57/$97) + signed-webhook verification + idempotent events
- [x] Hostinger deployment (`server.js`, PM2, nginx, DEPLOYMENT.md), `.env.example`
- [ ] **Needs you:** run the SQL migration; supply `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `ENCRYPTION_SECRET`, `STRIPE_WEBHOOK_SECRET`
- [ ] Roadmap (labelled in-product): MCP Gateway, team roles, SSO, output guardrails, true streaming, native Anthropic endpoint

## Stage 5 – Verification performed
- `tsc --noEmit` clean; `next build` clean (all routes).
- `npm test`: guardrails, redaction, cost maths, model parsing, AES round-trip, API-key hashing, Stripe signature (valid / tampered / stale), plan mapping.
- HTTP smoke tests: every public route 200; `/dashboard/*` → 307 to `/login`; gateway returns clean 401/503 JSON errors; unknown route 404.
- Playwright screenshots at 1440px and 390px compared against the reference screenshots.
- Supabase Auth endpoint reachable (email confirmation is ON; the signup form handles the "check your email" state).
- **Not verified end-to-end:** authenticated dashboard flows, DB writes, live Gemini calls and live Stripe payment — they require the migration + secrets above, which were not available in this session.
