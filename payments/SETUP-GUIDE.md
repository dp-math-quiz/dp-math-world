# DP MATH WORLD — Razorpay + Cloudflare Worker Setup Guide (₹0/month Server)

> **Status:** Dormant blueprint only. Live site stays safely in **FREE Mode** until you complete Razorpay KYC, test thoroughly in Test Mode, and ask to go live.

## 1. Razorpay Account Setup
1. Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com/) and complete **KYC** (PAN + Bank Account + Aadhaar; takes 1–3 working days).
2. Confirm your live policy pages are visible (already live on `dpmathworld.in`: `About & Contact`, `Terms`, `Privacy`, `Refund`).
3. Start in **Test Mode** → **Settings → API Keys → Generate Test Key**. Copy `key_id` (`rzp_test_...`) and `key_secret`.
4. Go to **Settings → Webhooks → Add New Webhook**:
   - URL: `https://dp-math-world-payments.<your-subdomain>.workers.dev/razorpay-webhook`
   - Events: `order.paid`, `payment.captured`
   - Secret: create a strong random string (save as `RAZORPAY_WEBHOOK_SECRET`).

## 2. Dedicated Firebase Service Account (Spark Free Plan Works!)
1. Open Firebase Console → **Project Settings → Service Accounts**.
2. Click **Generate new private key** (JSON file). Keep it strictly private — NEVER commit it to GitHub!

## 3. Deploy Cloudflare Worker (Free Tier: 100,000 req/day)
1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com/).
2. Inside this `payments/` folder:
   ```bash
   npx wrangler login
   npx wrangler secret put RAZORPAY_KEY_ID
   npx wrangler secret put RAZORPAY_KEY_SECRET
   npx wrangler secret put RAZORPAY_WEBHOOK_SECRET
   npx wrangler secret put FIREBASE_PROJECT_ID
   npx wrangler secret put FIREBASE_WEB_API_KEY
   npx wrangler secret put FIREBASE_SERVICE_ACCOUNT
   npx wrangler deploy
   ```
3. Verify health endpoint: `https://dp-math-world-payments.<your-subdomain>.workers.dev/health` → `{"ok":true,...}`.

## 4. Test Mode → Live Mode Checklist
- Wire Checkout button inside `index.html` using `https://checkout.razorpay.com/v1/checkout.js` calling `/create-order` and `/verify-payment`.
- Run a **₹29 Test Mode** school pack payment (test UPI `success@razorpay`) and confirm `entitlements/{uid}` unlocks automatically in `< 2 sec`.
- Test duplicate webhook delivery → confirm `razorpay_payments/{paymentId}` prevents double-extending days.
- Swap `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` to **Live Mode** keys, test one real `₹29` payment, then toggle **Payment Mode ON** in Admin Panel!

## Prices Configured (Authoritative Server-Side)
- **School Packs** (`class5`–`class12`, `kerala-scert`): **₹29 / 30 days** (`2900` paise)
- **Competitive Exams** (`ssc`, `ctet`, `rrb`, `banking`, `upsc`, `kerala-psc`): **₹99 / 30 days** (`9900` paise)
- **Strong Base Maths Bundle** (`foundation`): **₹299 / 365 days** (`29900` paise)
