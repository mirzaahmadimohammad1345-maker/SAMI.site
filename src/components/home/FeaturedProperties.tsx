import { properties } from '../../data/properties'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { PropertyCarousel } from '../property/PropertyCarousel'

export function FeaturedProperties() {
  const featured = properties.filter((property) => property.featured)

  return (
    <section id="featured" className="bg-white py-24 md:py-32">
      <Reveal>
        <SectionHeading eyebrow="Featured" title="Featured Properties" />
      </Reveal>
      <Reveal className="mt-12" delay={100}>
        <PropertyCarousel items={featured} />
      </Reveal>
    </section>
  )
}
