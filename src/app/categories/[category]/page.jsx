import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/Icon'
import { FlipCard } from '@/features/flashcards/FlipCard'
import { categories, fromSlug, getCardsByCategory, toSlug } from '@/features/flashcards/deck'

// The deck's categories are fixed: any other slug is a plain 404 page.
export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((category) => ({ category: toSlug(category) }))
}

export async function generateMetadata({ params }) {
  const { category } = await params
  return { title: fromSlug(category) ?? 'Category not found' }
}

export default async function CategoryPage({ params }) {
  const category = fromSlug((await params).category)
  if (!category) notFound()
  const cards = getCardsByCategory(category)

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <Link
            href="/categories"
            className="inline-flex min-h-target items-center gap-2 self-start text-body-sm text-link underline underline-offset-2"
          >
            <Icon name="arrow-left" />
            All categories
          </Link>
          <h1 className="font-serif text-heading-lg">{category}</h1>
          <p className="text-body text-graphite">{cards.length} cards</p>
        </div>
        <Link
          href={`/study?category=${toSlug(category)}`}
          className="inline-flex min-h-control items-center gap-2 self-start rounded-md border border-moss bg-moss px-4 text-label text-on-moss no-underline hover:brightness-92 sm:self-auto"
        >
          <Icon name="graduation-cap" />
          Study this category
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.id}>
            <FlipCard front={card.term} back={card.definition} />
          </li>
        ))}
      </ul>
    </div>
  )
}
