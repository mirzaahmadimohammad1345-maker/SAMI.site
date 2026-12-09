import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { formatPrice, locationLabel, properties } from '../data/properties'
import { agents } from '../data/site'
import { useFavorites } from '../lib/favorites'
import { PageHero } from '../components/property/PageHero'
import { PropertyGallery } from '../components/property/PropertyGallery'
import { PropertyCard } from '../components/property/PropertyCard'
import { InquiryDialog, type InquiryMode } from '../components/property/InquiryDialog'
import { Button } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import {
  Area,
  ArrowRight,
  Bath,
  Bed,
  Calendar,
  Check,
  Heart,
  Mail,
  MapPin,
  Phone,
} from '../components/ui/Icons'
import { NotFoundPage } from './NotFoundPage'

export function PropertyDetailPage() {
  const { slug } = useParams()
  const property = properties.find((item) => item.slug === slug)
  const { has, toggle } = useFavorites()
  const [dialog, setDialog] = useState<InquiryMode | null>(null)

  if (!property) return <NotFoundPage />

  const agent = agents.find((item) => item.id === property.agentId) ?? agents[0]
  const saved = has(property.slug)
  const similar = [...properties]
    .filter((item) => item.slug !== property.slug)
    .sort((a, b) => {
      const scoreA = Number(a.type === property.type) + Number(a.region === property.region)
      const scoreB = Number(b.type === property.type) + Number(b.region === property.region)
      return scoreB - scoreA
    })
    .slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={property.type}
        title={property.name}
        description={locationLabel(property)}
        image={property.images[0]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="font-display text-[1.6rem] font-bold text-gold">
            {formatPrice(property.price)}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] text-ivory/65">
            <span className="flex items-center gap-2">
              <Bed className="h-4 w-4 text-gold" /> {property.beds} bedrooms
            </span>
            <span className="flex items-center gap-2">
              <Bath className="h-4 w-4 text-gold" /> {property.baths} bathrooms
            </span>
            <span className="flex items-center gap-2">
              <Area className="h-4 w-4 text-gold" /> {property.sqft.toLocaleString()} sq ft
            </span>
          </div>
          <button
            type="button"
            onClick={() => toggle(property.slug)}
            aria-pressed={saved}
            className={`ml-auto inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
              saved
                ? 'border-gold bg-gold text-navy'
                : 'border-ivory/30 text-ivory hover:border-gold hover:text-gold'
            }`}
          >
            <Heart filled={saved} className="h-4 w-4" />
            {saved ? 'Saved' : 'Save property'}
          </button>
        </div>
      </PageHero>

      <section className="bg-ivory pb-28 pt-10 md:pt-14 lg:pb-16">
        <div className="container-shell">
          <PropertyGallery property={property} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-6 border-b border-line pb-8 sm:grid-cols-4">
                {[
                  { label: 'Bedrooms', value: `${property.beds}` },
                  { label: 'Bathrooms', value: `${property.baths}` },
                  { label: 'Interior', value: `${property.sqft.toLocaleString()} sq ft` },
                  { label: 'Year built', value: `${property.year}` },
                ].map((spec) => (
                  <div key={spec.label}>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                      {spec.label}
                    </p>
                    <p className="mt-1.5 font-display text-[1.05rem] font-bold text-navy">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="section-title mt-10 text-[1.6rem] text-navy">About this property</h2>
              <p className="prose-body mt-4">{property.description}</p>

              <h3 className="section-title mt-10 text-[1.25rem] text-navy">Key features</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {property.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-navy/65">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <h3 className="section-title mt-10 text-[1.25rem] text-navy">Amenities</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.75rem] text-navy/60"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div className="rounded-xl border border-line bg-white p-6">
                  <p className="eyebrow">Listing agent</p>
                  <div className="mt-4 flex items-center gap-4">
                    <Photo
                      id={agent.image}
                      alt={`Portrait of ${agent.name}, ${agent.role}`}
                      sizes="64px"
                      widths={[160, 320]}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-display text-[1rem] font-bold text-navy">{agent.name}</p>
                      <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold">
                        {agent.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-2.5">
                    <Button onClick={() => setDialog('contact')}>Contact Agent</Button>
                    <Button variant="outline" onClick={() => setDialog('viewing')}>
                      <Calendar className="h-4 w-4" />
                      Schedule a Viewing
                    </Button>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.78rem]">
                    <a
                      href={`tel:${agent.phone.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2.5 text-navy/60 transition-colors hover:text-gold"
                    >
                      <Phone className="h-4 w-4 text-gold" /> {agent.phone}
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-2.5 break-all text-navy/60 transition-colors hover:text-gold"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-gold" /> {agent.email}
                    </a>
                  </div>
                </div>

                <div className="rounded-xl bg-mist p-6">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                    Guide price
                  </p>
                  <p className="mt-2 font-display text-[1.6rem] font-bold text-navy">
                    {formatPrice(property.price)}
                  </p>
                  <dl className="mt-5 space-y-2.5 border-t border-navy/10 pt-5 text-[0.8125rem]">
                    {[
                      ['Property type', property.type],
                      ['Location', `${property.city}, ${property.region}`],
                      ['Year built', String(property.year)],
                      ['Reference', `HP-${property.slug.slice(0, 4).toUpperCase()}-${property.year}`],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-4">
                        <dt className="text-navy/45">{label}</dt>
                        <dd className="text-right font-medium text-navy/75">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-20 border-t border-line pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="section-title text-[clamp(1.5rem,2.8vw,2rem)] text-navy">
                Similar properties
              </h2>
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold"
              >
                View all properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.slug} property={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display text-[0.95rem] font-bold text-navy">
              {formatPrice(property.price)}
            </p>
            <p className="flex items-center gap-1 text-[0.65rem] text-navy/45">
              <MapPin className="h-3 w-3 shrink-0 text-gold" />
              <span className="truncate">{property.city}</span>
            </p>
          </div>
          <Button onClick={() => setDialog('contact')} className="shrink-0 px-5">
            Contact Agent
          </Button>
        </div>
      </div>

      <InquiryDialog
        open={dialog !== null}
        mode={dialog ?? 'contact'}
        onClose={() => setDialog(null)}
        propertyName={property.name}
        agentName={agent.name}
      />
    </>
  )
}
