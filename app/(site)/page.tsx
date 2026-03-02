import { Section } from "@/components/ui/section"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <Section>
      <div className="flex flex-col gap-6">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Construyo productos web confiables, claros y escalables.
          </h1>
          <p className="mt-4 text-base text-zinc-700 sm:text-lg">
            Enfoque en impacto, mantenibilidad y decisiones técnicas alineadas al negocio.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="primary" size="lg">
            Agendar una llamada
          </Button>
          <Button href="/portfolio" variant="secondary" size="lg">
            Ver proyectos
          </Button>
        </div>
      </div>
    </Section>
  )
}