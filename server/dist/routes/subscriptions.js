"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const db_1 = __importDefault(require("../db"));
const telebir_1 = require("../telebir");
const router = express_1.default.Router();
router.post('/checkout', async (req, res) => {
    const { planId, returnUrl, tenantId } = req.body;
    if (!planId || !returnUrl || !tenantId)
        return res.status(400).json({ error: 'planId, returnUrl and tenantId required' });
    try {
        // find plan price
        const plan = await db_1.default.plan.findUnique({ where: { id: planId } });
        if (!plan || !plan.priceCents)
            return res.status(400).json({ error: 'invalid plan or free plan' });
        // create pending payment record
        const payment = await db_1.default.payment.create({ data: {
                tenantId,
                amountCents: plan.priceCents,
                currency: plan.currency || 'ETB',
                status: 'pending',
                metadata: { planId }
            } });
        // call Telebir to create checkout session
        const session = await (0, telebir_1.createCheckoutSession)({ amountCents: plan.priceCents, currency: plan.currency, returnUrl, metadata: { tenantId, paymentId: payment.id, planId } });
        // store telebir session id in metadata
        await db_1.default.payment.update({ where: { id: payment.id }, data: { telebirPaymentId: session.sessionId } });
        res.json({ checkoutUrl: session.checkoutUrl });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'checkout_failed', detail: err.message });
    }
});
exports.default = router;
