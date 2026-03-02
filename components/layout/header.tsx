import Link from "next/link"
import { Container } from "@/components/ui/container"
import { Button } from "@/components/ui/button"

const nav = [
  { href: "/about", label: "Sobre mí" },
  { href: "/services", label: "Servicios" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contacto" },
] as const

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-zinc-900">
          Tu Nombre
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-700 hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/contact" variant="primary" size="sm">
            Agendar
          </Button>
        </div>
      </Container>
    </header>
  )
}