import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={cn(
          'section-title mt-3 text-[clamp(1.9rem,3.6vw,3rem)] text-navy',
          align === 'center' && 'mx-auto max-w-[22ch]',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'prose-body mt-4',
            align === 'center' ? 'mx-auto max-w-[54ch]' : 'max-w-[52ch]',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}
