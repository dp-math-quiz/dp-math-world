/**
 * DP MATH WORLD — Razorpay + Firebase Firestore Auto-Unlock Worker
 * Runs on Cloudflare Workers Free Tier (100,000 req/day, ₹0/month).
 * Works on Firebase Spark Free Plan (no Blaze upgrade required!).
 *
 * Required Worker Secrets (set via `wrangler secret put <NAME>`, NEVER commit values!):
 *   - RAZORPAY_KEY_ID          (rzp_test_... or rzp_live_...)
 *   - RAZORPAY_KEY_SECRET      (Razorpay API secret)
 *   - RAZORPAY_WEBHOOK_SECRET  (Razorpay webhook secret)
 *   - FIREBASE_PROJECT_ID      (e.g. dp-math-world-xxxx)
 *   - FIREBASE_WEB_API_KEY     (Firebase Web API key for Auth token verification)
 *   - FIREBASE_SERVICE_ACCOUNT (Full JSON key of a dedicated service account)
 *
 * Endpoints:
 *   POST /create-order       — Authenticated student starts checkout (fixed server price!)
 *   POST /verify-payment     — Verifies HMAC signature & unlocks entitlements/{uid} immediately
 *   POST /razorpay-webhook   — Backup webhook (unlocks even if student closes browser tab!)
 *   GET  /health             — Simple health check
 */

const ALLOWED_ORIGINS = new Set([
  'https://dpmathworld.in',
  'https://www.dpmathworld.in',
]);

// Server-side authoritative pricing (in paise). NEVER trust client-sent amounts!
const PACK_PRICES = {
  class5:       { amountPaise: 2900,  days: 30,  label: 'Class 5 Pack' },
  class6:       { amountPaise: 2900,  days: 30,  label: 'Class 6 Pack' },
  class7:       { amountPaise: 2900,  days: 30,  label: 'Class 7 Pack' },
  class8:       { amountPaise: 2900,  days: 30,  label: 'Class 8 Pack' },
  class9:       { amountPaise: 2900,  days: 30,  label: 'Class 9 Pack' },
  class10:      { amountPaise: 2900,  days: 30,  label: 'Class 10 Pack' },
  class11:      { amountPaise: 2900,  days: 30,  label: 'Class 11 Pack' },
  class12:      { amountPaise: 2900,  days: 30,  label: 'Class 12 Pack' },
  'kerala-scert': { amountPaise: 2900, days: 30, label: 'Kerala SCERT Pack' },
  ssc:          { amountPaise: 9900,  days: 30,  label: 'SSC Pack' },
  ctet:         { amountPaise: 9900,  days: 30,  label: 'CTET Pack' },
  rrb:          { amountPaise: 9900,  days: 30,  label: 'RRB Pack' },
  banking:      { amountPaise: 9900,  days: 30,  label: 'Banking Pack' },
  upsc:         { amountPaise: 9900,  days: 30,  label: 'UPSC CSAT Pack' },
  'kerala-psc': { amountPaise: 9900,  days: 30,  label: 'Kerala PSC Pack' },
  foundation:   { amountPaise: 29900, days: 365, label: 'Strong Base Maths Bundle' },
};

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : 'https://dpmathworld.in';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

function jsonResp(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  });
}

function b64url(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmacSha256Hex(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Verify Firebase Auth ID token using Firebase Auth REST lookup (zero external deps!)
async function verifyFirebaseUser(authHeader, env) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken) return null;
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(env.FIREBASE_WEB_API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const user = data && data.users && data.users[0];
  if (!user || !user.localId) return null;
  return { uid: user.localId, email: user.email || '' };
}

// Obtain short-lived Google OAuth2 access token from Service Account JSON
let cachedToken = { token: '', exp: 0 };
async function getFirestoreAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken.token && cachedToken.exp > now + 60) return cachedToken.token;
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = `${header}.${claim}`;
  const pem = sa.private_key.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s+/g, '');
  const keyBytes = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey(
    'pkcs8',
    keyBytes.buffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cryptoKey, new TextEncoder().encode(unsigned));
  const jwt = `${unsigned}.${b64url(sig)}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  });
  if (!res.ok) throw new Error('OAuth2 token exchange failed');
  const data = await res.json();
  cachedToken = { token: data.access_token, exp: now + (data.expires_in || 3500) };
  return cachedToken.token;
}

function razorpayAuthHeader(env) {
  return 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
}

// Idempotent Firestore pack unlock (extends existing expiry cleanly!)
async function unlockPackInFirestore(env, { uid, packId, paymentId, orderId, amountPaise }) {
  const pack = PACK_PRICES[packId];
  if (!pack) throw new Error('Invalid packId');
  const token = await getFirestoreAccessToken(env);
  const base = `https://firestore.googleapis.com/v1/projects/${env.FIREBASE_PROJECT_ID}/databases/(default)/documents`;
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  // 1) Idempotency check: skip if paymentId already recorded
  const payUrl = `${base}/razorpay_payments/${encodeURIComponent(paymentId)}`;
  const existingPay = await fetch(payUrl, { headers });
  if (existingPay.ok) return { alreadyProcessed: true };

  // 2) Read current entitlements/{uid}
  const entUrl = `${base}/entitlements/${encodeURIComponent(uid)}`;
  const entRes = await fetch(entUrl, { headers });
  const nowMs = Date.now();
  let currentExpMs = nowMs;
  if (entRes.ok) {
    const entDoc = await entRes.json();
    const prev = entDoc.fields?.packs?.mapValue?.fields?.[packId]?.timestampValue;
    if (prev) {
      const parsed = Date.parse(prev);
      if (!Number.isNaN(parsed) && parsed > nowMs) currentExpMs = parsed;
    }
  }
  const newExpiryIso = new Date(currentExpMs + pack.days * 86400 * 1000).toISOString();

  // 3) Commit BOTH entitlements/{uid} update AND razorpay_payments/{paymentId} audit record atomically
  const commitRes = await fetch(`${base}:commit`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      writes: [
        {
          update: {
            name: `projects/${env.FIREBASE_PROJECT_ID}/databases/(default)/documents/entitlements/${uid}`,
            fields: {
              packs: { mapValue: { fields: { [packId]: { timestampValue: newExpiryIso } } } },
              updatedAt: { timestampValue: new Date(nowMs).toISOString() },
            },
          },
          updateMask: { fieldPaths: [`packs.\`${packId}\``, 'updatedAt'] },
        },
        {
          update: {
            name: `projects/${env.FIREBASE_PROJECT_ID}/databases/(default)/documents/razorpay_payments/${paymentId}`,
            fields: {
              uid: { stringValue: uid },
              packId: { stringValue: packId },
              orderId: { stringValue: orderId },
              amountPaise: { integerValue: String(amountPaise) },
              newExpiry: { timestampValue: newExpiryIso },
              createdAt: { timestampValue: new Date(nowMs).toISOString() },
            },
          },
          currentDocument: { exists: false },
        },
      ],
    }),
  });
  if (!commitRes.ok) throw new Error(`Firestore commit failed: ${await commitRes.text()}`);
  return { alreadyProcessed: false, expiresAt: newExpiryIso };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResp({ ok: true, service: 'dp-math-world-payments' }, 200, origin);
    }

    try {
      // 1) POST /create-order
      if (url.pathname === '/create-order' && request.method === 'POST') {
        const user = await verifyFirebaseUser(request.headers.get('Authorization'), env);
        if (!user) return jsonResp({ error: 'Unauthorized' }, 401, origin);

        const body = await request.json();
        const packId = String(body.packId || '').trim();
        const pack = PACK_PRICES[packId];
        if (!pack) return jsonResp({ error: 'Invalid packId' }, 400, origin);

        const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: { Authorization: razorpayAuthHeader(env), 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: pack.amountPaise,
            currency: 'INR',
            receipt: `dp_${packId}_${Date.now()}`.slice(0, 40),
            notes: { uid: user.uid, packId, email: user.email },
          }),
        });
        if (!orderRes.ok) return jsonResp({ error: 'Order creation failed' }, 502, origin);
        const order = await orderRes.json();
        return jsonResp({
          orderId: order.id,
          amount: order.amount,
          currency: order.currency,
          keyId: env.RAZORPAY_KEY_ID,
          packLabel: pack.label,
        }, 200, origin);
      }

      // 2) POST /verify-payment
      if (url.pathname === '/verify-payment' && request.method === 'POST') {
        const user = await verifyFirebaseUser(request.headers.get('Authorization'), env);
        if (!user) return jsonResp({ error: 'Unauthorized' }, 401, origin);

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
          return jsonResp({ error: 'Missing payment fields' }, 400, origin);
        }
        const expected = await hmacSha256Hex(env.RAZORPAY_KEY_SECRET, `${razorpay_order_id}|${razorpay_payment_id}`);
        if (!timingSafeEqualHex(expected, razorpay_signature)) {
          return jsonResp({ error: 'Invalid signature' }, 403, origin);
        }

        const orderRes = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpay_order_id)}`, {
          headers: { Authorization: razorpayAuthHeader(env) },
        });
        if (!orderRes.ok) return jsonResp({ error: 'Order lookup failed' }, 502, origin);
        const order = await orderRes.json();
        if (order.notes?.uid !== user.uid) return jsonResp({ error: 'Order user mismatch' }, 403, origin);
        const packId = order.notes?.packId;
        if (!PACK_PRICES[packId] || order.amount !== PACK_PRICES[packId].amountPaise) {
          return jsonResp({ error: 'Order amount mismatch' }, 400, origin);
        }

        const out = await unlockPackInFirestore(env, {
          uid: user.uid,
          packId,
          paymentId: razorpay_payment_id,
          orderId: razorpay_order_id,
          amountPaise: order.amount,
        });
        return jsonResp({ ok: true, packId, ...out }, 200, origin);
      }

      // 3) POST /razorpay-webhook (backup unlock if tab closed mid-payment)
      if (url.pathname === '/razorpay-webhook' && request.method === 'POST') {
        const rawBody = await request.text();
        const sig = request.headers.get('x-razorpay-signature') || '';
        const expected = await hmacSha256Hex(env.RAZORPAY_WEBHOOK_SECRET, rawBody);
        if (!timingSafeEqualHex(expected, sig)) {
          return new Response('Invalid signature', { status: 403 });
        }
        const event = JSON.parse(rawBody);
        if (event.event === 'order.paid' || event.event === 'payment.captured') {
          const payment = event.payload?.payment?.entity;
          const order = event.payload?.order?.entity;
          const uid = (order?.notes?.uid || payment?.notes?.uid || '').trim();
          const packId = (order?.notes?.packId || payment?.notes?.packId || '').trim();
          if (uid && PACK_PRICES[packId] && payment?.id && payment?.amount === PACK_PRICES[packId].amountPaise) {
            await unlockPackInFirestore(env, {
              uid,
              packId,
              paymentId: payment.id,
              orderId: payment.order_id || order?.id || '',
              amountPaise: payment.amount,
            });
          }
        }
        return new Response('ok', { status: 200 });
      }

      return jsonResp({ error: 'Not found' }, 404, origin);
    } catch (err) {
      return jsonResp({ error: 'Internal error' }, 500, origin);
    }
  },
};
