'use client'

import { useId, useState } from 'react'
import { Alert } from '@/components/Alert'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { formatCountdown, useCountdown } from '@/hooks/useCountdown'

export const PRESETS = [
  { id: 'focus', label: 'Focus', minutes: 25 },
  { id: 'short', label: 'Short break', minutes: 5 },
  { id: 'long', label: 'Long break', minutes: 15 },
]

const MAX_MINUTES = 180

export function TimersView() {
  const [presetId, setPresetId] = useState('focus')
  const [customMinutes, setCustomMinutes] = useState(45)
  const timer = useCountdown(PRESETS[0].minutes * 60)
  const customId = useId()

  const isBreak = presetId === 'short' || presetId === 'long'
  const customValid =
    Number.isInteger(customMinutes) && customMinutes >= 1 && customMinutes <= MAX_MINUTES

  function choose(id, minutes) {
    setPresetId(id)
    timer.reset(minutes * 60)
  }

  return (
    <div className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-label text-ink">Timer length</legend>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={presetId === p.id}
              onClick={() => choose(p.id, p.minutes)}
              className={`flex min-h-control cursor-pointer flex-col items-start justify-center rounded-md border px-4 text-left ${
                presetId === p.id
                  ? 'border-moss bg-moss-soft'
                  : 'border-rule bg-paper hover:bg-paper-deep'
              }`}
            >
              <span className="text-label text-ink">{p.label}</span>
              <span className="text-caption text-graphite">{p.minutes} min</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-2">
            <label htmlFor={customId} className="text-label text-ink">
              Custom length (minutes)
            </label>
            <input
              id={customId}
              type="number"
              min={1}
              max={MAX_MINUTES}
              value={Number.isNaN(customMinutes) ? '' : customMinutes}
              onChange={(e) => setCustomMinutes(e.target.valueAsNumber)}
              className="min-h-control w-32 rounded-md border border-rule bg-paper px-4 text-body text-ink"
            />
          </div>
          <Button
            aria-pressed={presetId === 'custom'}
            disabled={!customValid}
            onClick={() => choose('custom', customMinutes)}
          >
            Use custom length
          </Button>
        </div>
        {!customValid ? (
          <p className="text-body-sm text-graphite">Enter 1 to {MAX_MINUTES} minutes.</p>
        ) : null}
      </fieldset>

      <section
        aria-label="Timer"
        className="flex flex-col items-center gap-6 rounded-lg bg-paper-deep p-8 text-center"
      >
        <p
          className="font-serif text-heading-xl text-ink tabular-nums"
          role="timer"
          aria-label={`${formatCountdown(timer.remaining)} remaining`}
        >
          {formatCountdown(timer.remaining)}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {timer.status === 'running' ? (
            <Button variant="primary" icon={<Icon name="pause" />} onClick={timer.pause}>
              Pause
            </Button>
          ) : (
            <Button variant="primary" icon={<Icon name="play" />} onClick={timer.start}>
              {timer.status === 'paused' ? 'Resume' : 'Start'}
            </Button>
          )}
          <Button
            icon={<Icon name="rotate-ccw" />}
            disabled={timer.status === 'idle'}
            onClick={() => timer.reset()}
          >
            Reset
          </Button>
        </div>
      </section>

      {timer.status === 'done' ? (
        <Alert tone="success">
          {isBreak
            ? 'Break over. Ready for the next focus session?'
            : 'Time’s up. Take a short break.'}
        </Alert>
      ) : null}
    </div>
  )
}
