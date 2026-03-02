import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils/cn"

type ButtonVariant = "primary" | "secondary" | "ghost"
type ButtonSize = "sm" | "md" | "lg"

const base =
  "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-800 focus-visible:ring-zinc-900 ring-offset-white",
  secondary:
    "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus-visible:ring-zinc-400 ring-offset-white",
  ghost:
    "bg-transparent text-zinc-900 hover:bg-zinc-100 focus-visible:ring-zinc-400 ring-offset-white",
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
}

type ButtonBaseProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

type ButtonAsButtonProps = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string
    prefetch?: boolean
  }

export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  const { variant = "primary", size = "md", className, ...rest } = props as any

  const classes = cn(base, variants[variant], sizes[size], className)

  if ("href" in props && typeof props.href === "string") {
    const { href, prefetch, ...aProps } = rest as ButtonAsLinkProps
    return (
      <Link href={href} prefetch={prefetch} className={classes} {...aProps} />
    )
  }

  return <button className={classes} {...(rest as ButtonAsButtonProps)} />
}