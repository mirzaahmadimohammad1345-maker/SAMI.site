import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'outline' | 'ivory' | 'ghost'

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  className?: string
  to?: string
  href?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-ivory hover:bg-navy-700 shadow-[0_18px_34px_-22px_rgba(10,17,40,0.7)]',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
  ivory: 'bg-ivory text-navy hover:bg-white',
  ghost: 'px-0 text-navy hover:text-gold',
}

export function Button({ children, variant = 'primary', className, to, href, ...rest }: ButtonProps) {
  const classes = cn(
    'group/btn inline-flex h-12 items-center justify-center gap-2.5 rounded-lg px-6 text-[0.8125rem] font-semibold tracking-[0.02em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
