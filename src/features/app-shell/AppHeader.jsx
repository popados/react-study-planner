import Link from 'next/link'

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'Flashcards' // || : an empty value (e.g. unset in hPanel) falls back too

// On every page: the app name (no logo yet, so set in serif).
export function AppHeader() {
  return (
    <header className="border-b border-hairline px-4 py-4 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="font-serif text-heading-md text-ink no-underline">
          {APP_NAME}
        </Link>
      </div>
    </header>
  )
}
