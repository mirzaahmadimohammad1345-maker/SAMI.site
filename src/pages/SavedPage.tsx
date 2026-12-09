import { Link } from 'react-router-dom'
import { PageHero } from '../components/property/PageHero'
import { PropertyCard } from '../components/property/PropertyCard'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { ArrowRight, Heart } from '../components/ui/Icons'
import { properties } from '../data/properties'
import { useFavorites } from '../lib/favorites'

export function SavedPage() {
  const { ids } = useFavorites()
  const saved = properties.filter((property) => ids.includes(property.slug))

  return (
    <>
      <PageHero
        eyebrow="Saved"
        title="Your saved properties"
        description="The homes you have marked to revisit. Saved on this device, ready when you are."
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-shell">
          {saved.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {saved.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          ) : (
            <Reveal className="rounded-2xl border border-dashed border-line bg-white px-6 py-20 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-mist text-navy/40">
                <Heart className="h-6 w-6" />
              </span>
              <h2 className="section-title mt-5 text-[1.5rem] text-navy">Nothing saved yet</h2>
              <p className="mx-auto mt-3 max-w-[42ch] text-sm leading-relaxed text-navy/55">
                Tap the heart on any property to keep it here. Your saved list stays on this device.
              </p>
              <Button to="/properties" className="mt-7">
                Browse Properties
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          )}

          {saved.length > 0 ? (
            <p className="mt-10 text-center text-sm text-navy/45">
              Looking for something else?{' '}
              <Link to="/properties" className="font-medium text-gold underline-offset-4 hover:underline">
                Browse the full collection
              </Link>
            </p>
          ) : null}
        </div>
      </section>
    </>
  )
}
