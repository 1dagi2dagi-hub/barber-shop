"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCheckoutSession = createCheckoutSession;
exports.verifyWebhook = verifyWebhook;
// Telebir adapter stub
const crypto_1 = __importDefault(require("crypto"));
async function createCheckoutSession({ amountCents, currency, returnUrl, metadata }) {
    // Implement actual Telebir API call here
    // This is a stub that returns a fake checkout URL
    return { checkoutUrl: `https://telebir.example/checkout?session_id=fake_${Date.now()}` };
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
