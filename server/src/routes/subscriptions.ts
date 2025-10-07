import express from 'express'
import prisma from '../db'

const router = express.Router()

// stub: create checkout session with Telebir
router.post('/checkout', async (req, res) => {
  const { planId, returnUrl, tenantId } = req.body
  if (!planId || !returnUrl || !tenantId) return res.status(400).json({ error: 'planId, returnUrl and tenantId required' })

  // TODO: call Telebir API to create a payment session
  const checkoutUrl = `https://telebir.example/checkout?session_id=fake_${Date.now()}`

  res.json({ checkoutUrl })
})

export default router
