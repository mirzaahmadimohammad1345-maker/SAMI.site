import { useMemo, useState } from 'react'
import { properties } from '../data/properties'
import { PageHero } from '../components/property/PageHero'
import { PropertyCard } from '../components/property/PropertyCard'
import { SelectField } from '../components/ui/SelectField'
import { Search } from '../components/ui/Icons'

const priceOptions = [
  { value: 'any', label: 'Any price' },
  { value: 'under-2', label: 'Under $2M' },
  { value: '2-4', label: '$2M – $4M' },
  { value: '4-6', label: '$4M – $6M' },
  { value: '6-plus', label: '$6M+' },
]

const sortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'size-desc', label: 'Largest first' },
]

export function PropertiesPage() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('all')
  const [type, setType] = useState('all')
  const [price, setPrice] = useState('any')
  const [beds, setBeds] = useState('any')
  const [baths, setBaths] = useState('any')
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [sort, setSort] = useState('featured')

  const locationOptions = useMemo(
    () => [
      { value: 'all', label: 'All locations' },
      ...Array.from(new Set(properties.map((property) => property.region))).map((region) => ({
        value: region,
        label: region,
      })),
    ],
    [],
  )

  const typeOptions = useMemo(
    () => [
      { value: 'all', label: 'All types' },
      ...Array.from(new Set(properties.map((property) => property.type))).map((propertyType) => ({
        value: propertyType,
        label: propertyType,
      })),
    ],
    [],
  )

  const bedOptions = [
    { value: 'any', label: 'Any' },
    { value: '3', label: '3+' },
    { value: '4', label: '4+' },
    { value: '5', label: '5+' },
    { value: '6', label: '6+' },
  ]

  const bathOptions = [
    { value: 'any', label: 'Any' },
    { value: '3', label: '3+' },
    { value: '4', label: '4+' },
    { value: '5', label: '5+' },
    { value: '6', label: '6+' },
  ]

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const list = properties.filter((property) => {
      const matchesQuery =
        !needle ||
        `${property.name} ${property.city} ${property.region} ${property.country}`
          .toLowerCase()
          .includes(needle)
      const matchesLocation = location === 'all' || property.region === location
      const matchesType = type === 'all' || property.type === type
      const matchesBeds = beds === 'any' || property.beds >= Number(beds)
      const matchesBaths = baths === 'any' || property.baths >= Number(baths)
      const matchesFeatured = !featuredOnly || property.featured
      const matchesPrice =
        price === 'any' ||
        (price === 'under-2' && property.price < 2_000_000) ||
        (price === '2-4' && property.price >= 2_000_000 && property.price < 4_000_000) ||
        (price === '4-6' && property.price >= 4_000_000 && property.price < 6_000_000) ||
        (price === '6-plus' && property.price >= 6_000_000)

      return (
        matchesQuery &&
        matchesLocation &&
        matchesType &&
        matchesBeds &&
        matchesBaths &&
        matchesPrice &&
        matchesFeatured
      )
    })

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'size-desc':
        return [...list].sort((a, b) => b.sqft - a.sqft)
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
    }
  }, [query, location, type, price, beds, baths, sort, featuredOnly])

  const hasFilters =
    query.trim() !== '' ||
    location !== 'all' ||
    type !== 'all' ||
    price !== 'any' ||
    beds !== 'any' ||
    baths !== 'any' ||
    featuredOnly

  const resetFilters = () => {
    setQuery('')
    setLocation('all')
    setType('all')
    setPrice('any')
    setBeds('any')
    setBaths('any')
    setFeaturedOnly(false)
    setSort('featured')
  }

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Properties"
        description="A curated collection of exceptional homes and considered investments across the United States."
        image="photo-1613490493576-7fde63acd811"
      />

      <section className="bg-ivory py-12 md:py-16">
        <div className="container-shell">
          <div
            className="rounded-xl border border-line bg-white p-4 shadow-[0_24px_50px_-45px_rgba(10,17,40,0.6)] sm:p-5"
            aria-label="Property filters"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              <div className="sm:col-span-2 lg:col-span-3 xl:col-span-2">
                <label htmlFor="property-search" className="block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                  Search
                </label>
                <div className="relative mt-1.5">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
                  <input
                    id="property-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Property name or city"
                    className="w-full rounded-lg border border-line bg-white py-2.5 pl-9 pr-3 text-[0.8125rem] font-medium text-navy placeholder:font-normal placeholder:text-navy/30 transition-colors focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <SelectField label="Location" value={location} onChange={setLocation} options={locationOptions} />
              <SelectField label="Type" value={type} onChange={setType} options={typeOptions} />
              <SelectField label="Price" value={price} onChange={setPrice} options={priceOptions} />
              <SelectField label="Bedrooms" value={beds} onChange={setBeds} options={bedOptions} />
              <SelectField label="Bathrooms" value={baths} onChange={setBaths} options={bathOptions} />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[0.8125rem] text-navy/55">
              <span className="font-semibold text-navy">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'property' : 'properties'}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setFeaturedOnly((value) => !value)}
                aria-pressed={featuredOnly}
                className={`rounded-full border px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  featuredOnly
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-navy/15 text-navy/45 hover:border-gold hover:text-gold'
                }`}
              >
                Featured only
              </button>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-navy/45 underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  Reset filters
                </button>
              ) : null}
              <SelectField
                label="Sort by"
                value={sort}
                onChange={setSort}
                options={sortOptions}
                className="w-[190px]"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-dashed border-line bg-white px-6 py-20 text-center">
              <h2 className="section-title text-[1.4rem] text-navy">No properties match your search</h2>
              <p className="mx-auto mt-3 max-w-[40ch] text-sm text-navy/55">
                Try a different location, type or price range — or reset the filters to see the full
                collection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
