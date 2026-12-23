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
  // The theme's stable date sort keeps simultaneous releases in reading order.
  posts.sort(
    (a, b) =>
      (a.data.series ?? '').localeCompare(b.data.series ?? '') ||
      compareChapterNumbers(a, b) ||
      a.id.localeCompare(b.id)
  )
  return sortMDByDate<'blog'>(posts)
}
