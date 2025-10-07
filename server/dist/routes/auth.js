"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = __importDefault(require("../db"));
const router = express_1.default.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
router.post('/signup', async (req, res) => {
    const { companyName, email, password } = req.body;
    if (!companyName || !email || !password) {
        return res.status(400).json({ error: 'companyName, email and password are required' });
    }
    const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    // create tenant and admin user inside a transaction
    try {
        const passwordHash = await bcrypt_1.default.hash(password, 10);
        const tenant = await db_1.default.tenant.create({
            data: {
                name: companyName,
                slug,
                trialStartsAt: new Date(),
                trialEndsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14) // 14 days trial
            }
        });
        const user = await db_1.default.user.create({
            data: {
                tenantId: tenant.id,
                email,
                passwordHash,
                role: 'admin'
            }
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, tenantId: tenant.id }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ tenantId: tenant.id, userId: user.id, token, trialEndsAt: tenant.trialEndsAt });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'internal_error' });
    }
});
router.post('/login', async (req, res) => {
    const { email, password, tenantSlug } = req.body;
    if (!email || !password)
        return res.status(400).json({ error: 'email and password required' });
    try {
        const where = tenantSlug ? { tenant: { slug: tenantSlug }, email } : { email };
        // find user by email (and optionally tenant slug)
        const user = await db_1.default.user.findFirst({ where });
        if (!user)
            return res.status(401).json({ error: 'invalid_credentials' });
        const match = await bcrypt_1.default.compare(password, user.passwordHash);
        if (!match)
            return res.status(401).json({ error: 'invalid_credentials' });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, tenantId: user.tenantId }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, userId: user.id, tenantId: user.tenantId });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'internal_error' });
    }
});
exports.default = router;
