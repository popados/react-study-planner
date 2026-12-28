import { addMonths, buildMonthGrid, daysInMonth, parseMonth } from '@/features/calendar/calendar'

describe('calendar maths', () => {
  it('knows month lengths, including leap years', () => {
    expect(daysInMonth(2026, 1)).toBe(31)
    expect(daysInMonth(2026, 4)).toBe(30)
    expect(daysInMonth(2028, 2)).toBe(29)
    expect(daysInMonth(2026, 2)).toBe(28)
    expect(daysInMonth(1900, 2)).toBe(28)
    expect(daysInMonth(2000, 2)).toBe(29)
  })

  it('lays a month out in Sunday-first weeks', () => {
    // December 2026 starts on a Tuesday and has 31 days.
    const weeks = buildMonthGrid(2026, 12)
    expect(weeks[0]).toEqual([null, null, 1, 2, 3, 4, 5])
    expect(weeks.at(-1)).toEqual([27, 28, 29, 30, 31, null, null])
    expect(weeks.every((week) => week.length === 7)).toBe(true)
    expect(weeks.flat().filter(Boolean)).toHaveLength(31)
  })

  it('moves between months across year boundaries, within the year range', () => {
    expect(addMonths({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 })
    expect(addMonths({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 })
    expect(addMonths({ year: 1900, month: 1 }, -1)).toEqual({ year: 1900, month: 1 })
    expect(addMonths({ year: 2100, month: 12 }, 1)).toEqual({ year: 2100, month: 12 })
  })

  it('reads the URL values, falling back for anything invalid', () => {
    const today = { year: 2026, month: 12 }
    expect(parseMonth({ year: '2027', month: '3' }, today)).toEqual({ year: 2027, month: 3 })
    expect(parseMonth({}, today)).toEqual(today)
    expect(parseMonth({ year: 'abc', month: '13' }, today)).toEqual(today)
    expect(parseMonth({ year: '1500', month: '2.5' }, today)).toEqual(today)
  })
})
