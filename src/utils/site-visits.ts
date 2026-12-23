const counter = document.querySelector<HTMLElement>('#site-visits')
const total = counter?.querySelector('strong')
const readOnly = navigator.webdriver || !navigator.cookieEnabled

async function recordVisit() {
  if (readOnly && !total) return
  const response = await fetch(total ? '/api/visits?total' : '/api/visits', {
    method: readOnly ? 'GET' : 'POST',
    cache: 'no-store',
    referrerPolicy: 'origin',
    keepalive: true
  })
  if (!total) return
  if (!response.ok) throw new Error('Visit count unavailable')
  const { visits } = await response.json()
  total.textContent = visits.toLocaleString('zh-CN')
}

async function onVisible() {
  if (document.visibilityState !== 'visible') return
  try {
    // Serialize tabs opening together until the first response sets the session cookie.
    if (navigator.locks) await navigator.locks.request('blog-visit', recordVisit)
    else await recordVisit()
  } catch {
    if (counter) counter.title = '暂时无法读取访问人次'
  }
}

// Prefetched pages only become visits when a reader actually opens them.
if (location.origin === new URL(import.meta.env.SITE).origin && window.top === window) {
  document.addEventListener('visibilitychange', onVisible)
  void onVisible()
}
