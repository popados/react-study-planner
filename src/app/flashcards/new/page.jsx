import { AddCardView } from '@/features/flashcards/add/AddCardView'

export const metadata = { title: 'Add a flashcard' }

export default function Page() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Add a flashcard</h1>
        <p className="text-body text-graphite">Make your own cards to study alongside the deck</p>
      </div>
      <AddCardView />
    </div>
  )
}
