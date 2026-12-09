import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { ArrowRight } from '../components/ui/Icons'

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-navy pb-28 pt-36 text-ivory">
      <div className="container-shell relative text-center">
        <p className="eyebrow">404</p>
        <h1 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)]">This address doesn&apos;t exist</h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ivory/60">
          The page you were looking for has moved or was never listed. Let us help you find the right
          property instead.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/properties">
            Browse Properties
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-ivory/25 px-6 text-[0.8125rem] font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  )
}
