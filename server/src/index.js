import express from 'express'
import cors from 'cors'
import aiRoutes from './routes/ai.js'
import amapRoutes from './routes/amap.js'
import recommendRoutes from './routes/recommend.js'

const app = express()
const port = process.env.PORT || 8787

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ ok: true, name: '吃啥啊 API', version: '0.1.0' })
})

app.use('/api/ai', aiRoutes)
app.use('/api/amap', amapRoutes)
app.use('/api/recommend', recommendRoutes)

app.listen(port, () => {
  console.log(`Chisha-a API listening on http://localhost:${port}`)
})
