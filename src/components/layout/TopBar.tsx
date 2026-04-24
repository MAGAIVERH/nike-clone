import Link from 'next/link'
import Image from 'next/image'

const TOP_LINKS = [
  { label: 'Find a Store', href: '#' },
  { label: 'Help', href: '#' },
  { label: 'Join Us', href: '#' },
  { label: 'Sign In', href: '#' },
]

export function TopBar() {
  return (
    <div className="bg-nike-gray-light w-full">
      <div className="mx-auto flex h-9 w-full items-center justify-between px-8 lg:px-12">
        {/* Esquerda — Jordan + Converse */}
        <div className="flex items-center gap-7">
          <Link href="#" aria-label="Jordan">
            <Image
              src="/Jumpman_logo.png"
              alt="Jordan"
              width={18}
              height={18}
              className="h-5.5 w-5.5 object-contain"
            />
          </Link>
          <Link href="#" aria-label="Converse">
            <Image
              src="/converse-logo.png"
              alt="Converse"
              width={64}
              height={13}
              className="h-4.5 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Direita — links com separadores */}
        <nav className="flex items-center">
          {TOP_LINKS.map((item, index) => (
            <span key={item.label} className="flex items-center">
              {index > 0 && (
                <span className="text-nike-gray-dark px-4 text-[11px]">|</span>
              )}
              <Link
                href={item.href}
                className="text-nike-black hover:text-nike-gray-dark text-[12px] font-medium transition-colors"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </div>
  )
}
