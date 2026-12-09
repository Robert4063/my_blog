export const blogSeries = [
  { slug: 'to-emily', title: '致艾米丽', background: 'sun-town' },
  { slug: 'time-series-papers', title: '时序论文阅读', background: 'ts-spectrum' },
  { slug: 'sii-ai', title: 'SII人工智能', background: 'ts-attention' }
] as const

export const presetTags = blogSeries.map(({ title }) => title)
