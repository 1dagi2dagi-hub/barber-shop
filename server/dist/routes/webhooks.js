"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const db_1 = __importDefault(require("../db"));
const telebir_1 = require("../telebir");
const router = express_1.default.Router();
// Telebir webhook endpoint
// Telebir should POST JSON with a signature header 'x-telebir-signature'
router.post('/telebir', express_1.default.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['x-telebir-signature'];
    const secret = process.env.TELEBIR_WEBHOOK_SECRET || '';
    if (!sig || !(0, telebir_1.verifyWebhook)(req.body, sig, secret)) {
        return res.status(401).send('invalid signature');
    }
    let event;
    try {
        event = JSON.parse(req.body.toString());
    }
    catch (err) {
        return res.status(400).send('invalid payload');
    }
    const telebirEventId = event.id;
    if (!telebirEventId)
        return res.status(400).send('missing event id');
    // Idempotency: check if already processed
    const existing = await db_1.default.webhookEvent.findUnique({ where: { telebirEventId } });
    if (existing)
        return res.status(200).send('already processed');
    // store raw event
    await db_1.default.webhookEvent.create({ data: { telebirEventId, eventType: event.type || 'unknown', payload: event } });
    // handle event types
    try {
        if (event.type === 'payment.succeeded') {
            const paymentObj = event.data?.object;
            const telebirPaymentId = paymentObj?.id;
            const metadata = paymentObj?.metadata || {};
            const tenantId = metadata?.tenantId;
            const paymentId = metadata?.paymentId;
            // find matching payment by telebirPaymentId or local payment id
            let localPayment = null;
            if (telebirPaymentId) {
                localPayment = await db_1.default.payment.findFirst({ where: { telebirPaymentId } });
            }
            if (!localPayment && paymentId) {
                localPayment = await db_1.default.payment.findUnique({ where: { id: paymentId } });
            }
            if (!localPayment) {
                // create a record if none exists
                await db_1.default.payment.create({ data: {
                        tenantId: tenantId || '',
                        amountCents: paymentObj?.amount || 0,
                        currency: paymentObj?.currency || 'ETB',
                        status: 'succeeded',
                        telebirPaymentId,
                        metadata: paymentObj
                    } });
            }
            else {
                await db_1.default.payment.update({ where: { id: localPayment.id }, data: { status: 'succeeded', telebirPaymentId: telebirPaymentId || localPayment.telebirPaymentId, metadata: paymentObj } });
            }
            // Activate tenant and create subscription if needed
            if (tenantId) {
                await db_1.default.tenant.update({ where: { id: tenantId }, data: { status: 'active' } });
                // create subscription for tenant if none active
                const existing = await db_1.default.subscription.findFirst({ where: { tenantId, status: 'active' } });
                if (!existing) {
                    const planId = metadata?.planId;
                    await db_1.default.subscription.create({ data: {
                            tenantId,
                            planId: planId || undefined,
                            status: 'active',
                            currentPeriodStart: new Date(),
                            currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30) // 30 days
                        } });
                }
            }
        }
    }
    catch (err) {
        console.error('webhook processing error', err);
    }
    res.status(200).send('ok');
});
exports.default = router;
