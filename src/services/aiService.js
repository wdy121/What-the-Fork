import { analyzeMood, buildAiReply, buildPersona, seedMessages } from '../mock/ai'

export async function analyzeUserMood(text) {
  return Promise.resolve(analyzeMood(text))
}

export async function sendChatMessage(messages, userText, analysis) {
  const userMessage = {
    id: `user-${Date.now()}`,
    role: 'user',
    content: userText
  }
  const assistantMessage = {
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    content: buildAiReply(userText, analysis)
  }

  return Promise.resolve([...messages, userMessage, assistantMessage])
}

export async function createInitialMessages(moodText, analysis) {
  if (!moodText) {
    return Promise.resolve(seedMessages)
  }

  return sendChatMessage(seedMessages, moodText, analysis)
}

export async function createPersona(analysis) {
  return Promise.resolve(buildPersona(analysis))
}

export function createStreamPlaceholder() {
  return {
    enabled: false,
    async *streamReply() {
      yield ''
    }
  }
}
