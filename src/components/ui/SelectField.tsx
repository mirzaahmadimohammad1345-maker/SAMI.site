import { ChevronDown } from './Icons'

export type SelectOption = { value: string; label: string }

export function SelectField({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  className?: string
}) {
  return (
    <label className={className}>
      <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
        {label}
      </span>
      <span className="relative mt-1.5 block">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-lg border border-line bg-white py-2.5 pl-3 pr-9 text-[0.8125rem] font-medium text-navy transition-colors hover:border-navy/30 focus:border-gold focus:outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-navy/40" />
      </span>
    </label>
  )
}
