# ModelGate

The production stack for Gen AI builders: one OpenAI-compatible gateway in front of every model, with observability, guardrails, routing, caching, prompt management and governance.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, RLS) · Gemini / OpenAI / Anthropic / Mistral / Groq adapters · Stripe Payment Links + signed webhook.

## Quick start
```bash
cp .env.example .env.local        # fill in values
# Supabase → SQL Editor: run supabase/migrations/001_init.sql
npm install
npm run dev                       # http://localhost:3000
npm test                          # deterministic logic tests
npm run build && npm start        # production (node server.js)
```
Deployment to Hostinger: see [DEPLOYMENT.md](DEPLOYMENT.md). Audit and scope tracking: see [CHECKLIST.md](CHECKLIST.md).

## What's inside
- `src/app/(site)` – public marketing site (home, 8 product pages, 11 solution pages, pricing, docs, blog, rankings, legal …)
- `src/app/(auth)` – sign up, sign in, forgot / reset password (Supabase Auth)
- `src/app/dashboard` – overview analytics, playground, logs, API keys, providers vault, routing configs, guardrails, prompt studio, billing, settings, notifications
- `src/app/api/v1/chat/completions` – the public gateway endpoint (`Authorization: Bearer mg_…`)
- `src/app/api/webhooks/stripe` – signature-verified plan activation
- `src/lib/gateway` – provider adapters and the request pipeline (limits → guardrails → routing → cache → provider → cost → log)
- `supabase/migrations/001_init.sql` – schema + Row Level Security

## Security model
API keys are stored as SHA-256 hashes (shown once). Provider keys are AES-256-GCM encrypted. Every table has RLS; users cannot change their own plan (column-level grant). Payments upgrade plans only via verified Stripe webhooks. Secrets live in environment variables only.

## Known limitations (stated, not hidden)
- Streaming (`stream: true`) returns valid SSE but as a single chunk.
- Text chat only (no tool calling / images yet). Guardrails screen inputs, not outputs.
- MCP Gateway, team roles, SSO and a native Anthropic Messages endpoint are roadmap items and labelled as such.
- No compliance certifications are claimed.
- Model prices in `src/lib/catalog.ts` are indicative and should be reviewed periodically.
