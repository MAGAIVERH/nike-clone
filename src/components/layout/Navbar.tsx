import { TopBar } from './TopBar'
import { MainNav } from './MainNav'

export function Navbar() {
  return (
    <header className="bg-nike-white sticky top-0 z-50 w-full overflow-hidden shadow-sm">
      <TopBar />
      <MainNav />
    </header>
  )
}
