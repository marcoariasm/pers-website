import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Tu Nombre — Profesional",
    template: "%s — Tu Nombre",
  },
  description: "Portfolio profesional, servicios y contacto.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  )
}