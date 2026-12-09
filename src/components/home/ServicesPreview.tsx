import { Link } from 'react-router-dom'
import { services } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { ArrowUpRight } from '../ui/Icons'

export function ServicesPreview() {
  return (
    <section id="services" className="bg-ivory py-24 md:py-32">
      <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">What We Do</p>
          <h2 className="section-title mt-4 max-w-[16ch] text-[clamp(2rem,3.6vw,2.9rem)] text-navy">
            Advisory, from first viewing to final signature
          </h2>
          <p className="prose-body mt-5 max-w-[38ch] text-[0.9875rem]">
            A small team with a single standard — considered advice, discreet handling and a
            portfolio we stand behind.
          </p>
          <Link
            to="/services"
            className="mt-7 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-navy transition-colors hover:text-gold"
          >
            Explore Services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 60}>
                <Link
                  to="/services"
                  className="group flex items-start gap-5 py-6 transition-colors sm:gap-8"
                >
                  <span className="mt-1 font-display text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                    {service.number}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-[1.0625rem] font-bold tracking-tight text-navy transition-colors group-hover:text-gold sm:text-[1.15rem]">
                      {service.title}
                    </span>
                    <span className="mt-1.5 block max-w-[52ch] text-[0.875rem] leading-relaxed text-navy/50">
                      {service.summary}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
