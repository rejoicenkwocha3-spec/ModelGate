# Deploying ModelGate on Hostinger

ModelGate is a **Next.js 15 (Node.js) app** backed by **Supabase**. It is not a static site: the gateway API, Stripe webhook and authenticated dashboard run server-side, so you need Hostinger's **Node.js Web App hosting** (Business/Cloud plans) or a **VPS**. Classic shared PHP hosting cannot run it.

## 0. One-time Supabase setup (required)
1. Open your Supabase project → **SQL Editor** → paste and run [`supabase/migrations/001_init.sql`](supabase/migrations/001_init.sql).
2. **Authentication → URL Configuration**: set *Site URL* to `https://your-domain.com` and add `https://your-domain.com/auth/callback` to *Redirect URLs*.
3. **Project Settings → API**: copy the **service_role** key (server only – never in the browser).
4. Optional: **Authentication → Providers → Email**: leave "Confirm email" on (recommended). Configure custom SMTP for reliable delivery.

## 1. Option A – Hostinger Node.js Web App (hPanel)
1. hPanel → **Websites → Add website → Node.js Apps** → import from GitHub: `rejoicenkwocha3-spec/ModelGate` (branch you want to deploy).
2. Framework preset: **Next.js** (or "Other"). Node version **20 or 22**.
3. Build command: `npm install && npm run build`
4. Start command: `npm start` (runs `node server.js`, which binds Hostinger's `PORT`). Entry file: `server.js`.
5. **Environment variables** → add everything from [`.env.example`](.env.example) (see table below).
6. Deploy. Point your domain at the app and enable the free SSL certificate.

## 2. Option B – Hostinger VPS
```bash
sudo apt update && sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
sudo npm i -g pm2
git clone https://github.com/rejoicenkwocha3-spec/ModelGate.git && cd ModelGate
cp .env.example .env.local   # fill in real values
npm ci && npm run build
pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
sudo cp deploy/nginx.conf /etc/nginx/sites-available/modelgate   # edit server_name
sudo ln -s /etc/nginx/sites-available/modelgate /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d your-domain.com
```
Update later with `git pull && npm ci && npm run build && pm2 restart modelgate`.

## 3. Environment variables
| Variable | Public? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL, auth redirects, code samples |
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase anon key (safe; RLS protects data) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_PRO` / `_SCALE` | yes | Stripe Payment Links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Public gateway API, Stripe webhook, cache. Without it `/api/v1/*` returns 503 |
| `GEMINI_API_KEY` | **secret** | Powers the built-in Gemini models |
| `GEMINI_DEFAULT_MODEL` | no | Default model, e.g. `gemini-2.5-flash` |
| `ENCRYPTION_SECRET` | **secret** | 32+ random chars; encrypts customers' provider keys. **Changing it makes stored keys unreadable** |
| `STRIPE_WEBHOOK_SECRET` | **secret** | Verifies Stripe webhook signatures |

`NEXT_PUBLIC_*` values are inlined **at build time** – rebuild after changing them.

## 4. Stripe: verified payments
Plan upgrades never trust a redirect. They happen only when Stripe calls our webhook:
1. Stripe Dashboard → **Developers → Webhooks → Add endpoint**: `https://your-domain.com/api/webhooks/stripe`, event `checkout.session.completed`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
2. For each Payment Link set **After payment → redirect** to `https://your-domain.com/dashboard/billing?paid=1` (optional UX).
3. The Billing page opens the links with `client_reference_id=<user id>` so Stripe echoes the account back. The amount ($47/$57/$97) selects the plan; events are de-duplicated in `payment_events`.
4. The links supplied are **test-mode** links. Swap in live links (and a live webhook secret) before taking real payments.

Manual fallback (trusted admin process): `update public.profiles set plan='pro', plan_updated_at=now() where email='user@example.com';` in the Supabase SQL editor.

## 5. Smoke test after deploy
- `GET /api/health` → `{"status":"ok"}`; `/status` shows green checks.
- Sign up → confirm email → dashboard → create key → Playground → see the request in Logs.
- `curl https://your-domain.com/api/v1/chat/completions -H "Authorization: Bearer mg_…" -H "Content-Type: application/json" -d '{"model":"gemini-2.5-flash","messages":[{"role":"user","content":"hi"}]}'`
