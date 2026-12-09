import { Link } from 'react-router-dom'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { ArrowRight } from '../ui/Icons'

export function AboutPreview() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-32">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">About Us</p>
          <h2 className="section-title mt-4 text-[clamp(2.25rem,4vw,3.25rem)] text-navy">
            Who We Are
          </h2>
          <p className="prose-body mt-6 max-w-[46ch]">
            At Horizon Properties, we connect people with extraordinary homes and smart investments.
            Integrity, transparency, and client satisfaction are at the heart of everything we do.
          </p>
          <Button to="/about" className="mt-9">
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </Reveal>

        <Reveal className="relative lg:col-span-7" delay={120}>
          <div className="grid grid-cols-[1.55fr_1fr] gap-3 sm:gap-4">
            <div className="group overflow-hidden rounded-xl">
              <Photo
                id="photo-1600585154340-be6161a56a0c"
                alt="Modern white villa with a pool terrace and palm planting"
                sizes="(min-width: 1024px) 480px, 62vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="group overflow-hidden rounded-xl">
              <Photo
                id="photo-1618221195710-dd6b41faaea6"
                alt="Quiet interior detail in pale oak and natural stone"
                sizes="(min-width: 1024px) 230px, 34vw"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>

          <Link
            to="/properties"
            aria-label="Explore our properties"
            className="absolute left-[59%] top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-navy shadow-[0_16px_30px_-18px_rgba(10,17,40,0.6)] transition-all duration-500 hover:bg-gold sm:h-14 sm:w-14"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
