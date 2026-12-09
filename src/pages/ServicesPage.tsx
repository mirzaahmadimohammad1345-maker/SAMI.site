import { PageHero } from '../components/property/PageHero'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { ArrowUpRight, Check } from '../components/ui/Icons'
import { CtaBanner } from '../components/home/CtaBanner'
import { processSteps, services } from '../data/site'

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Advisory, from first viewing to final signature"
        description="Six disciplines, one advisor. We handle the full arc of a property decision — quietly, and on your side."
        image="photo-1600607687939-ce8a6c25118c"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">What We Do</p>
              <h2 className="section-title mt-4 max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.7rem)] text-navy">
                A complete practice
              </h2>
              <p className="prose-body mt-4 max-w-[36ch] text-[0.95rem]">
                Whether you are buying a first home or restructuring a portfolio, the same advisor
                stays with you from the first conversation to completion.
              </p>
              <div className="mt-7 overflow-hidden rounded-xl">
                <Photo
                  id="photo-1618221195710-dd6b41faaea6"
                  alt="Minimalist interior with natural light and warm oak finishes"
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <ul>
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 60}>
                  <li className="group border-t border-line py-7">
                    <div className="flex items-start gap-5 sm:gap-8">
                      <span className="mt-1 font-display text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                        {service.number}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-display text-[1.15rem] font-bold tracking-tight text-navy transition-colors group-hover:text-gold">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 max-w-[56ch] text-[0.9rem] font-medium text-navy/70">
                          {service.summary}
                        </p>
                        <p className="mt-2.5 max-w-[58ch] text-[0.8125rem] leading-relaxed text-navy/45">
                          {service.detail}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-navy/20 transition-colors group-hover:text-gold" />
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell">
          <Reveal>
            <p className="eyebrow">How It Works</p>
            <h2 className="section-title mt-4 max-w-[22ch] text-[clamp(2rem,3.6vw,2.9rem)] text-navy">
              Three conversations, one outcome
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80}>
                <div className="border-t border-gold/30 pt-6">
                  <p className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-display text-[1.15rem] font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-navy/55">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col gap-5 rounded-xl bg-mist px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-navy/15 bg-white/60 text-navy">
                <Check className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[1rem] font-bold text-navy">
                  Not sure which service you need?
                </p>
                <p className="mt-1 text-[0.85rem] text-navy/55">
                  Start with a conversation. We will point you in the right direction.
                </p>
              </div>
            </div>
            <Button to="/contact" className="shrink-0 self-start sm:self-auto">
              Get in Touch
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
