import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BlankSession } from '@/features/flashcards/study/BlankSession'
import { ClassicSession } from '@/features/flashcards/study/ClassicSession'

const CARDS = [
  {
    id: 'a',
    category: 'Biology',
    term: 'Osmosis',
    definition: 'Water across a membrane',
    example: 'Water enters through ___.',
    options: ['Osmosis', 'Enzyme', 'Nucleus', 'Chromosome'],
  },
  {
    id: 'b',
    category: 'Biology',
    term: 'Enzyme',
    definition: 'A protein that speeds up reactions',
    example: 'This ___ breaks down starch.',
    options: ['Nucleus', 'Enzyme', 'Osmosis', 'Chromosome'],
  },
]

describe('ClassicSession', () => {
  it('flips each card, then counts the ones you knew', async () => {
    const onComplete = vi.fn()
    render(<ClassicSession cards={CARDS} onComplete={onComplete} />)

    await userEvent.click(screen.getByRole('button', { name: /Osmosis/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Mark as known' }))
    expect(screen.getByText('Card 2 of 2')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Enzyme/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Mark as still learning' }))
    expect(onComplete).toHaveBeenCalledWith({ correct: 1, total: 2 })
  })
})

describe('BlankSession', () => {
  it('marks a right answer and moves on', async () => {
    const onComplete = vi.fn()
    render(<BlankSession cards={CARDS} onComplete={onComplete} />)

    await userEvent.click(screen.getByRole('button', { name: 'Osmosis' }))
    expect(screen.getByRole('status')).toHaveTextContent('Correct.')
    await userEvent.click(screen.getByRole('button', { name: 'Go to the next question' }))

    await userEvent.click(screen.getByRole('button', { name: 'Nucleus' }))
    expect(screen.getByRole('alert')).toHaveTextContent('The answer is “Enzyme”')
    await userEvent.click(screen.getByRole('button', { name: 'See your results' }))
    expect(onComplete).toHaveBeenCalledWith({ correct: 1, total: 2 })
  })

  it('locks the answers after one choice', async () => {
    render(<BlankSession cards={CARDS} onComplete={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: 'Enzyme' }))
    expect(screen.getByRole('button', { name: 'Osmosis' })).toBeDisabled()
  })
})
