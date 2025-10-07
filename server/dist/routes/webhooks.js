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
            const payment = event.data?.object;
            const tenantId = payment?.metadata?.tenantId;
            const amount = payment?.amount;
            // create payment record and update subscription/tenant
            await db_1.default.payment.create({ data: {
                    tenantId: tenantId || '',
                    amountCents: amount || 0,
                    currency: payment?.currency || 'ETB',
                    status: 'succeeded',
                    telebirPaymentId: payment?.id,
                    metadata: payment
                } });
            if (tenantId) {
                await db_1.default.tenant.update({ where: { id: tenantId }, data: { status: 'active' } });
            }
        }
    }
    catch (err) {
        console.error('webhook processing error', err);
    }
    res.status(200).send('ok');
});
exports.default = router;
