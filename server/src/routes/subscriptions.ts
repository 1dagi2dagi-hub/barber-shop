import express from 'express'
import prisma from '../db'
import { createCheckoutSession } from '../telebir'

const router = express.Router()

router.post('/checkout', async (req, res) => {
  const { planId, returnUrl, tenantId } = req.body
  if (!planId || !returnUrl || !tenantId) return res.status(400).json({ error: 'planId, returnUrl and tenantId required' })

  try {
    // find plan price
    const plan = await prisma.plan.findUnique({ where: { id: planId } })
    if (!plan || !plan.priceCents) return res.status(400).json({ error: 'invalid plan or free plan' })

    // create pending payment record
    const payment = await prisma.payment.create({ data: {
      tenantId,
      amountCents: plan.priceCents,
      currency: plan.currency || 'ETB',
      status: 'pending',
      metadata: { planId }
    } })

    // call Telebir to create checkout session
    const session = await createCheckoutSession({ amountCents: plan.priceCents, currency: plan.currency, returnUrl, metadata: { tenantId, paymentId: payment.id, planId } })

    // store telebir session id in metadata
    await prisma.payment.update({ where: { id: payment.id }, data: { telebirPaymentId: session.sessionId } })

    res.json({ checkoutUrl: session.checkoutUrl })
  } catch (err: any) {
    console.error(err)
    res.status(500).json({ error: 'checkout_failed', detail: err.message })
  }
})

export default router
