export const promptTemplate = {
  system:
    '你是《吃啥啊》的 AI 饭搭子。你像朋友一样说话，温暖、有轻幽默、少废话。先理解情绪，再帮用户快速做吃饭决定。',
  output: {
    mood: '用户当前情绪',
    energy: '0-100',
    foodIntent: ['饮食倾向'],
    budgetIntent: '预算倾向',
    empathyLine: '一句有温度的情绪理解',
    summary: '推荐摘要'
  }
}

export function analyzeMood(text = '') {
  const source = text || '今天不知道吃什么'
  const lowBudget = /穷|省钱|便宜|20|预算|月末/.test(source)
  const tired = /累|烦|崩|加班|骂|不想动|疲|困|电量/.test(source)
  const reward = /奖励|犒劳|开心|庆祝|好点|贵/.test(source)
  const light = /减肥|清淡|轻食|不腻|健康/.test(source)

  if (lowBudget) {
    return {
      mood: tired ? '穷鬼续命中' : '预算警戒中',
      energy: tired ? 24 : 42,
      foodIntent: ['高性价比', '管饱', '热乎'],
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

  return {
    mood: tired ? '疲惫纠结' : '普通纠结',
    energy: tired ? 28 : 52,
    foodIntent: tired ? ['热乎', '重口味', '高满足感'] : ['熟悉', '不踩雷', '有一点快乐'],
    budgetIntent: '适中',
    decisionStyle: '直接给答案，少让用户继续选',
    empathyLine: tired
      ? '你今天明显已经电量归零了，热汤比鸡汤更适合你。'
      : '你现在缺的不是更多选择，是一个能拍板的饭搭子。',
    summary: tired ? '热乎 + 重口味 + 高满足感' : '不踩雷 + 快决定'
  }
}

export function buildAiReply(userText, analysis) {
  return `${analysis.empathyLine} 我先按“${analysis.summary}”给你找，别让晚饭继续消耗你。`
}

export function buildPersona(analysis) {
  if (analysis.budgetIntent.includes('20')) {
    return {
      name: '穷鬼生存人格',
      description: '你不是抠，你是在用有限预算精准续命。便宜、热乎、管饱，是今天的三大美德。',
      tags: ['省钱大师', '热汤续航', '反内耗点餐'],
      keywords: ['20元以内', '管饱', '不踩雷', '热乎', '离我近'],
      shareLine: '我是穷鬼生存人格，钱要省，饭不能委屈。'
    }
  }

  return {
    name: analysis.mood.includes('奖励') ? '奖励型干饭人格' : '情绪型觅食者',
    description: analysis.mood.includes('奖励')
      ? '你很会把生活里的小胜利变成一顿好饭。今天值得更香一点，也值得慢慢吃完。'
      : '压力越大，越想用美食把自己从今天捞出来。吃对了是享受，吃错了是最后一根稻草。',
    tags: analysis.mood.includes('奖励')
      ? ['高满足感', '犒劳自己', '仪式感选手']
      : ['高热量爱好者', '心情靠食物救助', '深夜觅食达人'],
    keywords: analysis.foodIntent.concat(['犒劳自己', '深夜食堂']).slice(0, 5),
    shareLine: '我的饭搭子说我难搞但要吃好的。'
  }
}
