import { parseMonth } from '@/features/calendar/calendar'
import { CalendarView } from '@/features/calendar/CalendarView'

export const metadata = { title: 'Calendar' }

// /calendar?year=2027&month=3 opens March 2027; without (or with invalid) values,
// the current month. "Today" is the server's date, so the first render matches.
export default async function CalendarPage({ searchParams }) {
  const now = new Date()
  const today = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
  const initial = parseMonth(await searchParams, today)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Calendar</h1>
        <p className="text-body text-graphite">Choose a month and year to see its days</p>
      </div>
      <CalendarView initial={initial} today={today} />
    </div>
  )
}
