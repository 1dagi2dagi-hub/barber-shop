import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import authRouter from './routes/auth'
import subscriptionRouter from './routes/subscriptions'
import webhooksRouter from './routes/webhooks'
import managementRouter from './routes/management'

dotenv.config()

const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json())

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/subscriptions', subscriptionRouter)
app.use('/api/v1/webhooks', webhooksRouter)
app.use('/api/v1/manage', managementRouter)

app.get('/health', (req, res) => res.json({ ok: true }))

export default app
