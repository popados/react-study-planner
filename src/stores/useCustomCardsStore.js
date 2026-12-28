import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createId } from '@/lib/id'

// Flashcards you add yourself, same shape as the built-in deck:
// { id, category, term, definition, example } (example contains "___").
// Saved in localStorage; loaded after the first render (see app/providers.jsx).
export const useCustomCardsStore = create(
  persist(
    (set) => ({
      cards: [],
      addCard: (card) =>
        set((s) => ({ cards: [...s.cards, { ...card, id: `custom-${createId()}` }] })),
      removeCard: (id) => set((s) => ({ cards: s.cards.filter((c) => c.id !== id) })),
    }),
    { name: 'flashcards:custom-cards', skipHydration: true },
  ),
)
