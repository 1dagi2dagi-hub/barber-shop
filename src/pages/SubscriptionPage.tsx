import React, { useEffect, useState } from 'react'
import paymentService from '../services/paymentService'

export default function SubscriptionPage() {
  const [plans, setPlans] = useState<any[]>([])
  const [payments, setPayments] = useState<any[]>([])
  const [subs, setSubs] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const tenantId = localStorage.getItem('tenantId') || ''

  useEffect(() => {
    async function load() {
      const p = await paymentService.getPlans()
      setPlans(p)
      if (tenantId) {
        const b = await paymentService.getBilling(tenantId)
        setPayments(b)
        const s = await fetch(`/api/v1/manage/subscriptions?tenantId=${tenantId}`).then(r => r.json())
        setSubs(s)
      }
    }
    load()
  }, [tenantId])

  const currentSub = subs.find((s: any) => s.status === 'active')

  const handleSubscribe = async (planId: string) => {
    const returnUrl = window.location.href
    const res = await paymentService.checkout(planId, returnUrl, tenantId)
    if (res.checkoutUrl) {
      window.location.href = res.checkoutUrl
    }
  }

  const handleUpgrade = async (planId: string) => {
    setLoading(true)
    await paymentService.upgradeSubscription(tenantId, planId)
    window.location.reload()
  }

  const handleCancel = async () => {
    setLoading(true)
    await paymentService.cancelSubscription(tenantId)
    window.location.reload()
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Plans</h2>
      <div style={{ display: 'flex', gap: 16 }}>
        {plans.map(p => {
          const isCurrent = currentSub && currentSub.planId === p.id
          return (
            <div key={p.id} style={{ border: isCurrent ? '2px solid #3f51b5' : '1px solid #ddd', padding: 12 }}>
              <h3>{p.name}</h3>
              <p>{p.priceCents ? (p.priceCents / 100).toFixed(2) : 'Free'} {p.currency}</p>
              {isCurrent ? (
                <span style={{ color: '#3f51b5' }}>Current plan</span>
              ) : currentSub ? (
                <button disabled={loading} onClick={() => handleUpgrade(p.id)}>Change to this plan</button>
              ) : (
                <button disabled={loading} onClick={() => handleSubscribe(p.id)}>Subscribe</button>
              )}
            </div>
          )
        })}
      </div>

      {currentSub && (
        <div style={{ margin: '24px 0' }}>
          <h3>Current subscription</h3>
          <p>Plan: {plans.find(p => p.id === currentSub.planId)?.name || currentSub.planId}</p>
          <p>Status: {currentSub.status}</p>
          <p>Period: {new Date(currentSub.currentPeriodStart).toLocaleDateString()} - {new Date(currentSub.currentPeriodEnd).toLocaleDateString()}</p>
          <button disabled={loading} onClick={handleCancel}>Cancel subscription</button>
        </div>
      )}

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
