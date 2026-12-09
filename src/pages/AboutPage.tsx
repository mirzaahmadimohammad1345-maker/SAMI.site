import { PageHero } from '../components/property/PageHero'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { ArrowRight, Check } from '../components/ui/Icons'
import { TeamPreview } from '../components/home/TeamPreview'
import { CtaBanner } from '../components/home/CtaBanner'
import { stats, values } from '../data/site'

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A practice built around architecture and trust"
        description="Horizon Properties was founded in 2004 on a simple belief: exceptional architecture deserves equally considered representation."
        image="photo-1600585154340-be6161a56a0c"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Our Story</p>
            <h2 className="section-title mt-4 max-w-[20ch] text-[clamp(2rem,3.6vw,2.9rem)] text-navy">
              Founded on a simple idea
            </h2>
            <p className="prose-body mt-6">
              We began with a small office in Austin and a conviction that the best real estate
              advice is quiet, specific and independent. Two decades later that has not changed.
            </p>
            <p className="prose-body mt-4">
              Today we represent homes and investments across the country, working with a small number
              of clients at a time. Every property is visited, every number checked, and every
              recommendation made as if the decision were our own.
            </p>
            <ul className="mt-7 space-y-3">
              {['Independent, fee-transparent advice', 'A deliberately small portfolio', 'One advisor from first call to completion'].map(
                (point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-navy/65">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {point}
                  </li>
                ),
              )}
            </ul>
            <Button to="/contact" className="mt-9">
              Speak with an advisor
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </Reveal>

          <Reveal className="relative lg:col-span-6" delay={120}>
            <div className="overflow-hidden rounded-xl">
              <Photo
                id="photo-1613490493576-7fde63acd811"
                alt="Modern villa with an infinity pool and glass facade at golden hour"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-xl bg-navy px-6 py-5 text-ivory shadow-xl sm:left-8">
              <p className="font-display text-[1.7rem] font-bold text-gold">2004</p>
              <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                Established in Austin
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell">
          <Reveal>
            <p className="eyebrow">Our Values</p>
            <h2 className="section-title mt-4 max-w-[24ch] text-[clamp(2rem,3.6vw,2.9rem)] text-navy">
              What we hold ourselves to
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="border-t border-gold/30 pt-6">
                  <p className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-[1.15rem] font-bold text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-navy/55">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-ivory md:py-20">
        <div className="container-shell grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ivory/10 bg-ivory/10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-navy p-7 sm:p-9">
              <p className="font-display text-[clamp(2rem,4vw,2.9rem)] font-bold tracking-tight text-gold">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <TeamPreview />
      <CtaBanner />
    </>
  )
}
