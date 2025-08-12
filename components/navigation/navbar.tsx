import Logo from "./logo"

import NavLinks from "./nav-links"

export default function Navbar() {
  return (
    <nav className="relative border-b bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
    <Logo />
    <div className="absolute left-1/2 transform -translate-x-1/2">
      <NavLinks />
    </div>
  </div>
</nav>

  )
}
