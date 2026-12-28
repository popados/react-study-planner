'use client'

import { useId, useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { ALL_CATEGORIES, getCardsByCategory } from '@/features/flashcards/deck'
import { useDeck } from '@/features/flashcards/useDeck'

export const MODES = [
  { id: 'classic', title: 'Classic cards', description: 'Flip the whole card, front to back' },
  { id: 'blank', title: 'Fill in the blank', description: 'Pick the right word for the sentence' },
]

const MAX_CARDS = 12
const MIN_CARDS = 3

export function StudySetup({ settings, onStart }) {
  const [mode, setMode] = useState(settings.mode)
  const [category, setCategory] = useState(settings.category)
  const [count, setCount] = useState(settings.count)
  const { cards, categories } = useDeck()
  const categoryId = useId()
  const countId = useId()

  const maxCount = Math.min(getCardsByCategory(category, cards).length, MAX_CARDS)
  const shownCount = Math.min(count, maxCount)

  return (
    <form
      className="mx-auto flex w-full max-w-xl flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        onStart({ mode, category, count: shownCount })
      }}
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-label text-ink">Mode</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODES.map((m) => (
            <label
              key={m.id}
              className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring ${
                mode === m.id
                  ? 'border-moss bg-moss-soft'
                  : 'border-rule bg-paper hover:bg-paper-deep'
              }`}
            >
              <input
                type="radio"
                name="mode"
                value={m.id}
                checked={mode === m.id}
                onChange={() => setMode(m.id)}
                className="sr-only"
              />
              <span className="flex items-center gap-2 text-label text-ink">
                {mode === m.id ? <Icon name="circle-check" className="text-moss" /> : null}
                {m.title}
              </span>
              <span className="text-body-sm text-graphite">{m.description}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={categoryId} className="text-label text-ink">
          Category
        </label>
        <select
          id={categoryId}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="min-h-control w-full rounded-md border border-rule bg-paper px-4 text-body text-ink"
        >
          <option value={ALL_CATEGORIES}>All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={countId} className="flex items-center justify-between text-label text-ink">
          <span>Number of cards</span>
          <span className="text-moss">{shownCount}</span>
        </label>
        <input
          id={countId}
          type="range"
          min={Math.min(MIN_CARDS, maxCount)}
          max={maxCount}
          value={shownCount}
          onChange={(event) => setCount(Number(event.target.value))}
          className="min-h-target w-full accent-moss"
        />
      </div>

      <Button type="submit" variant="primary" block icon={<Icon name="graduation-cap" />}>
        Start studying
      </Button>
    </form>
  )
}
