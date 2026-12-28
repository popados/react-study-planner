'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { FlipCard } from '@/features/flashcards/FlipCard'
import { getRandomCards, PICK_COUNT } from '@/features/flashcards/deck'

// The server picks the first hand (so it matches the HTML); Shuffle deals a new one.
export function TodaysPicks({ initialCards }) {
  const [cards, setCards] = useState(initialCards)

  return (
    <section aria-labelledby="picks-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 id="picks-heading" className="font-serif text-heading-lg">
            Today&apos;s picks
          </h1>
          <p className="text-body text-graphite">{PICK_COUNT} random flashcards to warm up with</p>
        </div>
        <Button icon={<Icon name="shuffle" />} onClick={() => setCards(getRandomCards(PICK_COUNT))}>
          Shuffle the cards
        </Button>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.id}>
            <FlipCard category={card.category} front={card.term} back={card.definition} />
          </li>
        ))}
      </ul>
    </section>
  )
}
