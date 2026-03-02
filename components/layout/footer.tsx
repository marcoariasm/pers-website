import Link from "next/link"
import { Container } from "@/components/ui/container"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-zinc-600">
          © {year} Tu Nombre. Todos los derechos reservados.
        </div>

        <div className="flex items-center gap-4 text-sm">
          <Link className="text-zinc-700 hover:text-zinc-900" href="/contact">
            Contacto
          </Link>
          <a
            className="text-zinc-700 hover:text-zinc-900"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  )
}