import { Router } from 'express'
import { analyzeMood, buildPersona } from '../services/mockAi.js'
import { createRecommendation } from '../services/mockRecommend.js'

const router = Router()

router.post('/', (req, res) => {
  const { text = '', analysis = analyzeMood(text), location } = req.body
  res.json({
    analysis,
    recommendation: createRecommendation(analysis, location),
    persona: buildPersona(analysis)
  })
})

export default router
