import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import multer from 'multer'
import { connectDB } from './config/db.js'
import careersRouter from './routes/careers.js'
import insightsRouter from './routes/insights.js'
import contactRouter from './routes/contact.js'

const app = express()
const port = process.env.PORT || 5000

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:3000,http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
  }),
)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'sofsure-backend' })
})

app.use('/api/careers', careersRouter)
app.use('/api/insights', insightsRouter)
app.use('/api/contact', contactRouter)

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message })
  }
  if (err?.message === 'Only PDF resume files are allowed') {
    return res.status(400).json({ message: err.message })
  }
  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'Origin not allowed by CORS' })
  }
  console.error(err)
  return res.status(500).json({ message: 'Internal server error' })
})

try {
  await connectDB()
  app.listen(port, () => {
    console.log(`Sofsure backend listening on http://localhost:${port}`)
  })
} catch (err) {
  console.error('Failed to start server:', err.message)
  process.exit(1)
}