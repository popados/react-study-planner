import { act, renderHook } from '@testing-library/react'
import { formatCountdown, useCountdown } from '@/hooks/useCountdown'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('useCountdown', () => {
  it('counts down, pauses, resumes and finishes', () => {
    const { result } = renderHook(() => useCountdown(3))
    expect(result.current).toMatchObject({ remaining: 3, status: 'idle' })

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current).toMatchObject({ remaining: 2, status: 'running' })

    act(() => result.current.pause())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current).toMatchObject({ remaining: 2, status: 'paused' })

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(2000))
    expect(result.current).toMatchObject({ remaining: 0, status: 'done' })
  })

  it('resets to the full length, or to a new one', () => {
    const { result } = renderHook(() => useCountdown(60))
    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(10_000))
    act(() => result.current.reset())
    expect(result.current).toMatchObject({ remaining: 60, status: 'idle' })
    act(() => result.current.reset(300))
    expect(result.current).toMatchObject({ remaining: 300, duration: 300 })
  })
})

describe('formatCountdown', () => {
  it('shows minutes and seconds, adding hours when needed', () => {
    expect(formatCountdown(1500)).toBe('25:00')
    expect(formatCountdown(65)).toBe('01:05')
    expect(formatCountdown(3725)).toBe('1:02:05')
  })
})
