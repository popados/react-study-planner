'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Icon } from '@/components/Icon'

export const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: 'house' },
  { href: '/categories', label: 'Categories', icon: 'layout-grid' },
  { href: '/study', label: 'Study', icon: 'graduation-cap' },
  { href: '/flashcards/new', label: 'Add card', icon: 'square-plus' },
  { href: '/habits', label: 'Habits', icon: 'repeat' },
  { href: '/timers', label: 'Timers', icon: 'timer' },
  { href: '/study-rooms', label: 'Study rooms', icon: 'users' },
  { href: '/todos', label: 'To-do', icon: 'list-todo' },
  { href: '/calendar', label: 'Calendar', icon: 'calendar' },
  { href: '/profile', label: 'Profile', icon: 'user' },
]

// Whole path segments only: /study is not active on /study-rooms.
export function isActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

// Main navigation, one list in two layouts:
// - mobile: a bar fixed to the bottom that scrolls sideways like a gallery,
//   snapping to each item; the active item is scrolled into view.
// - md and up: a sidebar fixed to the left edge (layout.jsx leaves room for it).
export function AppNav() {
  const pathname = usePathname()
  const activeRef = useRef(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [pathname])

  return (
    <nav
      aria-label="Main"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-paper md:inset-x-auto md:top-0 md:left-0 md:w-56 md:border-t-0 md:border-r md:pb-0 md:overflow-y-auto"
    >
      <ul className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto px-2 md:flex-col md:gap-1 md:overflow-visible md:px-3 md:py-6">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = isActive(pathname, href)
          return (
            <li key={href} className="shrink-0 snap-start md:shrink">
              <Link
                ref={active ? activeRef : undefined}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-control min-w-22 flex-col items-center justify-center gap-0.5 rounded-md px-2 py-2 text-caption no-underline -outline-offset-2 md:flex-row md:justify-start md:gap-3 md:px-3 md:text-label ${
                  active
                    ? 'bg-moss-soft text-moss'
                    : 'text-graphite hover:bg-paper-deep hover:text-ink'
                }`}
              >
                <Icon name={icon} size={24} />
                <span>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
