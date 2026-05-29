export const restaurants = [
  {
    id: 'ramen-001',
    name: '豚骨拉面',
    category: '日式拉面',
    image: '/static/food/ramen.svg',
    distance: '800m',
    eta: '步行10分钟',
    perCapita: 32,
    rating: 4.8,
    tags: ['热汤', '重口味', '高满足感'],
    reason: '热汤比鸡汤更适合你，一口下去，疲惫都散了。',
    emotionReason: '你今天明显已经电量归零了，需要一碗能把人捞起来的热汤。'
  },
  {
    id: 'fried-001',
    name: '韩式炸鸡',
    category: '甜辣口味',
    image: '/static/food/chicken.svg',
    distance: '1.1km',
    eta: '约15分钟',
    perCapita: 28,
    rating: 4.6,
    tags: ['快乐暴击', '重口味', '奖励自己'],
    reason: '如果你想和职场的压力正面硬刚，它会是今晚的好队友。',
    emotionReason: '脆皮和甜辣酱负责把今天的憋屈按下暂停键。'
  },
  {
    id: 'hotpot-001',
    name: '重庆小火锅',
    category: '热辣过瘾',
    image: '/static/food/hotpot.svg',
    distance: '1.5km',
    eta: '约18分钟',
    perCapita: 45,
    rating: 4.7,
    tags: ['热辣', '高满足感', '适合发泄'],
    reason: '吃辣可以让坏情绪暂时不一起排队。',
    emotionReason: '适合需要把今天的情绪翻篇的人。'
  },
  {
    id: 'rice-001',
    name: '番茄牛腩饭',
    category: '盖饭',
    image: '/static/food/rice.svg',
    distance: '650m',
    eta: '步行8分钟',
    perCapita: 24,
    rating: 4.5,
    tags: ['管饱', '热乎', '性价比'],
    reason: '热乎、下饭、不贵，属于月末也能有尊严的选择。',
    emotionReason: '今天先把胃照顾好，别让预算继续攻击心情。'
  },
  {
    id: 'salad-001',
    name: '鸡胸藜麦碗',
    category: '轻食',
    image: '/static/food/salad.svg',
    distance: '900m',
    eta: '步行12分钟',
    perCapita: 29,
    rating: 4.4,
    tags: ['清爽', '低负担', '健康'],
    reason: '不寡淡，但吃完不会被负罪感追杀。',
    emotionReason: '适合想控制一下，但又不想委屈自己的晚上。'
  }
]

export const recommendationPack = {
  headline: '热乎 + 重口味 + 高满足感',
  comfortLine: '你今天明显已经电量归零了，热汤比鸡汤更适合你。',
  main: restaurants[0],
  alternatives: [restaurants[1], restaurants[2]]
}
