// Local-calendar date helpers. A "date key" is YYYY-MM-DD in the device's time zone.

export function dateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(date, days) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** The last `n` days ending with `today`, oldest first, as Date objects. */
export function lastDays(n, today = new Date()) {
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)))
}

/** "2026-12-28" → "Dec 28" (no time-zone shift). */
export function formatDateKey(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
