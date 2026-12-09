import { Photo } from '../ui/Photo'

const HERO_IMAGE = 'photo-1613977257363-707ba9348227'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <Photo
          id={HERO_IMAGE}
          alt="Modern luxury villa with an infinity pool and glass walls at dusk"
          priority
          sizes="100vw"
          widths={[768, 1280, 1920, 2400]}
          className="hero-media h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,40,0.86)_0%,rgba(10,17,40,0.5)_34%,rgba(10,17,40,0.16)_58%,rgba(10,17,40,0.62)_100%)]" />
      </div>

      <div className="container-shell relative flex min-h-[92svh] flex-col items-center justify-start pb-24 pt-32 text-center text-ivory sm:pt-[19vh]">
        <h1 className="display fade-up max-w-[18ch] text-[clamp(2.7rem,6.2vw,5.2rem)]">
          Discover Exceptional
          <br className="hidden sm:block" /> Homes &amp; Investments
        </h1>
        <p
          className="fade-up mt-6 max-w-[46ch] text-[1.02rem] leading-relaxed text-ivory/80"
          style={{ animationDelay: '0.18s' }}
        >
          Premium properties in prime locations. Find your dream home or the perfect investment
          with confidence.
        </p>
      </div>

      <a
        href="#about"
        className="absolute inset-x-0 bottom-7 mx-auto flex w-fit flex-col items-center gap-2.5 text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-ivory/45 transition-colors hover:text-gold"
      >
        Scroll
        <span className="h-9 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </a>
    </section>
  )
}
