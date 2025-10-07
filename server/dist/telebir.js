"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCheckoutSession = createCheckoutSession;
exports.verifyWebhook = verifyWebhook;
// Telebir adapter stub
const crypto_1 = __importDefault(require("crypto"));
const TELEBIR_API_URL = process.env.TELEBIR_API_URL || 'https://api.telebir.example';
const TELEBIR_API_KEY = process.env.TELEBIR_API_KEY || process.env.TELEBIR_API_KEY || '';
async function createCheckoutSession({ amountCents, currency, returnUrl, metadata }) {
    // Example Telebir API call. Adjust fields per Telebir docs.
    const body = {
        amount: amountCents,
        currency: currency || 'ETB',
        return_url: returnUrl,
        metadata
    };
    const res = await fetch(`${TELEBIR_API_URL}/checkout/sessions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${TELEBIR_API_KEY}`
        },
        body: JSON.stringify(body)
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`telebir create session failed: ${res.status} ${text}`);
    }
    const data = await res.json();
    // Expecting Telebir to return { id, checkout_url }
    return { sessionId: data.id, checkoutUrl: data.checkout_url || data.checkoutUrl };
}
function verifyWebhook(payload, signature, secret) {
    if (!secret)
        return false;
    const hmac = crypto_1.default.createHmac('sha256', secret);
    hmac.update(payload);
    const expected = hmac.digest('hex');
    // signature may include prefix like 'sha256='
    const sig = signature.replace(/^sha256=/, '');
    return crypto_1.default.timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}
