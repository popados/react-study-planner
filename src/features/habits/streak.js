import { addDays, dateKey } from '@/lib/dates'

/**
 * Days in a row the habit was done, ending today. If today isn't done yet,
 * the streak still counts up to yesterday, so it doesn't reset until a day is missed.
 */
export function currentStreak(doneDates, today = new Date()) {
  const done = new Set(doneDates)
  let day = done.has(dateKey(today)) ? today : addDays(today, -1)
  let streak = 0
  while (done.has(dateKey(day))) {
    streak += 1
    day = addDays(day, -1)
  }
  return streak
}
