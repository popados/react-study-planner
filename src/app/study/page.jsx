import { ALL_CATEGORIES, fromSlug } from '@/features/flashcards/deck'
import { StudyScreen } from '@/features/flashcards/study/StudyScreen'

export const metadata = { title: 'Study' }

// /study?category=<slug> preselects a category (from a category page).
export default async function StudyPage({ searchParams }) {
  const { category } = await searchParams
  const initialCategory = (typeof category === 'string' && fromSlug(category)) || ALL_CATEGORIES
  return <StudyScreen initialCategory={initialCategory} />
}
