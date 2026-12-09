import { useFavorites } from '../../lib/favorites'
import { cn } from '../../lib/cn'
import { Heart } from '../ui/Icons'

export function FavoriteButton({
  slug,
  name,
  className,
}: {
  slug: string
  name: string
  className?: string
}) {
  const { has, toggle } = useFavorites()
  const saved = has(slug)

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggle(slug)
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved properties` : `Save ${name}`}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full border backdrop-blur-sm transition-all duration-300',
        saved
          ? 'border-gold bg-gold text-navy'
          : 'border-white/40 bg-navy/25 text-ivory hover:border-gold hover:text-gold',
        className,
      )}
    >
      <Heart filled={saved} className="h-4 w-4" />
    </button>
  )
}
