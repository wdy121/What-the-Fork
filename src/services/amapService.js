import { restaurants } from '../mock/restaurants'

export async function getUserLocation() {
  return new Promise((resolve) => {
    if (!uni.getLocation) {
      resolve({ latitude: 31.2304, longitude: 121.4737, source: 'mock' })
      return
    }

    uni.getLocation({
      type: 'gcj02',
      success: (res) => resolve({ latitude: res.latitude, longitude: res.longitude, source: 'wechat' }),
      fail: () => resolve({ latitude: 31.2304, longitude: 121.4737, source: 'mock' })
    })
  })
}

export async function searchNearbyRestaurants(location) {
  return Promise.resolve(
    restaurants.map((item) => ({
      ...item,
      location
    }))
  )
}

export function calculateDistanceLabel(distanceMeters) {
  if (distanceMeters < 1000) {
    return `${distanceMeters}m`
  }
  return `${(distanceMeters / 1000).toFixed(1)}km`
}
