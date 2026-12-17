import type { Message } from "../guardrails";

export type ChatParams = { temperature?: number; max_tokens?: number; top_p?: number };
export type ProviderResult = { text: string; promptTokens: number; completionTokens: number; raw?: unknown };
export class ProviderError extends Error {
  constructor(message: string, public status = 502, public retryable = true) { super(message); }
}

async function post(url: string, headers: Record<string, string>, body: unknown): Promise<any> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(60_000) });
  const text = await res.text();
  let json: any; try { json = JSON.parse(text); } catch { json = { raw: text }; }
  if (!res.ok) {
    const msg = json?.error?.message ?? json?.message ?? text.slice(0, 300);
    throw new ProviderError(`Upstream ${res.status}: ${msg}`, res.status, res.status >= 500 || res.status === 429);
  }
  return json;
}

export async function callGemini(apiKey: string, model: string, messages: Message[], p: ChatParams): Promise<ProviderResult> {
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
  const contents = messages.filter((m) => m.role !== "system").map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
  const json = await post(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { "x-goog-api-key": apiKey }, {
    contents, ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
    generationConfig: { temperature: p.temperature, maxOutputTokens: p.max_tokens, topP: p.top_p },
  });
  const text = (json.candidates?.[0]?.content?.parts ?? []).map((x: any) => x.text ?? "").join("");
  if (!text && json.promptFeedback?.blockReason) throw new ProviderError(`Blocked by Gemini: ${json.promptFeedback.blockReason}`, 400, false);
  return { text, promptTokens: json.usageMetadata?.promptTokenCount ?? 0, completionTokens: json.usageMetadata?.candidatesTokenCount ?? 0, raw: json };
}

export async function callAnthropic(apiKey: string, model: string, messages: Message[], p: ChatParams): Promise<ProviderResult> {
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
  const json = await post("https://api.anthropic.com/v1/messages", { "x-api-key": apiKey, "anthropic-version": "2023-06-01" }, {
    model, max_tokens: p.max_tokens ?? 1024, temperature: p.temperature, top_p: p.top_p, ...(system ? { system } : {}),
    messages: messages.filter((m) => m.role !== "system").map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content })),
  });
  const text = (json.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
  return { text, promptTokens: json.usage?.input_tokens ?? 0, completionTokens: json.usage?.output_tokens ?? 0, raw: json };
}

export async function callOpenAICompat(baseUrl: string, apiKey: string, model: string, messages: Message[], p: ChatParams): Promise<ProviderResult> {
  const json = await post(`${baseUrl.replace(/\/$/, "")}/chat/completions`, { authorization: `Bearer ${apiKey}` }, {
    model, messages, temperature: p.temperature, max_tokens: p.max_tokens, top_p: p.top_p,
  });
  return { text: json.choices?.[0]?.message?.content ?? "", promptTokens: json.usage?.prompt_tokens ?? 0, completionTokens: json.usage?.completion_tokens ?? 0, raw: json };
}

export const BASE_URLS: Record<string, string> = {
  openai: "https://api.openai.com/v1", mistral: "https://api.mistral.ai/v1", groq: "https://api.groq.com/openai/v1",
};

export function callProvider(provider: string, key: { apiKey: string; baseUrl?: string | null }, model: string, messages: Message[], p: ChatParams) {
  if (provider === "gemini") return callGemini(key.apiKey, model, messages, p);
  if (provider === "anthropic") return callAnthropic(key.apiKey, model, messages, p);
  const base = key.baseUrl || BASE_URLS[provider];
  if (!base) throw new ProviderError(`Provider "${provider}" needs a base URL`, 400, false);
  return callOpenAICompat(base, key.apiKey, model, messages, p);
}
