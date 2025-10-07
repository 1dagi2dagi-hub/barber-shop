// Telebir adapter stub
import crypto from 'crypto'

const TELEBIR_API_URL = process.env.TELEBIR_API_URL || 'https://api.telebir.example'
const TELEBIR_API_KEY = process.env.TELEBIR_API_KEY || process.env.TELEBIR_API_KEY || ''

export async function createCheckoutSession({ amountCents, currency, returnUrl, metadata }: any) {
  // Example Telebir API call. Adjust fields per Telebir docs.
  const body = {
    amount: amountCents,
    currency: currency || 'ETB',
    return_url: returnUrl,
    metadata
  }

  const res = await fetch(`${TELEBIR_API_URL}/checkout/sessions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TELEBIR_API_KEY}`
    },
    body: JSON.stringify(body)
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`telebir create session failed: ${res.status} ${text}`)
  }

  const data = await res.json()
  // Expecting Telebir to return { id, checkout_url }
  return { sessionId: data.id, checkoutUrl: data.checkout_url || data.checkoutUrl }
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

