'use client'

import { useId, useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import {
  addMonths,
  buildMonthGrid,
  MAX_YEAR,
  MIN_YEAR,
  MONTH_NAMES,
  WEEKDAYS,
  YEARS,
} from '@/features/calendar/calendar'

const SELECT =
  'min-h-control rounded-md border border-rule bg-paper px-3 text-body text-ink cursor-pointer'

/**
 * A month grid with month and year pickers.
 * @param {{year:number, month:number}} props.initial The month to show first (month 1–12).
 * @param {{year:number, month:number, day:number}} props.today Highlighted as today.
 */
export function CalendarView({ initial, today }) {
  const [shown, setShown] = useState(initial)
  const monthId = useId()
  const yearId = useId()

  function show(next) {
    setShown(next)
    // Keep the URL in step, so a reload or a shared link opens the same month.
    window.history.replaceState(null, '', `?year=${next.year}&month=${next.month}`)
  }

  const weeks = buildMonthGrid(shown.year, shown.month)
  const isTodayMonth = shown.year === today.year && shown.month === today.month
  const atStart = shown.year === MIN_YEAR && shown.month === 1
  const atEnd = shown.year === MAX_YEAR && shown.month === 12

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-3">
        <Button
          aria-label="Previous month"
          icon={<Icon name="chevron-left" />}
          disabled={atStart}
          onClick={() => show(addMonths(shown, -1))}
        />
        <div className="flex flex-col gap-2">
          <label htmlFor={monthId} className="text-label text-ink">
            Month
          </label>
          <select
            id={monthId}
            value={shown.month}
            onChange={(e) => show({ ...shown, month: Number(e.target.value) })}
            className={SELECT}
          >
            {MONTH_NAMES.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={yearId} className="text-label text-ink">
            Year
          </label>
          <select
            id={yearId}
            value={shown.year}
            onChange={(e) => show({ ...shown, year: Number(e.target.value) })}
            className={SELECT}
          >
            {YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <Button
          aria-label="Next month"
          icon={<Icon name="chevron-right" />}
          disabled={atEnd}
          onClick={() => show(addMonths(shown, 1))}
        />
        <Button
          icon={<Icon name="calendar" />}
          disabled={isTodayMonth}
          onClick={() => show({ year: today.year, month: today.month })}
        >
          Go to today
        </Button>
      </div>

      <table className="w-full table-fixed border-collapse">
        <caption aria-live="polite" className="mb-3 text-left font-serif text-heading-md text-ink">
          {MONTH_NAMES[shown.month - 1]} {shown.year}
        </caption>
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d.short} scope="col" className="pb-2 text-caption text-graphite">
                <abbr title={d.long} className="no-underline">
                  {d.short}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, d) => {
                const isToday = isTodayMonth && day === today.day
                return (
                  <td key={d} className="border border-hairline p-1 align-top">
                    {day ? (
                      <span
                        aria-current={isToday ? 'date' : undefined}
                        className={`flex min-h-target items-start justify-end rounded-md p-2 text-body ${
                          isToday ? 'bg-moss font-semibold text-on-moss' : 'text-ink'
                        }`}
                      >
                        {day}
                        {isToday ? <span className="sr-only">, today</span> : null}
                      </span>
                    ) : null}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
