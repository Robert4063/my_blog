export const backgrounds = [
  'coast',
  'notebook',
  'map',
  'sun-town',
  'tavern',
  'cobbler',
  'snow-inn',
  'town-lights',
  'mountain-painting',
  'ts-attention',
  'ts-matrix',
  'ts-pathways',
  'ts-world',
  'ts-spectrum'
] as const
export type Background = (typeof backgrounds)[number]

export const sectionBackgrounds: Partial<Record<string, Background>> = {
  about: 'map',
  archives: 'notebook',
  blog: 'notebook',
  docs: 'notebook',
  links: 'map',
  projects: 'map',
  search: 'notebook',
  series: 'notebook',
  tags: 'notebook',
  terms: 'notebook'
}
