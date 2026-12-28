'use client'

import { useEffect, useState } from 'react'

// A countdown that stays accurate when the tab is in the background: it keeps the
// end time and recomputes what's left, rather than counting ticks.
// status: 'idle' (not started), 'running', 'paused', 'done'.
export function useCountdown(durationSeconds) {
  const [state, setState] = useState({
    duration: durationSeconds,
    remaining: durationSeconds,
    endsAt: null,
    status: 'idle',
  })

  useEffect(() => {
    if (state.status !== 'running') return
    const id = setInterval(() => {
      setState((s) => {
        if (s.status !== 'running') return s
        const remaining = Math.max(0, Math.ceil((s.endsAt - Date.now()) / 1000))
        return remaining === 0
          ? { ...s, remaining: 0, endsAt: null, status: 'done' }
          : { ...s, remaining }
      })
    }, 250)
    return () => clearInterval(id)
  }, [state.status])

  return {
    ...state,
    start: () =>
      setState((s) => {
        const remaining = s.status === 'done' ? s.duration : s.remaining
        return { ...s, remaining, endsAt: Date.now() + remaining * 1000, status: 'running' }
      }),
    pause: () =>
      setState((s) =>
        s.status === 'running'
          ? {
              ...s,
              remaining: Math.max(0, Math.ceil((s.endsAt - Date.now()) / 1000)),
              endsAt: null,
              status: 'paused',
            }
          : s,
      ),
    /** Back to the full length; pass a new length in seconds to change it. */
    reset: (nextDuration) =>
      setState((s) => {
        const duration = nextDuration ?? s.duration
        return { duration, remaining: duration, endsAt: null, status: 'idle' }
      }),
  }
}

export function formatCountdown(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const mm = String(m).padStart(2, '0')
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}
