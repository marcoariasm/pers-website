import * as React from "react"
import { cn } from "@/lib/utils/cn"
import { Container } from "@/components/ui/container"

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  size?: "default" | "narrow" | "wide"
  padded?: boolean
}

export function Section({
  className,
  size = "default",
  padded = true,
  ...props
}: SectionProps) {
  return (
    <section className={cn(padded && "py-14 sm:py-16", className)} {...props}>
      <Container size={size}>{props.children}</Container>
    </section>
  )
}