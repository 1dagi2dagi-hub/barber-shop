import React, { useEffect, useState } from 'react'
import paymentService from '../services/paymentService'

export default function SubscriptionPage() {
  const [plans, setPlans] = useState<any[]>([])
  const [payments, setPayments] = useState<any[]>([])
  const tenantId = localStorage.getItem('tenantId') || ''

  useEffect(() => {
    async function load() {
      const p = await paymentService.getPlans()
      setPlans(p)
      if (tenantId) {
        const b = await paymentService.getBilling(tenantId)
        setPayments(b)
      }
    }
    load()
  }, [tenantId])

  const handleSubscribe = async (planId: string) => {
    const returnUrl = window.location.href
    const res = await paymentService.checkout(planId, returnUrl, tenantId)
    if (res.checkoutUrl) {
      window.location.href = res.checkoutUrl
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Plans</h2>
      <div style={{ display: 'flex', gap: 16 }}>
        {plans.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: 12 }}>
            <h3>{p.name}</h3>
            <p>{p.priceCents ? (p.priceCents / 100).toFixed(2) : 'Free'} {p.currency}</p>
            <button onClick={() => handleSubscribe(p.id)}>Subscribe</button>
          </div>
        ))}
      </div>

      <h2>Billing history</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Date</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          {payments.map(pm => (
            <tr key={pm.id}>
              <td>{new Date(pm.createdAt).toLocaleString()}</td>
              <td>{pm.amountCents ? (pm.amountCents/100).toFixed(2) : ''} {pm.currency}</td>
              <td>{pm.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
