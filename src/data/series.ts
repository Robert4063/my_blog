export const blogSeries = [
  {
    slug: 'to-emily',
    title: '致艾米丽',
    topic: '哲学',
    description: '以书信思考劳动、创造与人的价值。',
    background: 'sun-town'
  },
  {
    slug: 'time-series-papers',
    title: '时序论文阅读',
    topic: '技术',
    description: '从自注意力到多模态预测的论文笔记。',
    background: 'ts-spectrum'
  },
  {
    slug: 'sii-ai',
    title: 'SII人工智能',
    topic: '技术',
    description: '关于机器学习系统、自动微分和硬件加速的课程笔记。',
    background: 'ts-attention'
  }
] as const

export const presetTags = blogSeries.map(({ title }) => title)
