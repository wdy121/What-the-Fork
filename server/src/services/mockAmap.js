import { restaurants } from './mockRestaurants.js'

export function searchNearbyRestaurants(location) {
  return restaurants.map((item) => ({
    ...item,
    location
  }))
}
