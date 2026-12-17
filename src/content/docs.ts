export type Doc = { slug: string; title: string; desc: string; md: string };
const BASE = "https://YOUR-DOMAIN";
export const DOCS: Doc[] = [
  { slug: "quickstart", title: "Quickstart", desc: "Send your first request in five minutes.", md: `
## 1. Create an account
[Sign up](/signup), confirm your email and open the dashboard.

## 2. Create an API key
Go to **Dashboard → API keys**, name the key and copy the secret. It is shown once; only a hash is stored.

## 3. Send a request
\`\`\`bash
curl ${BASE}/api/v1/chat/completions \\
  -H "Authorization: Bearer $MODELGATE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"gemini-2.5-flash","messages":[{"role":"user","content":"Hello"}]}'
\`\`\`

## 4. See it in the logs
Open **Dashboard → Logs** to see the request, its tokens, cost and latency.

## Use an OpenAI SDK
Set \`baseURL\` to \`${BASE}/api/v1\` and \`apiKey\` to your ModelGate key. Everything else stays the same.` },
  { slug: "chat-completions", title: "API reference: chat completions", desc: "The OpenAI-compatible endpoint.", md: `
## POST /api/v1/chat/completions
Authenticate with \`Authorization: Bearer mg_...\`.

### Request body
- \`model\` — a catalog id (\`gemini-2.5-flash\`) or \`@provider/model\` (\`@openai/gpt-4.1\`). Ignored when the key has a routing config.
- \`messages\` — array of \`{ role, content }\` with string content.
- \`temperature\`, \`max_tokens\`, \`top_p\` — optional.
- \`stream\` — optional. Returns SSE, delivered as a single chunk followed by \`[DONE]\`.

### Response
An OpenAI-style \`chat.completion\` object plus a \`modelgate\` field containing \`provider\`, \`cost_usd\`, \`latency_ms\`, \`cached\` and \`guardrail_flags\`.

\`\`\`json
{
  "id": "mg-…",
  "object": "chat.completion",
  "model": "gemini-2.5-flash",
  "choices": [{ "index": 0, "message": { "role": "assistant", "content": "Hi!" }, "finish_reason": "stop" }],
  "usage": { "prompt_tokens": 8, "completion_tokens": 3, "total_tokens": 11 },
  "modelgate": { "provider": "gemini", "cost_usd": 0.0000099, "cached": false }
}
\`\`\`

## GET /api/v1/models
Lists catalog models. No authentication required.

## Limits
Requests count against your plan’s monthly quota. Blocked requests do not. See [errors](/docs/errors).` },
  { slug: "routing", title: "Routing, retries & caching", desc: "Single, fallback and load-balanced strategies.", md: `
## Routing configs
Create a config under **Dashboard → Configs** and attach it to an API key. A config has an ordered list of targets and a strategy.

- **single** — use the first target only.
- **fallback** — try targets in order; move on when one fails.
- **loadbalance** — pick a target by weight; the others become fallbacks.

## Retries
Each target is retried up to the configured number of times, only for retryable errors (429, 5xx, timeouts). Client errors such as 400 are not retried.

## Caching
Enable caching on a config to serve identical requests (same messages, parameters and targets) from cache until the TTL expires. Caching is available on paid plans; a cache hit costs nothing and is flagged in the logs.` },
  { slug: "guardrails", title: "Guardrails", desc: "PII redaction, injection checks and policy rules.", md: `
## Rules
- **pii_redact** — replaces emails, US-style phone numbers, SSNs, IPv4 addresses and Luhn-valid card numbers with placeholders.
- **block_injection** — rejects user messages matching known prompt-override phrases.
- **blocked_terms** — rejects requests containing any listed term (case-insensitive).
- **max_input_chars** — rejects requests above a total character size.

## Behaviour
Guardrails run before routing. Blocked requests return \`400 guardrail_blocked\` and are logged with status \`blocked\`. Redacted text is what is sent upstream and what is stored in logs.

## Limits
Pattern-based redaction cannot detect names or free-form addresses. Guardrails currently screen inputs only.` },
  { slug: "providers", title: "Providers & the vault", desc: "Add your own provider credentials.", md: `
## Built-in adapters
Google Gemini, OpenAI, Anthropic, Mistral and Groq, plus any OpenAI-compatible endpoint as **custom**.

## Adding a key
Dashboard → **Providers**. Keys are encrypted with AES-256-GCM before storage and never returned to the browser.

## Model naming
Use \`@provider/model\` to pin a provider, or a bare catalog id and ModelGate infers it.` },
  { slug: "prompts", title: "Prompt Studio", desc: "Version and run prompts.", md: `
## Templates
Write a template using \`{{variable}}\` placeholders. Each save creates a new immutable version with the model and parameters.

## Running
Open a prompt, fill the variables and run. Runs go through the gateway, so guardrails, logging and limits apply.` },
  { slug: "errors", title: "Error library", desc: "Every error code and what to do.", md: `
All errors use the shape \`{ "error": { "message", "type", "code" } }\`.

## invalid_api_key — 401
The key is missing, malformed, unknown or revoked. Keys start with \`mg_\`.

## invalid_request — 400
Body is not valid JSON or \`messages\` is empty.

## guardrail_blocked — 400
A guardrail rejected the request. The message says which rule.

## provider_key_missing — 400
No credential exists for the provider. Add it under Providers.

## rate_limited — 429
The key exceeded its per-minute limit. Retry after a short delay.

## plan_limit_reached — 429
Your monthly request quota is used. Upgrade in Billing or wait for the next month.

## budget_exceeded — 402
The key’s monthly USD budget is spent. Raise the budget or use another key.

## upstream_error — 4xx/5xx
The provider returned an error. The message includes the upstream status.

## server_not_configured — 503
The deployment is missing \`SUPABASE_SERVICE_ROLE_KEY\`.` },
  { slug: "cookbooks", title: "Cookbooks", desc: "Copy-paste recipes.", md: `
## Fallback from a flagship to a cheaper model
Create a config with strategy **fallback**, target 1 \`gemini-2.5-pro\`, target 2 \`gemini-2.5-flash\`, retries 1. Attach it to a key.

## Redact PII for a support bot
Create a guardrail with **pii_redact** on, attach it to the support bot’s key, and verify in the Playground.

## Gradually migrate to a new model
Use **loadbalance** with weights 90 / 10, watch cost and latency in Logs, then raise the weight.

## Cap an agent’s spend
Create a dedicated key with a monthly budget and a rate limit of 30 requests per minute.` },
  { slug: "integrations", title: "Integrations", desc: "SDKs, frameworks and tools.", md: `
Anything that can set an OpenAI-compatible base URL works.

## OpenAI Python
\`\`\`python
from openai import OpenAI
client = OpenAI(base_url="${BASE}/api/v1", api_key="mg_...")
\`\`\`

## LangChain
\`\`\`python
from langchain_openai import ChatOpenAI
llm = ChatOpenAI(base_url="${BASE}/api/v1", api_key="mg_...", model="gemini-2.5-flash")
\`\`\`

## Vercel AI SDK
\`\`\`ts
import { createOpenAI } from "@ai-sdk/openai";
const mg = createOpenAI({ baseURL: "${BASE}/api/v1", apiKey: process.env.MODELGATE_API_KEY });
\`\`\`` },
];
export const getDoc = (slug: string) => DOCS.find((d) => d.slug === slug);
