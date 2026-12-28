'use client'

import { useMemo } from 'react'
import { flashcards } from '@/features/flashcards/data'
import { getCategories } from '@/features/flashcards/deck'
import { useCustomCardsStore } from '@/stores/useCustomCardsStore'

/** The built-in deck plus the cards you added, and their categories. Client only. */
export function useDeck() {
  const customCards = useCustomCardsStore((s) => s.cards)
  return useMemo(() => {
    const cards = [...flashcards, ...customCards]
    return { cards, categories: getCategories(cards) }
  }, [customCards])
}
