import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AddCardView } from '@/features/flashcards/add/AddCardView'
import { buildOptions } from '@/features/flashcards/deck'
import { useCustomCardsStore } from '@/stores/useCustomCardsStore'
import { useHydrationStore } from '@/stores/useHydrationStore'

beforeEach(() => {
  useCustomCardsStore.setState({ cards: [] })
  useHydrationStore.setState({ hydrated: true })
})

async function fill({ category, term, definition, example }) {
  await userEvent.type(screen.getByLabelText('Category'), category)
  await userEvent.type(screen.getByLabelText('Term'), term)
  await userEvent.type(screen.getByLabelText('Definition'), definition)
  await userEvent.type(screen.getByLabelText('Example sentence'), example)
  await userEvent.click(screen.getByRole('button', { name: 'Add flashcard' }))
}

describe('AddCardView', () => {
  it('adds a card, keeps the category for the next one, and lists it', async () => {
    render(<AddCardView />)
    await fill({
      category: 'Chemistry',
      term: 'Ion',
      definition: 'A charged atom',
      example: 'An ___ has a charge.',
    })
    expect(useCustomCardsStore.getState().cards[0]).toMatchObject({
      category: 'Chemistry',
      term: 'Ion',
    })
    expect(screen.getByRole('status')).toHaveTextContent('Card added to Chemistry.')
    expect(screen.getByLabelText('Category')).toHaveValue('Chemistry')
    expect(screen.getByLabelText('Term')).toHaveValue('')
    expect(screen.getByRole('button', { name: /Select to flip/ })).toHaveTextContent('Ion')
    expect(screen.getByRole('button', { name: 'Delete Ion' })).toBeInTheDocument()
  })

  it('needs ___ in the example sentence', async () => {
    render(<AddCardView />)
    await fill({
      category: 'Chemistry',
      term: 'Ion',
      definition: 'A charged atom',
      example: 'No blank',
    })
    expect(screen.getByRole('alert')).toHaveTextContent('Write ___ (three underscores)')
    expect(useCustomCardsStore.getState().cards).toHaveLength(0)
  })
})

describe('buildOptions with your own cards', () => {
  it('fills a small category from the whole deck, without repeating terms', () => {
    const mine = { id: 'c1', category: 'Mine', term: 'Ion', definition: 'x', example: '___' }
    const options = buildOptions(mine, [mine], [mine, mine])
    expect(options).toContain('Ion')
    expect(options).toHaveLength(1)

    const all = [mine, { term: 'Atom' }, { term: 'Atom' }, { term: 'Bond' }, { term: 'Mole' }]
    const more = buildOptions(mine, [mine], all)
    expect(new Set(more).size).toBe(4)
  })
})
