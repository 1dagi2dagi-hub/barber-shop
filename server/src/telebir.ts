// Telebir adapter stub
import crypto from 'crypto'

export async function createCheckoutSession({ amountCents, currency, returnUrl, metadata }: any) {
  // Implement actual Telebir API call here
  // This is a stub that returns a fake checkout URL
  return { checkoutUrl: `https://telebir.example/checkout?session_id=fake_${Date.now()}` }
}

export function verifyWebhook(payload: Buffer, signature: string, secret: string) {
  if (!secret) return false
  const hmac = crypto.createHmac('sha256', secret)
  hmac.update(payload)
  const expected = hmac.digest('hex')
  // signature may include prefix like 'sha256='
  const sig = signature.replace(/^sha256=/, '')
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))
}

