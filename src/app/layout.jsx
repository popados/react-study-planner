// Fonts are self-hosted from pinned npm packages: no network needed at build or run time.
import '@fontsource-variable/inter'
import '@fontsource-variable/source-serif-4/opsz.css'
import '@fontsource-variable/source-serif-4/opsz-italic.css'
import './globals.css'
import { Providers } from '@/app/providers'
import { AppHeader } from '@/features/app-shell/AppHeader'
import { AppNav } from '@/features/app-shell/AppNav'

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'Flashcards' // || : an empty value (e.g. unset in hPanel) falls back too

export const metadata = {
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: 'Flip through flashcards, study by topic and track your progress.',
}

export default function RootLayout({ children }) {
  return (
    // The whole site uses the Classic dark palette (see globals.css).
    <html lang="en" data-palette="classic-dark" data-theme="dark">
      <body>
        <Providers>
          {/* md and up: leave room on the left for the sidebar nav (w-56). */}
          <div className="md:pl-56">
            <AppHeader />
            <main className="pb-nav">{children}</main>
          </div>
          <AppNav />
        </Providers>
      </body>
    </html>
  )
}
