// Upgrade or change subscription plan
router.post('/upgrade', async (req, res) => {
  const { tenantId, planId } = req.body
  if (!tenantId || !planId) return res.status(400).json({ error: 'tenantId and planId required' })
  // End current active subscription if any
  await prisma.subscription.updateMany({ where: { tenantId, status: 'active' }, data: { status: 'cancelled', currentPeriodEnd: new Date() } })
  // Start new subscription
  const sub = await prisma.subscription.create({
    data: {
      tenantId,
      planId,
      status: 'active',
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
    }
  })
  res.json(sub)
})

// Cancel subscription
router.post('/cancel', async (req, res) => {
  const { tenantId } = req.body
  if (!tenantId) return res.status(400).json({ error: 'tenantId required' })
  const result = await prisma.subscription.updateMany({ where: { tenantId, status: 'active' }, data: { status: 'cancelled', currentPeriodEnd: new Date() } })
  res.json({ cancelled: result.count })
})
import express from 'express'
import prisma from '../db'

const router = express.Router()

// List available plans
router.get('/plans', async (req, res) => {
  const plans = await prisma.plan.findMany({ orderBy: { createdAt: 'asc' } })
  res.json(plans)
})

// Get tenant subscriptions
router.get('/subscriptions', async (req, res) => {
  const tenantId = req.query.tenantId as string
  if (!tenantId) return res.status(400).json({ error: 'tenantId required' })
  const subs = await prisma.subscription.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } })
  res.json(subs)
})

// Get billing history (payments) for tenant
router.get('/billing', async (req, res) => {
  const tenantId = req.query.tenantId as string
  if (!tenantId) return res.status(400).json({ error: 'tenantId required' })
  const payments = await prisma.payment.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } })
  // parse metadata
  const enriched = payments.map(p => ({ ...p, metadata: p.metadata ? JSON.parse(p.metadata) : null }))
  res.json(enriched)
})

export default router
