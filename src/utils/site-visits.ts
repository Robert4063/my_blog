const counter = document.querySelector<HTMLElement>('#site-visits')
const total = counter?.querySelector('strong')

async function recordVisit() {
  // Wait for a real view, then ignore tab switches for the rest of this visit.
  if (document.visibilityState !== 'visible') {
    document.addEventListener('visibilitychange', recordVisit, { once: true })
    return
  }

  try {
    const response = await fetch('/api/visits', {
      method: 'POST',
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'origin',
      keepalive: true
    })
    if (!total) return
    if (!response.ok) throw new Error('Visit count unavailable')
    const { visits } = await response.json()
    total.textContent = String(visits)
  } catch {
    if (total) total.textContent = '—'
  }
}

if (location.origin === new URL(import.meta.env.SITE).origin && window.top === window) {
  void recordVisit()
  // History navigation can restore the page without running its scripts again.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void recordVisit()
  })
}
