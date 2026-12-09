import { Link } from 'react-router-dom'
import { agents } from '../../data/site'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'
import { ArrowUpRight, Mail, Phone } from '../ui/Icons'

export function TeamPreview() {
  return (
    <section id="team" className="bg-white py-24 md:py-32">
      <div className="container-shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Our Team</p>
            <h2 className="section-title mt-3 text-[clamp(1.9rem,3.6vw,3rem)] text-navy">
              The people behind Horizon
            </h2>
          </div>
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold"
          >
            Meet the full team
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 80}>
              <article className="group">
                <div className="relative overflow-hidden rounded-xl bg-navy/5">
                  <Photo
                    id={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role} at Horizon Properties`}
                    sizes="(min-width: 1024px) 300px, 45vw"
                    widths={[400, 640, 900]}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-3 justify-center gap-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <a
                      href={`mailto:${agent.email}`}
                      aria-label={`Email ${agent.name}`}
                      className="grid h-9 w-9 place-items-center rounded-full bg-ivory/95 text-navy transition-colors hover:bg-gold"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${agent.phone.replace(/[^+\d]/g, '')}`}
                      aria-label={`Call ${agent.name}`}
                      className="grid h-9 w-9 place-items-center rounded-full bg-ivory/95 text-navy transition-colors hover:bg-gold"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-5 font-display text-[1.0625rem] font-bold tracking-tight text-navy">
                  {agent.name}
                </h3>
                <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  {agent.role}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
