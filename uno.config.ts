import type { TypographyOptions } from '@unocss/preset-typography'
import { defineConfig, presetMini, presetTypography, type Rule } from 'unocss'

const fg = 'hsl(var(--foreground) / var(--un-text-opacity, 1))'
const fgMuted = 'hsl(var(--muted-foreground) / var(--un-text-opacity, 1))'
const bgMuted = 'hsl(var(--muted) / var(--un-bg-opacity, 1))'
const primary = 'hsl(var(--primary) / var(--un-text-opacity, 1))'
const accent = 'hsl(var(--accent) / 1)'
const border = 'var(--un-default-border-color)'
const radius = 'var(--radius)'
const radiusCard = 'calc(var(--radius) * 1.5)'

const typographyConfig: TypographyOptions = {
  colorScheme: {
    body: fg,
    headings: fg,
    links: primary,
    bold: fg,
    counters: 'hsl(var(--muted-foreground) / 0.7)',
    bullets: 'hsl(var(--muted-foreground) / 0.5)',
    hr: border,
    quotes: 'hsl(var(--foreground) / 0.85)',
    kbd: fg,
    code: fg,
    'pre-code': fgMuted,
    'th-borders': fg,
    'td-borders': border
  },
  cssExtend: {
    // Base reading rhythm: 17px / 1.85 / 0.01em
    'p, li': {
      'font-size': '1.0625rem',
      'line-height': '1.85',
      'letter-spacing': '0.01em',
      color: 'hsl(var(--foreground) / 0.9)'
    },
    p: {
      'margin-top': '1.1em',
      'margin-bottom': '1.1em'
    },
    strong: {
      'font-weight': '600',
      color: fg
    },
    // Headings hierarchy
    'h1,h2,h3': {
      'font-family': 'var(--font-serif)',
      'font-weight': '600',
      color: fg
    },
    'h2,h3,h4,h5,h6': {
      'scroll-margin-top': '4.5rem'
    },
    h2: {
      'font-size': '1.5rem',
      'line-height': '1.35',
      'margin-top': '2.4em',
      'margin-bottom': '0.85em',
      'letter-spacing': '-0.01em'
    },
    'h2::before': {
      content: '"§"',
      color: 'hsl(var(--accent) / 0.65)',
      'font-weight': '400',
      'margin-inline-end': '0.45rem',
      'user-select': 'none'
    },
    h3: {
      'font-size': '1.2rem',
      'line-height': '1.45',
      'margin-top': '1.85em',
      'margin-bottom': '0.6em'
    },
    h4: {
      'font-family': 'var(--font-sans)',
      'font-size': '1rem',
      'font-weight': '600',
      'line-height': '1.5',
      'margin-top': '1.5em',
      'margin-bottom': '0.5em'
    },
    'h1>a,h2>a,h3>a,h4>a,h5>a,h6>a': {
      'margin-inline-start': '0.5rem',
      color: fgMuted,
      'text-decoration': 'none',
      transition: 'opacity 0.2s ease',
      opacity: '0',
      'user-select': 'none'
    },
    'h1>a:focus,h2>a:focus,h3>a:focus,h4>a:focus,h5>a:focus,h6>a:focus': {
      opacity: 1
    },
    'h1:hover>a,h2:hover>a,h3:hover>a,h4:hover>a,h5:hover>a,h6:hover>a': {
      opacity: 1
    },
    'h1:target>a,h2:target>a,h3:target>a,h4:target>a,h5:target>a,h6:target>a': {
      opacity: 1
    },
    // Links inside prose
    a: {
      color: primary,
      'text-decoration': 'underline',
      'text-decoration-thickness': '1px',
      'text-decoration-color': 'hsl(var(--primary) / 0.4)',
      'text-underline-offset': '3px',
      'word-wrap': 'break-word',
      'word-break': 'break-word',
      'overflow-wrap': 'anywhere',
      transition: 'text-decoration-color 0.2s ease, color 0.2s ease'
    },
    'a:hover': {
      'text-decoration-color': primary
    },
    // Inline code: mono 0.875em, muted bg, no border
    ':not(pre) > code': {
      'font-family': 'var(--font-mono)',
      'font-size': '0.875em',
      padding: '0.15em 0.4em',
      border: 'none',
      'border-radius': radius,
      'background-color': bgMuted,
      'white-space': 'pre-wrap',
      'word-break': 'break-word',
      'font-weight': '400'
    },
    ':not(pre) > code::before': {
      content: 'none'
    },
    ':not(pre) > code::after': {
      content: 'none'
    },
    // Blockquote: 2px vermilion left bar, muted/60% bg, serif, upright (no italic, no giant quote)
    blockquote: {
      position: 'relative',
      'font-family': 'var(--font-serif)',
      'font-style': 'normal',
      color: 'hsl(var(--foreground) / 0.85)',
      'background-color': 'hsl(var(--muted) / 0.6)',
      'border-width': '0',
      'border-inline-start': `2px solid ${accent}`,
      'border-radius': `0 ${radiusCard} ${radiusCard} 0`,
      padding: '0.85rem 1.35rem',
      'margin-block': '1.5rem',
      'box-shadow': 'none'
    },
    'blockquote::after': {
      content: 'none'
    },
    // Academic three-line table
    table: {
      display: 'block',
      width: '100%',
      'font-size': '0.9rem',
      'line-height': '1.65',
      'overflow-x': 'auto',
      'border-collapse': 'collapse',
      'border-top': `1.5px solid ${fg}`,
      'border-bottom': `1.5px solid ${fg}`,
      'margin-block': '1.6rem'
    },
    'thead tr': {
      'border-bottom': `1.5px solid ${fg}`
    },
    'tbody tr': {
      'border-bottom': `1px solid ${border}`
    },
    'tbody tr:last-child': {
      'border-bottom-width': '0'
    },
    'thead th': {
      'font-family': 'var(--font-sans)',
      'font-weight': '600',
      color: fg,
      'text-align': 'start',
      padding: '0.65em 0.75em',
      border: 'none'
    },
    'tbody td': {
      border: 'none',
      'text-align': 'start',
      padding: '0.6em 0.75em'
    },
    'thead th:first-child, tbody td:first-child, tfoot td:first-child': {
      'padding-inline-start': '0.25em'
    },
    // List
    'ol, ul': {
      'padding-inline-start': '1.5em',
      'margin-block': '1em'
    },
    'ol>li, ul>li': {
      'padding-inline-start': '0.25em'
    },
    li: {
      'margin-top': '0.4em',
      'margin-bottom': '0.4em'
    },
    // Horizontal rule
    hr: {
      border: 'none',
      'border-top': `1px solid ${border}`,
      'margin-block': '2.5rem'
    },
    // Images: 9px radius + hairline border
    img: {
      'border-radius': radiusCard,
      border: `1px solid ${border}`,
      margin: '1.5rem auto'
    },
    kbd: {
      'font-family': 'var(--font-mono)',
      'font-size': '0.825em',
      'border-radius': radius,
      'border-color': border,
      'box-shadow': '0 0 0 1px hsl(var(--card) / 1), 0 2px 0 hsl(var(--card) / 1)'
    },
    'sup>a': { 'scroll-margin-top': '4.5rem' }
  }
}

const themeColors = {
  // Primary & Accent
  primary: 'hsl(var(--primary) / <alpha-value>)',
  accent: 'hsl(var(--accent) / <alpha-value>)',
  // Foreground & background
  foreground: 'hsl(var(--foreground) / <alpha-value>)',
  background: 'hsl(var(--background) / <alpha-value>)',
  muted: {
    DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
    foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
  },
  card: 'hsl(var(--card) / <alpha-value>)',

  // Basic
  border: 'hsl(var(--border) / <alpha-value>)',
  input: 'hsl(var(--input) / <alpha-value>)',
  ring: 'hsl(var(--ring) / <alpha-value>)'
}

const rules: Rule<object>[] = [
  // Fix unocss presetMini
  [
    'sr-only',
    {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: '0',
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      'white-space': 'nowrap',
      'border-width': '0'
    }
  ],
  ['object-cover', { 'object-fit': 'cover' }],
  ['bg-cover', { 'background-size': 'cover' }],
  ['rounded-card', { 'border-radius': 'calc(var(--radius) * 1.5)' }],
  ['tabular-nums', { 'font-variant-numeric': 'tabular-nums' }],
  [
    /^line-clamp-(\d+)$/,
    ([, d]) => ({
      overflow: 'hidden',
      display: '-webkit-box',
      '-webkit-box-orient': 'vertical',
      '-webkit-line-clamp': d
    })
  ]
]

export default defineConfig({
  presets: [
    presetMini(), // required
    presetTypography(typographyConfig)
  ],
  rules,
  theme: {
    colors: themeColors,
    fontFamily: {
      serif: 'var(--font-serif)',
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)'
    }
  },
  // https://unocss.dev/guide/extracting#limitations
  safelist: [
    // TOC
    'rounded-t-2xl',
    'rounded-b-2xl',
    // Typography
    'text-base',
    'prose',
    'rounded-card'
  ]
})
