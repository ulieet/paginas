import Link from "next/link"

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#contacto", label: "Contacto" },
]

export default function NavLinks() {
  return (
    <div className="hidden md:flex items-center space-x-8">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </div>
  )
}
