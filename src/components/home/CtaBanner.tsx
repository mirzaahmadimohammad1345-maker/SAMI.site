import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { ArrowRight, Key } from '../ui/Icons'

export function CtaBanner() {
  return (
    <section className="bg-ivory pb-24 pt-4 md:pb-32">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-8 rounded-2xl bg-mist px-6 py-9 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-navy text-gold">
                <Key className="h-7 w-7" />
              </span>
              <div>
                <h2 className="section-title text-[clamp(1.4rem,2.6vw,1.9rem)] text-navy">
                  Ready to Find Your Perfect Property?
                </h2>
                <p className="mt-2 text-[0.9rem] text-navy/55">
                  Let our experts guide you to the right home or investment.
                </p>
              </div>
            </div>
            <Button to="/contact" className="shrink-0 self-start lg:self-auto">
              Get in Touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
