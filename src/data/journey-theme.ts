export type JourneyCategory = 'shared' | 'paper' | 'sii' | 'emily' | 'reading' | 'novel'

export interface JourneyArtwork {
  id: string
  category: JourneyCategory
  src: string
  /** CSS object-position for the full-viewport backdrop */
  backdropPosition: string
  /** Optional horizontal mirror so shared motifs keep distinct compositions */
  flip?: boolean
}

/**
 * The uploaded impasto painting is the shared backdrop on every page.
 * Article artwork metadata below still supplies page identities and category accents.
 */
export const sharedJourneyArtwork: JourneyArtwork = {
  id: 'shared-impasto',
  category: 'shared',
  src: '/images/backgrounds/abstract-impasto.webp',
  backdropPosition: 'center center'
}

/**
 * Per-article mapping for Category 1 (Papers), Category 2 (SII), and Category 3 (Letters to Emily),
 * strictly built on the curated watercolor originals in `public/images/backgrounds/`.
 */
export const articleJourneyArtworks: Record<string, JourneyArtwork> = {
  // Category 1: Time Series Papers (12 articles)
  'time-series-papers/01-attention-is-all-you-need': {
    id: 'paper-01-attention',
    category: 'paper',
    src: '/images/backgrounds/ts-attention.webp',
    backdropPosition: 'right center'
  },
  'time-series-papers/02-itransformer': {
    id: 'paper-02-itransformer',
    category: 'paper',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'right center'
  },
  'time-series-papers/03-patchtst': {
    id: 'paper-03-patchtst',
    category: 'paper',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'left center',
    flip: true
  },
  'time-series-papers/04-pathformer': {
    id: 'paper-04-pathformer',
    category: 'paper',
    src: '/images/backgrounds/ts-pathways.webp',
    backdropPosition: 'right center'
  },
  'time-series-papers/05-worldts': {
    id: 'paper-05-worldts',
    category: 'paper',
    src: '/images/backgrounds/ts-world.webp',
    backdropPosition: 'right center'
  },
  'time-series-papers/06-tats': {
    id: 'paper-06-tats',
    category: 'paper',
    src: '/images/backgrounds/ts-spectrum.webp',
    backdropPosition: 'right center'
  },
  'time-series-papers/07-tess': {
    id: 'paper-07-tess',
    category: 'paper',
    src: '/images/backgrounds/map.webp',
    backdropPosition: 'right bottom'
  },
  'time-series-papers/08-timi': {
    id: 'paper-08-timi',
    category: 'paper',
    src: '/images/backgrounds/ts-pathways.webp',
    backdropPosition: 'left center',
    flip: true
  },
  'time-series-papers/09-vot': {
    id: 'paper-09-vot',
    category: 'paper',
    src: '/images/backgrounds/coast.webp',
    backdropPosition: 'center center'
  },
  'time-series-papers/10-crossformer': {
    id: 'paper-10-crossformer',
    category: 'paper',
    src: '/images/backgrounds/ts-attention.webp',
    backdropPosition: 'left center',
    flip: true
  },
  'time-series-papers/11-augur': {
    id: 'paper-11-augur',
    category: 'paper',
    src: '/images/backgrounds/ts-pathways.webp',
    backdropPosition: 'center center'
  },
  'time-series-papers/12-seer': {
    id: 'paper-12-seer',
    category: 'paper',
    src: '/images/backgrounds/ts-world.webp',
    backdropPosition: 'center center'
  },

  // Category 2: SII AI Systems Reviews (2 published + 1 draft pre-configured)
  'sii-ai/01-introduction-to-mlsys': {
    id: 'sii-01-mlsys',
    category: 'sii',
    src: '/images/backgrounds/ts-world.webp',
    backdropPosition: 'left center',
    flip: true
  },
  'sii-ai/02-automatic-differentiation': {
    id: 'sii-02-autodiff',
    category: 'sii',
    src: '/images/backgrounds/ts-spectrum.webp',
    backdropPosition: 'left center',
    flip: true
  },
  'sii-ai/03-hardware-acceleration': {
    id: 'sii-03-hardware',
    category: 'sii',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'right top'
  },

  // Category 3: Letters to Emily (6 bespoke story paintings)
  'to-emily/first-letter': {
    id: 'emily-01-first-letter',
    category: 'emily',
    src: '/images/backgrounds/tavern.webp',
    backdropPosition: 'center center'
  },
  'to-emily/second-letter': {
    id: 'emily-02-second-letter',
    category: 'emily',
    src: '/images/backgrounds/cobbler.webp',
    backdropPosition: 'center center'
  },
  'to-emily/third-letter': {
    id: 'emily-03-third-letter',
    category: 'emily',
    src: '/images/backgrounds/snow-inn.webp',
    backdropPosition: 'center center'
  },
  'to-emily/fourth-letter': {
    id: 'emily-04-fourth-letter',
    category: 'emily',
    src: '/images/backgrounds/town-lights.webp',
    backdropPosition: 'center center'
  },
  'to-emily/fifth-letter': {
    id: 'emily-05-fifth-letter',
    category: 'emily',
    src: '/images/backgrounds/mountain-painting.webp',
    backdropPosition: 'center center'
  },
  'to-emily/sixth-letter': {
    id: 'emily-06-sixth-letter',
    category: 'emily',
    src: '/images/backgrounds/snow-inn.webp',
    backdropPosition: 'center center'
  }
}

export function getArticleJourneyArtwork(postId: string): JourneyArtwork | undefined {
  return articleJourneyArtworks[postId]
}

export function getSeriesCategory(slug?: string): JourneyCategory {
  if (slug === 'time-series-papers') return 'paper'
  if (slug === 'sii-ai') return 'sii'
  if (slug === 'to-emily') return 'emily'
  if (slug === 'reading') return 'reading'
  if (slug === 'novel') return 'novel'
  return 'shared'
}

export const categoryHighlightColors: Record<JourneyCategory, string> = {
  shared: 'hsl(var(--journey-shared))',
  paper: 'hsl(var(--journey-paper))',
  sii: 'hsl(var(--journey-sii))',
  emily: 'hsl(var(--journey-emily))',
  reading: 'hsl(var(--journey-reading))',
  novel: 'hsl(var(--journey-novel))'
}
