export const blogSeries = [
  {
    slug: 'to-emily',
    title: '致艾米丽',
    topic: '哲学',
    background: 'sun-town'
  },
  {
    slug: 'reading',
    title: '阅读',
    topic: '读书笔记',
    background: 'notebook'
  },
  {
    slug: 'novel',
    title: 'novel',
    topic: '小说',
    background: 'notebook'
  },
  {
    slug: 'time-series-papers',
    title: '时序论文阅读',
    topic: '技术',
    background: 'ts-spectrum'
  },
  {
    slug: 'sii-ai',
    title: 'SII人工智能',
    topic: '技术',
    background: 'ts-attention'
  }
] as const

export const presetTags = blogSeries.map(({ title }) => title)
