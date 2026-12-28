import {
  ALL_CATEGORIES,
  buildOptions,
  categories,
  fromSlug,
  getCardsByCategory,
  shuffle,
  toSlug,
} from '@/features/flashcards/deck'

describe('deck', () => {
  it('turns category names into URL slugs and back', () => {
    expect(toSlug('World History')).toBe('world-history')
    for (const category of categories) expect(fromSlug(toSlug(category))).toBe(category)
    expect(fromSlug('nope')).toBeNull()
  })

  it('filters by category, or returns every card for All', () => {
    expect(getCardsByCategory('Biology').every((c) => c.category === 'Biology')).toBe(true)
    expect(getCardsByCategory(ALL_CATEGORIES).length).toBe(24)
  })

  it('shuffles without changing the input', () => {
    const input = [1, 2, 3, 4]
    const out = shuffle(input)
    expect(input).toEqual([1, 2, 3, 4])
    expect([...out].sort()).toEqual([1, 2, 3, 4])
  })

  it('builds four distinct options that include the answer', () => {
    const pool = getCardsByCategory('JavaScript')
    const options = buildOptions(pool[0], pool)
    expect(options).toHaveLength(4)
    expect(new Set(options).size).toBe(4)
    expect(options).toContain(pool[0].term)
  })
})
