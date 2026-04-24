import Link from 'next/link'

const TOP_LINKS = [
  { label: 'Find a Store', href: '#' },
  { label: 'Help', href: '#' },
  { label: 'Join Us', href: '#' },
  { label: 'Sign In', href: '#' },
]

export function TopBar() {
  return (
    <div className="w-full bg-(--color-nike-gray-light) px-10 py-2">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <div className="w-16" />
        <nav className="flex items-center gap-4">
          {TOP_LINKS.map((item, index) => (
            <span key={item.label} className="flex items-center gap-4">
              {index > 0 && (
                <span className="text-nike-gray-dark text-[10px]">|</span>
              )}
              <Link
                href={item.href}
                className="text-nike-black hover:text-nike-gray-dark text-[11px] transition-colors"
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
