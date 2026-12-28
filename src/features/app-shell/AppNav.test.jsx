import { render, screen, within } from '@testing-library/react'
import { AppNav, isActive, NAV_ITEMS } from '@/features/app-shell/AppNav'

describe('isActive', () => {
  it('matches whole path segments only', () => {
    expect(isActive('/study-rooms', '/study')).toBe(false)
    expect(isActive('/study', '/study')).toBe(true)
    expect(isActive('/study-rooms/abc', '/study-rooms')).toBe(true)
    expect(isActive('/habits', '/')).toBe(false)
  })
})

let pathname = '/'
vi.mock('next/navigation', () => ({ usePathname: () => pathname }))

beforeAll(() => {
  // jsdom has no layout, so no scrollIntoView.
  Element.prototype.scrollIntoView = vi.fn()
})

describe('AppNav', () => {
  it('links to every section', () => {
    render(<AppNav />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const { label, href } of NAV_ITEMS) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute('href', href)
    }
  })

  it('marks the current section, including its sub-pages', () => {
    pathname = '/categories/biology'
    render(<AppNav />)
    expect(screen.getByRole('link', { name: 'Categories' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('scrolls the current section into view in the mobile gallery', () => {
    pathname = '/profile'
    render(<AppNav />)
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      block: 'nearest',
      inline: 'nearest',
    })
  })

  it('is a bottom scrolling bar on mobile and a left sidebar from md', () => {
    render(<AppNav />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(nav).toHaveClass('bottom-0', 'md:left-0', 'md:top-0', 'md:border-r')
    expect(nav.querySelector('ul')).toHaveClass('overflow-x-auto', 'snap-x', 'md:flex-col')
  })
})
