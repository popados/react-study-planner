'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/components/Icon'

export function formatClock(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

// Counts up from `startedAt` (a Date.now() value). Mounted only while a session runs.
export function Timer({ startedAt }) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [startedAt])

  return (
    <p className="inline-flex shrink-0 items-center gap-2 rounded-md bg-paper-deep px-3 py-2 text-body-sm text-ink tabular-nums">
      <Icon name="timer" />
      <span className="sr-only">Time elapsed</span>
      {formatClock(seconds)}
    </p>
  )
}
