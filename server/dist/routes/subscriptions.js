"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// stub: create checkout session with Telebir
router.post('/checkout', async (req, res) => {
    const { planId, returnUrl, tenantId } = req.body;
    if (!planId || !returnUrl || !tenantId)
        return res.status(400).json({ error: 'planId, returnUrl and tenantId required' });
    // TODO: call Telebir API to create a payment session
    const checkoutUrl = `https://telebir.example/checkout?session_id=fake_${Date.now()}`;
    res.json({ checkoutUrl });
});
exports.default = router;
