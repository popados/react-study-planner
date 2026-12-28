'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { FlipCard } from '@/features/flashcards/FlipCard'

// Classic mode: flip the card, then say whether you knew it.
export function ClassicSession({ cards, onComplete }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [correct, setCorrect] = useState(0)

  const card = cards[index]
  const isLast = index === cards.length - 1

  function assess(knewIt) {
    const nextCorrect = knewIt ? correct + 1 : correct
    if (isLast) {
      onComplete({ correct: nextCorrect, total: cards.length })
      return
    }
    setCorrect(nextCorrect)
    setFlipped(false)
    setIndex((i) => i + 1)
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <p className="text-center text-caption text-graphite">
        Card {index + 1} of {cards.length}
      </p>

      <FlipCard
        key={card.id}
        category={card.category}
        front={card.term}
        back={card.definition}
        hint="Select to reveal"
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
      />

      {flipped ? (
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => assess(false)} icon={<Icon name="rotate-ccw" />}>
            Mark as still learning
          </Button>
          <Button variant="primary" onClick={() => assess(true)} icon={<Icon name="check" />}>
            Mark as known
          </Button>
        </div>
      ) : (
        <p className="text-center text-body-sm text-graphite">Flip the card, then rate yourself</p>
      )}
    </div>
  )
}
