// Calendar maths. Months are 1–12 throughout (January = 1), as in the URL.

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

// Weeks start on Sunday.
export const WEEKDAYS = [
  { short: 'Sun', long: 'Sunday' },
  { short: 'Mon', long: 'Monday' },
  { short: 'Tue', long: 'Tuesday' },
  { short: 'Wed', long: 'Wednesday' },
  { short: 'Thu', long: 'Thursday' },
  { short: 'Fri', long: 'Friday' },
  { short: 'Sat', long: 'Saturday' },
]

export const MIN_YEAR = 1900
export const MAX_YEAR = 2100

export const YEARS = Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, i) => MIN_YEAR + i)

export function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

/** The month's days as weeks of 7 cells; days outside the month are null. */
export function buildMonthGrid(year, month) {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/** Moves by whole months, rolling over the year; stays within MIN_YEAR–MAX_YEAR. */
export function addMonths({ year, month }, delta) {
  const index = year * 12 + (month - 1) + delta
  const next = { year: Math.floor(index / 12), month: (index % 12) + 1 }
  if (next.year < MIN_YEAR) return { year: MIN_YEAR, month: 1 }
  if (next.year > MAX_YEAR) return { year: MAX_YEAR, month: 12 }
  return next
}

/** Reads ?year=&month= safely, falling back to `fallback` for anything invalid. */
export function parseMonth({ year, month }, fallback) {
  const y = Number(year)
  const m = Number(month)
  const validYear = Number.isInteger(y) && y >= MIN_YEAR && y <= MAX_YEAR
  const validMonth = Number.isInteger(m) && m >= 1 && m <= 12
  return {
    year: validYear ? y : fallback.year,
    month: validMonth ? m : fallback.month,
  }
}
