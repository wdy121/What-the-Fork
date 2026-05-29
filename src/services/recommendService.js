import { searchNearbyRestaurants } from './amapService'

function scoreRestaurant(restaurant, analysis) {
  const intentScore = restaurant.tags.reduce((score, tag) => {
    return score + (analysis.foodIntent.includes(tag) ? 8 : 0)
  }, 0)
  const budgetScore = analysis.budgetIntent.includes('20') && restaurant.perCapita <= 25 ? 10 : 0
  const rewardScore = analysis.mood.includes('奖励') && restaurant.tags.includes('奖励自己') ? 8 : 0
  const lightScore = analysis.mood.includes('克制') && restaurant.tags.includes('低负担') ? 10 : 0

  return intentScore + budgetScore + rewardScore + lightScore + restaurant.rating
}

export async function createRecommendation(analysis, location) {
  const nearby = await searchNearbyRestaurants(location)
  const sorted = [...nearby].sort((a, b) => scoreRestaurant(b, analysis) - scoreRestaurant(a, analysis))
  const [main, ...rest] = sorted

  return {
    headline: analysis.summary,
    comfortLine: analysis.empathyLine,
    main,
    alternatives: rest.slice(0, 2)
  }
}
