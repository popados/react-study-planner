import { flashcards } from '@/features/flashcards/data'

export const ALL_CATEGORIES = 'All'

/** How many cards Home deals. */
export const PICK_COUNT = 5

/** Category names in deck order. */
export function getCategories(cards = flashcards) {
  return [...new Set(cards.map((card) => card.category))]
}

export const categories = getCategories()

/** "World History" → "world-history", used in /categories/[category] URLs. */
export function toSlug(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function fromSlug(slug) {
  return categories.find((category) => toSlug(category) === slug) ?? null
}

/** `cards` defaults to the built-in deck; pass the merged deck (useDeck) to include your own. */
export function getCardsByCategory(category, cards = flashcards) {
  if (category === ALL_CATEGORIES) return cards
  return cards.filter((card) => card.category === category)
}

export function shuffle(array, random = Math.random) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function getRandomCards(count, pool = flashcards) {
  return shuffle(pool).slice(0, count)
}

/** Four answer options for fill-in-the-blank: the right term and three other terms. */
export function buildOptions(card, pool, allCards = flashcards) {
  const otherTerms = (cards) => [
    ...new Set(cards.map((other) => other.term).filter((term) => term !== card.term)),
  ]
  const fromPool = otherTerms(pool)
  const candidates = fromPool.length >= 3 ? fromPool : otherTerms(allCards)
  return shuffle([card.term, ...shuffle(candidates).slice(0, 3)])
}
