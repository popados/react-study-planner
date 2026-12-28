import Link from 'next/link'
import { connection } from 'next/server'
import { Icon } from '@/components/Icon'
import { getRandomCards, PICK_COUNT } from '@/features/flashcards/deck'
import { TodaysPicks } from '@/features/flashcards/TodaysPicks'

// Home: a fresh random hand on every visit, dealt on the server.
export default async function HomePage() {
  await connection() // render per request, not once at build time
  const cards = getRandomCards(PICK_COUNT)

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-8 md:px-8">
      <TodaysPicks initialCards={cards} />

      <section className="flex flex-col items-center gap-4 rounded-lg bg-paper-deep p-8 text-center">
        <p className="text-body text-graphite">Ready to focus on a topic or race the clock?</p>
        <Link
          href="/study"
          className="inline-flex min-h-control items-center gap-2 rounded-md border border-moss bg-moss px-4 text-label text-on-moss no-underline hover:brightness-92"
        >
          Start a study session
          <Icon name="arrow-right" />
        </Link>
      </section>
    </div>
  )
}
