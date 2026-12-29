import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { rateLimit } from 'express-rate-limit'
import { fileURLToPath } from 'node:url'
import { cleanMessage } from './message.js'

const app = express()
const port = Number(process.env.PORT || 5050)
const online = process.env.NODE_ENV === 'production'
const uri = process.env.MONGO_URI
if (!uri) {
  console.error('Missing MONGO_URI. Check backend/.env or your hosting settings.')
  process.exit(1)
}

// In class, React and Express have different ports.
// The hosted page and its API share one address.
if (!online) {
  const origin = process.env.CLIENT_ORIGIN
  if (!origin) {
    console.error('Missing CLIENT_ORIGIN in backend/.env')
    process.exit(1)
  }
  app.use(cors({ origin }))
}
app.disable('x-powered-by')
app.use(express.json({ limit: '2kb' }))

// A small shared limit for this short classroom demo.
const limitPosts = rateLimit({
  windowMs: 60_000, limit: 60,
  keyGenerator: () => 'class',
  message: { error: 'Please wait one minute and try again.' }
})
const Message = mongoose.model('Message', {
  text: { type: String, required: true, maxlength: 80 }
})

app.get('/api/health', (req, res) => {
  const ready = mongoose.connection.readyState === 1
  res.status(ready ? 200 : 503).json({ database: ready ? 'connected' : 'offline' })
})

// READ: return the ten most recent messages, newest first.
app.get('/api/messages', async (req, res) => {
  const rows = await Message.find().sort({ _id: -1 }).limit(10)
  res.json(rows)
})

// CREATE: check the type, clean the text, then check the length.
app.post('/api/messages', limitPosts, async (req, res) => {
  if (!req.is('application/json')) {
    return res.status(415).json({ error: 'Choose JSON in Postman.' })
  }
  const text = cleanMessage(req.body?.text)
  if (!text || text.length > 80) {
    return res.status(400).json({ error: 'Enter 1 to 80 characters.' })
  }
  const saved = await Message.create({ text })
  res.status(201).json(saved)
})

app.use('/api', (req, res) => res.status(404).json({ error: 'Check the API path.' }))
if (online) {
  const folder = fileURLToPath(new URL('../frontend/dist/', import.meta.url))
  app.use(express.static(folder))
}
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' })
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large.' })
  res.status(500).json({ error: 'Cannot reach the database. Check the backend.' })
})

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 6000 })
  await Message.init()
  console.log('MongoDB connected')
  app.listen(port, online ? '0.0.0.0' : '127.0.0.1', () => console.log('API ready on port ' + port))
} catch {
  console.error('Database unavailable. Check MongoDB and MONGO_URI.')
  process.exit(1)
}
