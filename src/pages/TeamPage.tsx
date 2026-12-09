import { PageHero } from '../components/property/PageHero'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { Mail, Phone } from '../components/ui/Icons'
import { CtaBanner } from '../components/home/CtaBanner'
import { agents } from '../data/site'

export function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="The people behind Horizon"
        description="Four advisors, one standard. Each client works directly with a principal — never a call centre."
        image="photo-1600607687644-c7171b42498f"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid gap-10 sm:grid-cols-2 lg:gap-14">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 80}>
              <article className="group grid gap-6 sm:grid-cols-[1fr_1.2fr] sm:items-start">
                <div className="overflow-hidden rounded-xl">
                  <Photo
                    id={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role} at Horizon Properties`}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 40vw, 90vw"
                    widths={[400, 640, 900]}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <h2 className="font-display text-[1.25rem] font-bold tracking-tight text-navy">
                    {agent.name}
                  </h2>
                  <p className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                    {agent.role}
                  </p>
                  <p className="mt-4 text-[0.85rem] leading-relaxed text-navy/55">{agent.bio}</p>
                  <div className="mt-5 flex flex-col gap-2 text-[0.78rem]">
                    <a
                      href={`tel:${agent.phone.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2.5 text-navy/60 transition-colors hover:text-gold"
                    >
                      <Phone className="h-4 w-4 text-gold" />
                      {agent.phone}
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-2.5 break-all text-navy/60 transition-colors hover:text-gold"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-gold" />
                      {agent.email}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
