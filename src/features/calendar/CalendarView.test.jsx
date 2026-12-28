import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CalendarView } from '@/features/calendar/CalendarView'

const TODAY = { year: 2026, month: 12, day: 28 }

function renderCalendar(initial = { year: 2026, month: 12 }) {
  render(<CalendarView initial={initial} today={TODAY} />)
}

const caption = () => screen.getByRole('table').querySelector('caption')

describe('CalendarView', () => {
  it('shows the month with today marked', () => {
    renderCalendar()
    expect(caption()).toHaveTextContent('December 2026')
    expect(screen.getByText('28').closest('[aria-current="date"]')).not.toBeNull()
    expect(within(screen.getByRole('table')).getAllByRole('columnheader')).toHaveLength(7)
  })

  it('changes the month and year with the dropdowns, and updates the URL', async () => {
    renderCalendar()
    await userEvent.selectOptions(screen.getByLabelText('Month'), 'February')
    await userEvent.selectOptions(screen.getByLabelText('Year'), '2028')
    expect(caption()).toHaveTextContent('February 2028')
    expect(screen.getByText('29')).toBeInTheDocument() // leap year
    expect(window.location.search).toBe('?year=2028&month=2')
  })

  it('steps through months across the year boundary', async () => {
    renderCalendar()
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(caption()).toHaveTextContent('January 2027')
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    expect(caption()).toHaveTextContent('November 2026')
  })

  it('jumps back to the current month', async () => {
    renderCalendar({ year: 1999, month: 5 })
    expect(document.querySelector('[aria-current="date"]')).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Go to today' }))
    expect(caption()).toHaveTextContent('December 2026')
    expect(screen.getByRole('button', { name: 'Go to today' })).toBeDisabled()
  })

  it('stops at the ends of the year range', () => {
    renderCalendar({ year: 1900, month: 1 })
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled()
  })
})
