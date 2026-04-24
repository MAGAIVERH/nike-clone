import { TopBar } from './TopBar'
import { MainNav } from './MainNav'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <TopBar />
      <MainNav />
    </header>
  )
}
