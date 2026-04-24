'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Search, BriefcaseBusiness } from 'lucide-react'
import { Button } from '../ui/button'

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
    <nav className="bg-nike-white border-nike-gray-light w-full border-b">
      <div className="mx-auto flex h-15 w-full items-center justify-between px-8 lg:px-12">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/nike-swoosh.svg"
            alt="Nike"
            width={68}
            height={28}
            className="h-5.5 w-auto"
            priority
          />
        </Link>

        {/* Menu central */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-nike-black border-nike-black pt-6.25 pb-6.25 text-[16px] font-medium transition-all hover:border-b-2"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Search + Icons */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="bg-nike-gray-light group flex h-9 w-45 items-center rounded-full transition-colors">
            {/* 1. O Ícone da Lupa (Independente e AJUSTADO) */}
            <Button className="hover:bg-nike-gray-mid flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all">
              {' '}
              {/* AJUSTE: ml-1.5 cria o recuo à esquerda, shrink-0 impede o esmagamento */}
              <Search
                strokeWidth={2}
                className="text-nike-black h-5.5 w-5.5" // Tamanho robusto
              />
            </Button>

            {/* 2. O Campo de Texto (Input e AJUSTADO) */}
            <input
              type="text"
              placeholder="Search"
              className="placeholder:text-nike-gray-dark text-nike-black w-full bg-transparent pr-4 pl-1 text-[16px] font-medium outline-none" // AJUSTE: pl-1 para ajustar a distância do botão
            />
          </div>

          {/* Icons */}
          <div className="flex h-9 items-center gap-1">
            <button className="hover:bg-nike-gray-light rounded-full p-2 transition-colors">
              <Heart strokeWidth={2} className="text-nike-black h-5.5 w-5.5" />
            </button>

            <button className="hover:bg-nike-gray-light rounded-full p-2 transition-colors">
              <BriefcaseBusiness
                strokeWidth={2}
                className="text-nike-black h-5.5 w-5.5"
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
