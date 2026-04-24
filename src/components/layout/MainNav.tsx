'use client'

import Link from 'next/link'
import { Heart, ShoppingBag, Search } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Men', href: '#' },
  { label: 'Women', href: '#' },
  { label: 'Kids', href: '#' },
  { label: 'Jordan', href: '#' },
  { label: 'NikeSKIMS', href: '#' },
  { label: 'Sport', href: '#' },
]

export function MainNav() {
  return (
    <nav className="bg-nike-white w-full px-10 py-4">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" aria-label="Nike Home" className="flex-shrink-0">
          <svg
            viewBox="0 0 60 22"
            xmlns="http://www.w3.org/2000/svg"
            className="fill-nike-black h-8 w-auto"
          >
            <path d="M59.9 2.2C58.5 3.3 2.3 24.8 0 21.8c-1.1-1.5.7-4.2 2.8-6.3L59.9 2.2z" />
          </svg>
        </Link>

        {/* Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-nike-black hover:text-nike-gray-dark text-[15px] font-medium transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Search + ícones */}
        <div className="flex items-center gap-2">
          <div className="bg-nike-gray-light flex items-center gap-2 rounded-full px-4 py-2">
            <Search className="text-nike-gray-dark h-4 w-4" />
            <input
              type="text"
              placeholder="Search"
              className="placeholder:text-nike-gray-dark w-28 bg-transparent text-[13px] outline-none"
            />
          </div>
          <button
            aria-label="Favorites"
            className="hover:bg-nike-gray-light rounded-full p-2 transition-colors"
          >
            <Heart className="text-nike-black h-5 w-5" />
          </button>
          <button
            aria-label="Cart"
            className="hover:bg-nike-gray-light rounded-full p-2 transition-colors"
          >
            <ShoppingBag className="text-nike-black h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  )
}
