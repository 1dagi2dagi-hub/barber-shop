import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../db'

const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret'

router.post('/signup', async (req, res) => {
  const { companyName, email, password } = req.body
  if (!companyName || !email || !password) {
    return res.status(400).json({ error: 'companyName, email and password are required' })
  }

  const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  // create tenant and admin user inside a transaction
  try {
    const passwordHash = await bcrypt.hash(password, 10)
    const tenant = await prisma.tenant.create({
      data: {
        name: companyName,
        slug,
        trialStartsAt: new Date(),
        trialEndsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14) // 14 days trial
      }
    })

    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        email,
        passwordHash,
        role: 'admin'
      }
    })

    const token = jwt.sign({ userId: user.id, tenantId: tenant.id }, JWT_SECRET, { expiresIn: '7d' })

    res.json({ tenantId: tenant.id, userId: user.id, token, trialEndsAt: tenant.trialEndsAt })
  } catch (err: any) {
    console.error(err)
    res.status(500).json({ error: 'internal_error' })
  }
})

router.post('/login', async (req, res) => {
  const { email, password, tenantSlug } = req.body
  if (!email || !password) return res.status(400).json({ error: 'email and password required' })

  try {
    const where = tenantSlug ? { tenant: { slug: tenantSlug }, email } : { email }
    // find user by email (and optionally tenant slug)
    const user = await prisma.user.findFirst({ where })
    if (!user) return res.status(401).json({ error: 'invalid_credentials' })

    const match = await bcrypt.compare(password, user.passwordHash)
    if (!match) return res.status(401).json({ error: 'invalid_credentials' })

    const token = jwt.sign({ userId: user.id, tenantId: user.tenantId }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, userId: user.id, tenantId: user.tenantId })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'internal_error' })
  }
})

export default router
