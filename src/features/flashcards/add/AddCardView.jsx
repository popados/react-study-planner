'use client'

import Link from 'next/link'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { AddCardForm } from '@/features/flashcards/add/AddCardForm'
import { FlipCard } from '@/features/flashcards/FlipCard'
import { useDeck } from '@/features/flashcards/useDeck'
import { useCustomCardsStore } from '@/stores/useCustomCardsStore'
import { useHydrationStore } from '@/stores/useHydrationStore'

export function AddCardView() {
  const hydrated = useHydrationStore((s) => s.hydrated)
  const { categories } = useDeck()
  const cards = useCustomCardsStore((s) => s.cards)
  const addCard = useCustomCardsStore((s) => s.addCard)
  const removeCard = useCustomCardsStore((s) => s.removeCard)

  return (
    <div className="flex flex-col gap-8">
      <AddCardForm categories={categories} onAdd={addCard} />

      <section aria-labelledby="your-cards-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="your-cards-heading" className="font-serif text-heading-sm">
            Your cards
          </h2>
          {cards.length > 0 ? (
            <Link
              href="/study"
              className="inline-flex min-h-target items-center gap-2 text-body-sm text-link underline underline-offset-2"
            >
              Study them
              <Icon name="arrow-right" />
            </Link>
          ) : null}
        </div>
        {!hydrated ? (
          <p className="text-body text-graphite">Loading your cards…</p>
        ) : cards.length === 0 ? (
          <p className="rounded-lg bg-paper-deep p-6 text-center text-body-sm text-graphite">
            Cards you add appear here and in Study, alongside the built-in deck.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cards.toReversed().map((card) => (
              <li key={card.id} className="flex flex-col gap-2">
                <FlipCard category={card.category} front={card.term} back={card.definition} />
                <Button
                  className="self-end"
                  icon={<Icon name="trash-2" />}
                  onClick={() => {
                    if (window.confirm(`Delete the card “${card.term}”?`)) removeCard(card.id)
                  }}
                >
                  Delete {card.term}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
