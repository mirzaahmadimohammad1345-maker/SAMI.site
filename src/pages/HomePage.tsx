import { Hero } from '../components/home/Hero'
import { AboutPreview } from '../components/home/AboutPreview'
import { FeaturedProperties } from '../components/home/FeaturedProperties'
import { ServicesPreview } from '../components/home/ServicesPreview'
import { WhyPreview } from '../components/home/WhyPreview'
import { TeamPreview } from '../components/home/TeamPreview'
import { CtaBanner } from '../components/home/CtaBanner'

export function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProperties />
      <ServicesPreview />
      <WhyPreview />
      <TeamPreview />
      <CtaBanner />
    </>
  )
}
