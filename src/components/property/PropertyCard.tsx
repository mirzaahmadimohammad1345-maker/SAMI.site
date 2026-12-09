import { Link } from 'react-router-dom'
import { formatPrice, locationLabel, type Property } from '../../data/properties'
import { Photo } from '../ui/Photo'
import { Area, Bath, Bed, MapPin } from '../ui/Icons'
import { FavoriteButton } from './FavoriteButton'

export function PropertyCard({ property }: { property: Property }) {
  const alt = `Exterior view of ${property.name} featuring ${property.highlights[0].toLowerCase()}`

  return (
    <article className="group relative overflow-hidden rounded-xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-42px_rgba(10,17,40,0.55)]">
      <Link to={`/properties/${property.slug}`} className="block">
        <div className="relative overflow-hidden">
          <Photo
            id={property.images[0]}
            alt={alt}
            sizes="(min-width: 1280px) 380px, (min-width: 640px) 45vw, 90vw"
            className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy">
            {property.type}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-[1.0625rem] font-bold tracking-tight text-navy">
                {property.name}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] text-navy/55">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                <span className="truncate">{locationLabel(property)}</span>
              </p>
            </div>
            <p className="shrink-0 font-display text-[0.9375rem] font-bold text-navy">
              {formatPrice(property.price)}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-[0.75rem] text-navy/55">
            <span className="flex items-center gap-1.5">
              <Bed className="h-4 w-4 text-navy/35" /> {property.beds} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-navy/35" /> {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5">
              <Area className="h-4 w-4 text-navy/35" /> {property.sqft.toLocaleString()} sq ft
            </span>
          </div>
        </div>
      </Link>

      <FavoriteButton slug={property.slug} name={property.name} className="absolute right-4 top-4" />
    </article>
  )
}
