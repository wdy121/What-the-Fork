import { Router } from 'express'
import { searchNearbyRestaurants } from '../services/mockAmap.js'

const router = Router()

router.post('/nearby-restaurants', (req, res) => {
  const { location = { latitude: 31.2304, longitude: 121.4737 } } = req.body
  res.json({
    provider: 'mock-amap',
    location,
    pois: searchNearbyRestaurants(location)
  })
})

router.post('/distance', (req, res) => {
  const { origins = [], destination = null } = req.body
  res.json({
    provider: 'mock-amap',
    destination,
    distances: origins.map((origin, index) => ({
      origin,
      distance: 600 + index * 250,
      duration: 8 + index * 3
    }))
  })
})

export default router
