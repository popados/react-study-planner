import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { categories, getCardsByCategory, toSlug } from '@/features/flashcards/deck'

export const metadata = { title: 'Categories' }

export default function CategoriesPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Categories</h1>
        <p className="text-body text-graphite">Browse decks by topic</p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`/categories/${toSlug(category)}`}
              className="flex h-full items-start justify-between gap-4 rounded-lg border border-hairline bg-paper-deep p-6 text-ink no-underline hover:border-moss hover:bg-moss-soft"
            >
              <span className="flex flex-col gap-1">
                <span className="font-serif text-heading-sm">{category}</span>
                <span className="text-body-sm text-graphite">
                  {getCardsByCategory(category).length} cards
                </span>
              </span>
              <Icon name="arrow-right" size={24} className="text-moss" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
