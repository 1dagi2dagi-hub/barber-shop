import express from 'express'
import crypto from 'crypto'
import prisma from '../db'
import { verifyWebhook } from '../telebir'

const router = express.Router()

// Telebir webhook endpoint
// Telebir should POST JSON with a signature header 'x-telebir-signature'
router.post('/telebir', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['x-telebir-signature'] as string | undefined
  const secret = process.env.TELEBIR_WEBHOOK_SECRET || ''

  if (!sig || !verifyWebhook(req.body as Buffer, sig, secret)) {
    return res.status(401).send('invalid signature')
  }

  let event
  try {
    event = JSON.parse(req.body.toString())
  } catch (err) {
    return res.status(400).send('invalid payload')
  }

  const telebirEventId = event.id
  if (!telebirEventId) return res.status(400).send('missing event id')

  // Idempotency: check if already processed
  const existing = await prisma.webhookEvent.findUnique({ where: { telebirEventId } })
  if (existing) return res.status(200).send('already processed')

  // store raw event
  await prisma.webhookEvent.create({ data: { telebirEventId, eventType: event.type || 'unknown', payload: event } })

  // handle event types
  try {
    if (event.type === 'payment.succeeded') {
      const payment = event.data?.object
      const tenantId = payment?.metadata?.tenantId
      const amount = payment?.amount

      // create payment record and update subscription/tenant
      await prisma.payment.create({ data: {
        tenantId: tenantId || '',
        amountCents: amount || 0,
        currency: payment?.currency || 'ETB',
        status: 'succeeded',
        telebirPaymentId: payment?.id,
        metadata: payment
      }})

      if (tenantId) {
        await prisma.tenant.update({ where: { id: tenantId }, data: { status: 'active' } })
      }
    }
  } catch (err) {
    console.error('webhook processing error', err)
  }

  res.status(200).send('ok')
})

export default router
