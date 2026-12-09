import type { CollectionEntry } from 'astro:content'

import { sortMDByDate } from 'astro-pure/server'

type BlogPost = CollectionEntry<'blog'>

function compareChapterNumbers(a: BlogPost, b: BlogPost) {
  return (
    (a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER) -
    (b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER)
  )
}

export function compareSeriesPosts(a: BlogPost, b: BlogPost) {
  return (
    compareChapterNumbers(a, b) ||
    a.data.publishDate.getTime() - b.data.publishDate.getTime() ||
    a.id.localeCompare(b.id)
  )
}

export function sortBlogPostsByDate(posts: BlogPost[]) {
  // The theme's stable sort keeps later chapters first when publication dates and pins match.
  posts.sort(
    (a, b) =>
      (a.data.series ?? '').localeCompare(b.data.series ?? '') ||
      (b.data.seriesOrder ?? 0) - (a.data.seriesOrder ?? 0)
  )
  return sortMDByDate<'blog'>(posts)
}
