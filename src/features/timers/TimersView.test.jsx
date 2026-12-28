import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TimersView } from '@/features/timers/TimersView'

const timer = () => screen.getByRole('timer')

describe('TimersView', () => {
  it('starts on a 25-minute focus block and switches presets', async () => {
    render(<TimersView />)
    expect(timer()).toHaveTextContent('25:00')
    await userEvent.click(screen.getByRole('button', { name: /Short break/ }))
    expect(timer()).toHaveTextContent('05:00')
    expect(screen.getByRole('button', { name: /Short break/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('uses a custom length, and refuses an invalid one', async () => {
    render(<TimersView />)
    const input = screen.getByLabelText('Custom length (minutes)')
    await userEvent.clear(input)
    await userEvent.type(input, '90')
    await userEvent.click(screen.getByRole('button', { name: 'Use custom length' }))
    expect(timer()).toHaveTextContent('1:30:00')

    await userEvent.clear(input)
    await userEvent.type(input, '500')
    expect(screen.getByRole('button', { name: 'Use custom length' })).toBeDisabled()
  })

  it('runs, pauses and tells you when time is up', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(<TimersView />)
    await user.click(screen.getByRole('button', { name: /Short break/ }))
    await user.click(screen.getByRole('button', { name: 'Start' }))
    act(() => vi.advanceTimersByTime(60_000))
    expect(timer()).toHaveTextContent('04:00')
    await user.click(screen.getByRole('button', { name: 'Pause' }))
    expect(screen.getByRole('button', { name: 'Resume' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Resume' }))
    act(() => vi.advanceTimersByTime(5 * 60_000))
    expect(screen.getByRole('status')).toHaveTextContent('Break over')
    vi.useRealTimers()
  })
})
