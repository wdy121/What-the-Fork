export const promptTemplate = {
  system:
    '你是《吃啥啊》的 AI 饭搭子。你像朋友一样说话，温暖、有轻幽默、少废话。先理解情绪，再帮用户快速做吃饭决定。',
  emotionSchema: {
    mood: '用户当前情绪',
    energy: '0-100 的精神电量',
    foodIntent: '饮食倾向',
    budgetIntent: '预算倾向',
    decisionStyle: '推荐表达风格'
  }
}

export const defaultAnalysis = {
  mood: '疲惫纠结',
  energy: 28,
  foodIntent: ['热乎', '重口味', '高满足感'],
  budgetIntent: '适中',
  decisionStyle: '直接给答案，少让用户继续选',
  empathyLine: '你今天明显已经电量归零了，热汤比鸡汤更适合你。',
  summary: '热乎 + 重口味 + 高满足感'
}

export const defaultPersona = {
  name: '情绪型觅食者',
  description: '压力越大，越想用美食把自己从今天捞出来。吃对了是享受，吃错了是最后一根稻草。',
  avatarMood: '抱着热食回血',
  tags: ['高热量爱好者', '心情靠食物救助', '深夜觅食达人'],
  keywords: ['热乎的', '重口味', '高满足感', '犒劳自己', '深夜食堂'],
  shareLine: '我是情绪型觅食者，我的饭搭子说我难搞但要吃好的。'
}

export const quickReplies = [
  '今天累死了',
  '想吃热乎的',
  '想奖励自己',
  '不想动',
  '穷了',
  '减肥但又馋'
]

export const seedMessages = [
  {
    id: 'ai-welcome',
    role: 'assistant',
    content: '嗨，饭点到了。把今天的状态丢给我，我来替你结束“吃啥啊”的内耗。'
  }
]

export function analyzeMood(text = '') {
  const source = text || '今天不知道吃什么'
  const lowBudget = /穷|省钱|便宜|20|预算|月末/.test(source)
  const tired = /累|烦|崩|加班|骂|不想动|疲|困|电量/.test(source)
  const reward = /奖励|犒劳|开心|庆祝|好点|贵/.test(source)
  const hot = /热|汤|暖|火锅|拉面|米线/.test(source)
  const light = /减肥|清淡|轻食|不腻|健康/.test(source)

  if (lowBudget) {
    return {
      mood: tired ? '穷鬼续命中' : '预算警戒中',
      energy: tired ? 24 : 42,
      foodIntent: hot ? ['热乎', '便宜', '管饱'] : ['高性价比', '管饱', '少踩雷'],
      budgetIntent: '20元以内优先',
      decisionStyle: '直接、实在、别画饼',
      empathyLine: '收到，今天进入穷鬼生存模式。我们不追求排面，追求吃完能重新做人。',
      summary: '省钱 + 管饱 + 不费脑'
    }
  }

  if (reward) {
    return {
      mood: '需要被奖励',
      energy: tired ? 35 : 58,
      foodIntent: ['高满足感', '香气明显', '有仪式感'],
      budgetIntent: '可以稍微放宽',
      decisionStyle: '肯定用户值得吃好一点',
      empathyLine: '今天不是随便填肚子，是给自己发一枚热乎乎的精神奖金。',
      summary: '犒劳自己 + 高满足感'
    }
  }

  if (light) {
    return {
      mood: '嘴馋但想克制',
      energy: 46,
      foodIntent: ['清爽', '低负担', '有味道'],
      budgetIntent: '适中',
      decisionStyle: '别太苦行，要允许一点快乐',
      empathyLine: '你不是不想吃，是想吃完别被负罪感追着跑。今天走轻一点但别太寡淡。',
      summary: '低负担 + 有滋味'
    }
  }

  if (tired || hot) {
    return {
      ...defaultAnalysis,
      foodIntent: hot ? ['热乎', '汤水', '踏实'] : defaultAnalysis.foodIntent
    }
  }

  return {
    mood: '普通纠结',
    energy: 52,
    foodIntent: ['熟悉', '不踩雷', '有一点快乐'],
    budgetIntent: '适中',
    decisionStyle: '少选项，快决定',
    empathyLine: '你现在缺的不是更多选择，是一个能拍板的饭搭子。',
    summary: '不踩雷 + 快决定'
  }
}

export function buildAiReply(userText, analysis) {
  const options = [
    `懂了，你现在不是在选饭，是在给今天找一个温柔的收尾。先别刷列表，我来收敛范围。`,
    `${analysis.empathyLine} 我先按“${analysis.summary}”给你找，别让晚饭继续消耗你。`,
    `收到。今天的关键词是：${analysis.foodIntent.join('、')}。我们目标很明确，吃完能缓过来。`
  ]

  return options[Math.min(userText.length % options.length, options.length - 1)]
}

export function buildPersona(analysis) {
  if (analysis.budgetIntent.includes('20')) {
    return {
      name: '穷鬼生存人格',
      description: '你不是抠，你是在用有限预算精准续命。便宜、热乎、管饱，是今天的三大美德。',
      avatarMood: '捧着小碗精打细算',
      tags: ['省钱大师', '热汤续航', '反内耗点餐'],
      keywords: ['20元以内', '管饱', '不踩雷', '热乎', '离我近'],
      shareLine: '我是穷鬼生存人格，钱要省，饭不能委屈。'
    }
  }

  if (analysis.mood.includes('奖励')) {
    return {
      name: '奖励型干饭人格',
      description: '你很会把生活里的小胜利变成一顿好饭。今天值得更香一点，也值得慢慢吃完。',
      avatarMood: '认真给自己加鸡腿',
      tags: ['高满足感', '犒劳自己', '仪式感选手'],
      keywords: ['奖励自己', '香气要足', '高满足感', '不将就', '开心一点'],
      shareLine: '我是奖励型干饭人格，辛苦可以，但晚饭不能随便。'
    }
  }

  if (analysis.mood.includes('克制')) {
    return {
      name: '嘴馋克制人格',
      description: '你想吃点好的，也想对身体友好一点。真正适合你的不是寡淡，是轻负担的快乐。',
      avatarMood: '一边克制一边认真吃',
      tags: ['轻负担', '有滋味', '不想后悔'],
      keywords: ['清爽', '不腻', '减肥但馋', '健康一点', '有味道'],
      shareLine: '我是嘴馋克制人格，我要快乐，也要明天不后悔。'
    }
  }

  return { ...defaultPersona }
}
