import { reactive } from 'vue'
import { defaultAnalysis, defaultPersona } from '../mock/ai'
import { recommendationPack } from '../mock/restaurants'

export const appState = reactive({
  moodText: '',
  analysis: { ...defaultAnalysis },
  messages: [],
  recommendation: recommendationPack,
  persona: { ...defaultPersona }
})

export function setMoodText(text) {
  appState.moodText = text.trim()
}

export function setAnalysis(analysis) {
  appState.analysis = analysis
}

export function setRecommendation(recommendation) {
  appState.recommendation = recommendation
}

export function setPersona(persona) {
  appState.persona = persona
}
