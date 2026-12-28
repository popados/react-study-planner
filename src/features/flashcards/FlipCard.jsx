'use client'

import { useState } from 'react'

const FACE = 'flip-card-face flex flex-col gap-4 rounded-lg border p-6'

/**
 * A card that flips between a term and its definition.
 * Pass `flipped` and `onFlip` to control it; leave them out and it flips itself.
 */
export function FlipCard({ front, back, category, hint = 'Select to flip', flipped, onFlip }) {
  const [ownFlipped, setOwnFlipped] = useState(false)
  const isControlled = flipped !== undefined
  const isFlipped = isControlled ? flipped : ownFlipped

  function handleClick() {
    if (isControlled) onFlip?.()
    else setOwnFlipped((f) => !f)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isFlipped}
      className={`flip-card block min-h-48 w-full cursor-pointer text-left ${isFlipped ? 'is-flipped' : ''}`}
    >
      <span className="flip-card-inner">
        <span
          aria-hidden={isFlipped}
          className={`${FACE} flip-card-front justify-between border-hairline bg-paper`}
        >
          {category ? (
            <span className="self-start rounded-sm bg-moss-soft px-2 py-0.5 text-caption text-ink">
              {category}
            </span>
          ) : null}
          <span className="text-center font-serif text-heading-sm text-ink">{front}</span>
          <span className="self-center text-caption text-graphite">{hint}</span>
        </span>
        <span
          aria-hidden={!isFlipped}
          className={`${FACE} flip-card-back justify-center border-moss bg-moss-soft`}
        >
          <span className="text-center text-body text-ink">{back}</span>
        </span>
      </span>
    </button>
  )
}
