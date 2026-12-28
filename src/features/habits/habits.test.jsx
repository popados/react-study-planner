import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HabitsView } from '@/features/habits/HabitsView'
import { currentStreak } from '@/features/habits/streak'
import { addDays, dateKey } from '@/lib/dates'
import { useHabitsStore } from '@/stores/useHabitsStore'
import { useHydrationStore } from '@/stores/useHydrationStore'

const TODAY = new Date(2026, 11, 28)
const keys = (...offsets) => offsets.map((n) => dateKey(addDays(TODAY, n)))

describe('currentStreak', () => {
  it('counts days in a row ending today', () => {
    expect(currentStreak(keys(0, -1, -2), TODAY)).toBe(3)
  })

  it('keeps yesterday’s streak until today is missed', () => {
    expect(currentStreak(keys(-1, -2), TODAY)).toBe(2)
  })

  it('stops at a gap', () => {
    expect(currentStreak(keys(0, -2, -3), TODAY)).toBe(1)
    expect(currentStreak([], TODAY)).toBe(0)
  })
})

describe('HabitsView', () => {
  beforeEach(() => {
    useHabitsStore.setState({ habits: [] })
    useHydrationStore.setState({ hydrated: true })
  })

  it('adds a habit, marks today done and shows the streak', async () => {
    render(<HabitsView />)
    expect(screen.getByText(/No habits yet/)).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('New habit'), 'Review Spanish')
    await userEvent.click(screen.getByRole('button', { name: 'Add habit' }))
    expect(screen.getByRole('heading', { name: 'Review Spanish' })).toBeInTheDocument()
    expect(screen.getByText('0 days in a row')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Mark today done' }))
    expect(screen.getByText('1 day in a row')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Undo today' })).toBeInTheDocument()
    expect(useHabitsStore.getState().habits[0].doneDates).toEqual([dateKey()])
  })

  it('asks for a name before adding', async () => {
    render(<HabitsView />)
    await userEvent.click(screen.getByRole('button', { name: 'Add habit' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a habit.')
  })

  it('shows a week of days that can be ticked off', async () => {
    useHabitsStore.setState({ habits: [{ id: 'h', name: 'Read', doneDates: [] }] })
    render(<HabitsView />)
    const days = screen.getAllByRole('button', { name: /: not done$/ })
    expect(days).toHaveLength(7)
    await userEvent.click(days[0])
    expect(screen.getAllByRole('button', { name: /: done$/ })).toHaveLength(1)
  })
})
