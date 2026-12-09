import type { CollectionEntry } from 'astro:content'

import { getUniqueTagsWithCount } from 'astro-pure/server'

import { presetTags } from '../data/series'

const presetTagByLower = new Map<string, string>(
  presetTags.map((tag) => [tag.toLowerCase(), tag])
)

export function normalizeTag(tag: string): string {
  const trimmed = tag.trim()
  return presetTagByLower.get(trimmed.toLowerCase()) ?? trimmed.toLowerCase()
}

export function getBlogTagsWithCount(posts: CollectionEntry<'blog'>[]): [string, number][] {
  const counts = new Map<string, number>()

  for (const [tag, count] of getUniqueTagsWithCount(posts)) {
    const normalized = normalizeTag(tag)
    counts.set(normalized, (counts.get(normalized) ?? 0) + count)
  }

  for (const tag of presetTags) {
    if (!counts.has(tag)) {
      counts.set(tag, 0)
    }
  }

  return Array.from(counts.entries()).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1]
    return a[0].localeCompare(b[0], 'zh-CN')
  })
}
