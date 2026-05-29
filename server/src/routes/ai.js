import { Router } from 'express'
import { analyzeMood, buildAiReply, buildPersona, promptTemplate } from '../services/mockAi.js'

const router = Router()

router.get('/prompt-template', (_req, res) => {
  res.json(promptTemplate)
})

router.post('/analyze', (req, res) => {
  const { text = '' } = req.body
  res.json({
    analysis: analyzeMood(text)
  })
})

router.post('/chat', (req, res) => {
  const { message = '', analysis = analyzeMood(message), messages = [] } = req.body
  const assistant = {
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    content: buildAiReply(message, analysis)
  }

  res.json({
    messages: [
      ...messages,
      { id: `user-${Date.now()}`, role: 'user', content: message },
      assistant
    ],
    streamReady: false
  })
})

router.post('/persona', (req, res) => {
  const { analysis } = req.body
  res.json({
    persona: buildPersona(analysis || analyzeMood('今天有点累'))
  })
})

export default router
