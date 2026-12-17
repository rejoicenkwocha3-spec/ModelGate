export const LEGAL: Record<string, { title: string; md: string }> = {
  "privacy-policy": { title: "Privacy Policy", md: `
*Last updated: December 2026. This is a template provided for convenience; have it reviewed by counsel before relying on it.*

## What we collect
- **Account data:** email address, name and company you provide at sign-up.
- **Usage data:** gateway request metadata (model, tokens, latency, cost) and, subject to your guardrail settings, request and response content.
- **Provider credentials** you add, stored encrypted.

## How we use it
To operate the service, enforce plan limits, provide analytics to you, secure the platform and communicate about your account.

## Sharing
Requests are forwarded to the model providers you select. We use Supabase for hosting and authentication and Stripe for payments. We do not sell personal data.

## Retention
Request logs are retained according to your plan. You can request deletion of your account and data by contacting us.

## Your rights
Depending on your location you may have rights to access, correct, export or delete your data.

## Contact
Use the [contact page](/contact).` },
  terms: { title: "Terms of Service", md: `
*Last updated: December 2026. Template — review with counsel.*

## Using ModelGate
You must be authorised to enter this agreement and use the service lawfully. You are responsible for activity under your account and API keys.

## Acceptable use
No unlawful content, abuse of upstream providers, attempts to breach other tenants’ data, or circumvention of plan limits. Upstream providers’ terms also apply to your requests.

## Plans and payments
Paid plans are billed through Stripe. Plan changes take effect after payment is confirmed by Stripe. Fees are non-refundable except where law requires.

## Availability
The service is provided “as is”. We do not guarantee uninterrupted operation or any specific uptime.

## Liability
To the extent permitted by law, our liability is limited to the fees you paid in the preceding three months.

## Changes
We may update these terms; continued use means acceptance.` },
  "cookie-policy": { title: "Cookie Policy", md: `
*Last updated: December 2026. Template — review with counsel.*

## Cookies we set
- **Authentication cookies** (Supabase) that keep you signed in. These are strictly necessary.

## Cookies we don’t set
We do not currently set advertising or cross-site tracking cookies.

## Control
You can clear cookies in your browser at any time; you will be signed out.` },
  dpa: { title: "Data Processing Addendum", md: `
*Template summary — a signed DPA requires legal review.*

## Roles
You are the controller of the content you send through the gateway. ModelGate acts as a processor on your instructions.

## Subprocessors
- Supabase (database, authentication)
- Your hosting provider
- The model providers you configure
- Stripe (payments)

## Security measures
Provider credentials are encrypted with AES-256-GCM; API keys are stored as SHA-256 hashes; tenant data is isolated using Postgres Row Level Security.

## Deletion
On request or account closure we delete account data, subject to legal obligations.

For an executed DPA, use the [contact page](/contact).` },
};
