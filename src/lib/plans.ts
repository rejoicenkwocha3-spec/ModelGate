export type PlanId = "free" | "starter" | "pro" | "scale";
export type Plan = {
  id: PlanId; name: string; price: number; tagline: string; requests: number; maxKeys: number; logRetentionDays: number;
  link?: string; amountCents: number; features: string[]; highlight?: boolean;
};

export const PLANS: Plan[] = [
  { id: "free", name: "Developer", price: 0, amountCents: 0, tagline: "Prototype and explore the gateway.", requests: 1000, maxKeys: 2, logRetentionDays: 3,
    features: ["1,000 gateway requests / month", "2 API keys", "Unified chat completions API", "Request logs (3 days)", "PII redaction guardrail", "Community support"] },
  { id: "starter", name: "Starter", price: 47, amountCents: 4700, tagline: "For solo builders shipping a first AI feature.", requests: 50000, maxKeys: 5, logRetentionDays: 14,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    features: ["50,000 requests / month", "5 API keys", "Fallback routing & retries", "Response caching", "Request logs (14 days)", "Email support"] },
  { id: "pro", name: "Pro", price: 57, amountCents: 5700, tagline: "For product teams running AI in production.", requests: 250000, maxKeys: 20, logRetentionDays: 30, highlight: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO,
    features: ["250,000 requests / month", "20 API keys", "Load balancing across providers", "Custom guardrail policies", "Per-key budgets & rate limits", "Prompt versioning", "Request logs (30 days)", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, amountCents: 9700, tagline: "For organisations with high-volume workloads.", requests: 1000000, maxKeys: 100, logRetentionDays: 90,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
    features: ["1,000,000 requests / month", "100 API keys", "Everything in Pro", "Request logs (90 days)", "Usage export", "Dedicated onboarding", "Priority support"] },
];

export const getPlan = (id?: string | null) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const planByAmount = (cents: number) => PLANS.find((p) => p.amountCents === cents && p.price > 0);
