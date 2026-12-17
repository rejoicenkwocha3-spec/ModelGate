export type CatalogModel = {
  id: string; provider: "gemini" | "openai" | "anthropic" | "mistral" | "groq";
  name: string; context: number; inputPerM: number; outputPerM: number; tags: string[];
};
/** Indicative list prices in USD per 1M tokens, used for deterministic cost estimates. Verify against provider pricing. */
export const CATALOG: CatalogModel[] = [
  { id: "gemini-2.5-flash", provider: "gemini", name: "Gemini 2.5 Flash", context: 1048576, inputPerM: 0.3, outputPerM: 2.5, tags: ["fast", "multimodal"] },
  { id: "gemini-2.5-pro", provider: "gemini", name: "Gemini 2.5 Pro", context: 1048576, inputPerM: 1.25, outputPerM: 10, tags: ["reasoning", "multimodal"] },
  { id: "gemini-2.0-flash", provider: "gemini", name: "Gemini 2.0 Flash", context: 1048576, inputPerM: 0.1, outputPerM: 0.4, tags: ["fast", "cheap"] },
  { id: "gpt-4.1", provider: "openai", name: "GPT-4.1", context: 1047576, inputPerM: 2, outputPerM: 8, tags: ["flagship"] },
  { id: "gpt-4.1-mini", provider: "openai", name: "GPT-4.1 mini", context: 1047576, inputPerM: 0.4, outputPerM: 1.6, tags: ["fast"] },
  { id: "gpt-4o-mini", provider: "openai", name: "GPT-4o mini", context: 128000, inputPerM: 0.15, outputPerM: 0.6, tags: ["cheap"] },
  { id: "claude-sonnet-4-5", provider: "anthropic", name: "Claude Sonnet 4.5", context: 200000, inputPerM: 3, outputPerM: 15, tags: ["coding", "agents"] },
  { id: "claude-haiku-4-5", provider: "anthropic", name: "Claude Haiku 4.5", context: 200000, inputPerM: 1, outputPerM: 5, tags: ["fast"] },
  { id: "mistral-large-latest", provider: "mistral", name: "Mistral Large", context: 128000, inputPerM: 2, outputPerM: 6, tags: ["multilingual"] },
  { id: "llama-3.3-70b-versatile", provider: "groq", name: "Llama 3.3 70B (Groq)", context: 128000, inputPerM: 0.59, outputPerM: 0.79, tags: ["open-weights", "fast"] },
];
export const PROVIDERS = [
  { id: "gemini", name: "Google Gemini", base: "https://generativelanguage.googleapis.com" },
  { id: "openai", name: "OpenAI", base: "https://api.openai.com/v1" },
  { id: "anthropic", name: "Anthropic", base: "https://api.anthropic.com" },
  { id: "mistral", name: "Mistral", base: "https://api.mistral.ai/v1" },
  { id: "groq", name: "Groq", base: "https://api.groq.com/openai/v1" },
  { id: "custom", name: "Custom (OpenAI-compatible)", base: "" },
] as const;

export function costFor(model: string, promptTokens: number, completionTokens: number) {
  const m = CATALOG.find((c) => c.id === model);
  if (!m) return 0;
  return (promptTokens * m.inputPerM + completionTokens * m.outputPerM) / 1_000_000;
}
export function inferProvider(model: string) {
  if (model.startsWith("gemini")) return "gemini";
  if (model.startsWith("gpt") || /^o\d/.test(model)) return "openai";
  if (model.startsWith("claude")) return "anthropic";
  if (model.startsWith("mistral")) return "mistral";
  if (model.startsWith("llama")) return "groq";
  return "gemini";
}
/** "@openai/gpt-4.1" or "gpt-4.1" → { provider, model } */
export function parseModel(raw: string) {
  if (raw.startsWith("@")) {
    const [p, ...rest] = raw.slice(1).split("/");
    return { provider: p, model: rest.join("/") };
  }
  return { provider: inferProvider(raw), model: raw };
}
