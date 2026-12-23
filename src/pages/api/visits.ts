import type { APIRoute } from 'astro'

import { siteUrl } from '@/site-config'

export const prerender = false

const headers = { 'Cache-Control': 'no-store' }
const site = new URL(siteUrl)
const marker = 'blog-visit'

async function getTotal(action: 'hit' | 'get') {
  try {
    // Only the site-wide counter name goes upstream. Never forward browser headers.
    const response = await fetch(
      `https://abacus.jasoncameron.dev/${action}/${site.hostname}/site-visits`,
      { cache: 'no-store', signal: AbortSignal.timeout(4000) }
    )
    const data = await response.json()
    if (response.ok && Number.isSafeInteger(data.value) && data.value >= 0) {
      return Response.json({ visits: data.value }, { headers })
    }
    if (action === 'get' && response.status === 404 && data.error === 'Key not found') {
      return Response.json({ visits: 0 }, { headers })
    }
  } catch {
    // A timed-out increment may have succeeded. Do not replay it.
  }
  return new Response(null, { status: 503, headers })
}

export const GET: APIRoute = () => getTotal('get')

export const POST: APIRoute = async ({ cookies, request, url }) => {
  if (url.origin !== site.origin || request.headers.get('origin') !== site.origin) {
    return new Response(null, { status: 403, headers })
  }

  const returning = cookies.get(marker)?.value === '1'
  const response = !returning
    ? await getTotal('hit')
    : url.searchParams.has('total')
      ? await getTotal('get')
      : new Response(null, { status: 204, headers })

  if (returning || response.ok) {
    // The same flag for everyone, refreshed on each visible page.
    cookies.set(marker, '1', {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/api/visits',
      maxAge: 30 * 60
    })
  }
  return response
}
