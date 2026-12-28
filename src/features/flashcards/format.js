/** 75 → "1m 15s"; null → "—". */
export function formatDuration(seconds) {
  if (seconds === null || seconds === undefined) return '—'
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

/** ISO date → "Dec 15". */
export function formatShortDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export const MODE_LABELS = { classic: 'Classic cards', blank: 'Fill in the blank' }
