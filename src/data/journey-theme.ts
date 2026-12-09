export type JourneyCategory = 'shared' | 'paper' | 'sii' | 'emily'

export interface JourneyArtwork {
  id: string
  category: JourneyCategory
  src: string
  /** CSS object-position for the full-viewport backdrop */
  backdropPosition: string
  /** CSS object-position for the crisp editorial header plate */
  platePosition: string
  /** Optional horizontal mirror so shared motifs keep distinct compositions */
  flip?: boolean
}

/**
 * Category 4: Shared pale-blue freehand watercolor wash for all remaining pages
 * (Home, Blog index, Series indexes, Projects, About, Docs, Links, Archives, Tags, Search, Terms, 404, opening note).
 */
export const sharedJourneyArtwork: JourneyArtwork = {
  id: 'shared-blue-wash',
  category: 'shared',
  src: '/images/backgrounds/notebook.webp',
  backdropPosition: 'right top',
  platePosition: 'center center'
}

/**
 * Per-article mapping for Category 1 (Papers), Category 2 (SII), and Category 3 (Letters to Emily),
 * strictly built on the curated watercolor originals in `public/images/backgrounds/`.
 */
export const articleJourneyArtworks: Record<string, JourneyArtwork> = {
  // Category 1: Time Series Papers (9 articles)
  'time-series-papers/01-attention-is-all-you-need': {
    id: 'paper-01-attention',
    category: 'paper',
    src: '/images/backgrounds/ts-attention.webp',
    backdropPosition: 'right center',
    platePosition: '78% 46%'
  },
  'time-series-papers/02-itransformer': {
    id: 'paper-02-itransformer',
    category: 'paper',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'right center',
    platePosition: '80% 42%'
  },
  'time-series-papers/03-patchtst': {
    id: 'paper-03-patchtst',
    category: 'paper',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'left center',
    platePosition: '76% 62%',
    flip: true
  },
  'time-series-papers/04-pathformer': {
    id: 'paper-04-pathformer',
    category: 'paper',
    src: '/images/backgrounds/ts-pathways.webp',
    backdropPosition: 'right center',
    platePosition: '78% 50%'
  },
  'time-series-papers/05-worldts': {
    id: 'paper-05-worldts',
    category: 'paper',
    src: '/images/backgrounds/ts-world.webp',
    backdropPosition: 'right center',
    platePosition: '76% 52%'
  },
  'time-series-papers/06-tats': {
    id: 'paper-06-tats',
    category: 'paper',
    src: '/images/backgrounds/ts-spectrum.webp',
    backdropPosition: 'right center',
    platePosition: '80% 48%'
  },
  'time-series-papers/07-tess': {
    id: 'paper-07-tess',
    category: 'paper',
    src: '/images/backgrounds/map.webp',
    backdropPosition: 'right bottom',
    platePosition: '74% 58%'
  },
  'time-series-papers/08-timi': {
    id: 'paper-08-timi',
    category: 'paper',
    src: '/images/backgrounds/ts-pathways.webp',
    backdropPosition: 'left center',
    platePosition: '74% 38%',
    flip: true
  },
  'time-series-papers/09-vot': {
    id: 'paper-09-vot',
    category: 'paper',
    src: '/images/backgrounds/coast.webp',
    backdropPosition: 'center center',
    platePosition: '58% 56%'
  },

  // Category 2: SII AI Systems Reviews (2 published + 1 draft pre-configured)
  'sii-ai/01-introduction-to-mlsys': {
    id: 'sii-01-mlsys',
    category: 'sii',
    src: '/images/backgrounds/ts-world.webp',
    backdropPosition: 'left center',
    platePosition: '76% 42%',
    flip: true
  },
  'sii-ai/02-automatic-differentiation': {
    id: 'sii-02-autodiff',
    category: 'sii',
    src: '/images/backgrounds/ts-spectrum.webp',
    backdropPosition: 'left center',
    platePosition: '80% 56%',
    flip: true
  },
  'sii-ai/03-hardware-acceleration': {
    id: 'sii-03-hardware',
    category: 'sii',
    src: '/images/backgrounds/ts-matrix.webp',
    backdropPosition: 'right top',
    platePosition: '82% 34%'
  },

  // Category 3: Letters to Emily (5 bespoke story paintings)
  'to-emily/first-letter': {
    id: 'emily-01-first-letter',
    category: 'emily',
    src: '/images/backgrounds/tavern.webp',
    backdropPosition: 'center center',
    platePosition: '52% 54%'
  },
  'to-emily/second-letter': {
    id: 'emily-02-second-letter',
    category: 'emily',
    src: '/images/backgrounds/cobbler.webp',
    backdropPosition: 'center center',
    platePosition: '50% 56%'
  },
  'to-emily/third-letter': {
    id: 'emily-03-third-letter',
    category: 'emily',
    src: '/images/backgrounds/snow-inn.webp',
    backdropPosition: 'center center',
    platePosition: '50% 54%'
  },
  'to-emily/fourth-letter': {
    id: 'emily-04-fourth-letter',
    category: 'emily',
    src: '/images/backgrounds/town-lights.webp',
    backdropPosition: 'center center',
    platePosition: '50% 52%'
  },
  'to-emily/fifth-letter': {
    id: 'emily-05-fifth-letter',
    category: 'emily',
    src: '/images/backgrounds/mountain-painting.webp',
    backdropPosition: 'center center',
    platePosition: '54% 56%'
  }
}

export function getArticleJourneyArtwork(postId: string): JourneyArtwork | undefined {
  return articleJourneyArtworks[postId]
}

export function getSeriesCategory(slug?: string): JourneyCategory {
  if (slug === 'time-series-papers') return 'paper'
  if (slug === 'sii-ai') return 'sii'
  if (slug === 'to-emily') return 'emily'
  return 'shared'
}

export const categoryHighlightColors: Record<JourneyCategory, string> = {
  shared: 'hsl(206 34% 40%)',
  paper: 'hsl(152 20% 34%)',
  sii: 'hsl(33 36% 40%)',
  emily: 'hsl(14 38% 42%)'
}
