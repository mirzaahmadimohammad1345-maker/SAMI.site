import { pillars, stats } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { ArrowUpRight } from '../ui/Icons'

export function WhyPreview() {
  return (
    <section id="why" className="bg-navy py-24 text-ivory md:py-32">
      <div className="container-shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Why Horizon</p>
          <h2 className="section-title mt-4 max-w-[18ch] text-[clamp(2rem,3.6vw,2.9rem)]">
            A considered approach to every address
          </h2>
          <p className="mt-5 max-w-[44ch] text-[0.9875rem] leading-relaxed text-ivory/55">
            Eighteen years of representing exceptional property has taught us that the best outcomes
            come from patience, preparation and an honest conversation.
          </p>

          <ul className="mt-9 space-y-6">
            {pillars.map((pillar, index) => (
              <li key={pillar.title} className="flex gap-5 border-t border-ivory/10 pt-5">
                <span className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-gold">
                  0{index + 1}
                </span>
                <div>
                  <p className="font-display text-[0.9875rem] font-semibold text-ivory">
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 max-w-[44ch] text-[0.8125rem] leading-relaxed text-ivory/45">
                    {pillar.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ivory/10 bg-ivory/10">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-navy p-7 sm:p-10">
                <p className="font-display text-[clamp(2.1rem,4.4vw,3.1rem)] font-bold tracking-tight text-gold">
                  {stat.value}
                </p>
                <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-gold/20 bg-navy-800 p-7 sm:p-9">
            <div className="flex items-start gap-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[0.9375rem] font-semibold text-ivory">
                  Private client previews, by introduction
                </p>
                <p className="mt-2 max-w-[46ch] text-[0.8125rem] leading-relaxed text-ivory/45">
                  Selected homes are shown privately before they are published. Speak with an advisor
                  to join the list.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
