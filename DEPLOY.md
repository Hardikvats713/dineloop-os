# DineLoop OS — Production Deployment Guide (Vercel + Neon Postgres)

Recommended zero-lock-in stack for launching **10–50 restaurants** with real phone QR scanning, POS billing, KDS, and automated WhatsApp retention.

---

## Step 1: Create Managed PostgreSQL on Neon (Free to Start)
1. Go to [neon.tech](https://neon.tech) and create a project in the **Singapore (`aws-ap-southeast-1`)** or **Mumbai** region.
2. Copy the **Pooled Connection String** (`DATABASE_URL`, ending with `?sslmode=require`).

---

## Step 2: Push Code to GitHub
```bash
git init
git add .
git commit -m "Initial DineLoop OS production build"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repo.
2. Add these **Environment Variables** in Vercel → **Settings → Environment Variables**:

| Variable | Value |
| :--- | :--- |
| `DATABASE_URL` | Your Neon pooled Postgres connection string |
| `NEXT_PUBLIC_APP_URL` | `https://yourdomain.in` (your custom domain) |
| `AUTH_SECRET` | 32+ random characters (e.g. `openssl rand -hex 32`) |
| `CRON_SECRET` | Random secret string (e.g. `openssl rand -hex 24`) |
| `WHATSAPP_PROVIDER` | `mock` initially; switch to `meta` once templates are approved |
| `WHATSAPP_PHONE_NUMBER_ID` | From Meta Developer Console |
| `WHATSAPP_ACCESS_TOKEN` | Permanent System User token from Meta |
| `WHATSAPP_WEBHOOK_VERIFY_TOKEN` | Random verify token string |
| `WHATSAPP_APP_SECRET` | Meta App Secret (verifies `X-Hub-Signature-256`) |
| `GEMINI_API_KEY` | Optional — from Google AI Studio for Hinglish AI Menu Assistant |

3. Click **Deploy**.

---

## Step 4: Push Schema to Production Database
Run once from your computer using your Neon `DATABASE_URL`:
```bash
DATABASE_URL="<your-neon-url>" npx prisma db push
# Optional: seed the demo cafe (brew-house-cafe / owner@brewhouse.in)
DATABASE_URL="<your-neon-url>" npm run db:seed
```

---

## Step 5: Connect Your Custom Domain
1. In Vercel → **Project Settings → Domains**, add `yourdomain.in` (and `www.yourdomain.in`).
2. Add the exact **A** / **CNAME** DNS records shown by Vercel at your domain registrar.
3. Wait for SSL (automatic, usually 2–5 minutes).
4. Once live, Table QR codes printed from `/dashboard/tables` will automatically use `https://yourdomain.in/r/<slug>?table=<token>`.

---

## Step 6: Verify Daily Cron & Live Health
* Health check: `https://yourdomain.in/api/health` → should return `{ "status": "ok", "database": "connected" }`.
* `vercel.json` schedules daily **9:00 AM IST** (`03:30 UTC`) birthday sweeps and **9:15 AM IST** (`03:45 UTC`) win-back sweeps automatically using `CRON_SECRET`.
* Privacy Policy & Terms (needed for Meta Business Verification):
  * `https://yourdomain.in/privacy`
  * `https://yourdomain.in/terms`

---

## Step 7: Connect Real Meta WhatsApp Cloud API (When Ready)
1. Create a free app at [developers.facebook.com](https://developers.facebook.com) → **WhatsApp**.
2. Create & approve 3 templates: `welcome_offer`, `birthday_offer`, `winback_offer` with variables `{{1}} name`, `{{2}} restaurant`, `{{3}} code`, `{{4}} offer`.
3. Set Webhook Callback URL to `https://yourdomain.in/api/webhooks/whatsapp` with your `WHATSAPP_WEBHOOK_VERIFY_TOKEN`, and subscribe to `messages`.
4. Update `WHATSAPP_PROVIDER="meta"` in Vercel and redeploy.
