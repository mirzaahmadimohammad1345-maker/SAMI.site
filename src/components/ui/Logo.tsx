import { cn } from '../../lib/cn'

export function Logo({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', tone === 'light' ? 'text-ivory' : 'text-navy', className)}>
      <svg
        viewBox="0 0 34 34"
        className="h-9 w-9 shrink-0 text-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6.5 27.5V12.5l6-4.5 6 4.5v15" />
        <path d="M18.5 27.5V9l6-4 6 4v18.5" />
        <path d="M4 27.5h26" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[1.02rem] font-bold tracking-[0.2em]">HORIZON</span>
        <span className="mt-1.5 block text-[0.55rem] font-medium tracking-[0.34em] opacity-65">
          PROPERTIES
        </span>
      </span>
    </span>
  )
}
