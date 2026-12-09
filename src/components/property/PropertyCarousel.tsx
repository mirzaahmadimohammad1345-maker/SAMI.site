import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice, locationLabel, type Property } from '../../data/properties'
import { cn } from '../../lib/cn'
import { Photo } from '../ui/Photo'
import { ChevronLeft, ChevronRight, MapPin } from '../ui/Icons'
import { FavoriteButton } from './FavoriteButton'

export function PropertyCarousel({ items }: { items: Property[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0 })
  const dragged = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateScrollState = () => {
    const element = scroller.current
    if (!element) return
    const card = element.querySelector<HTMLElement>('[data-card]')
    const gap = parseFloat(getComputedStyle(element).columnGap || '0')
    if (card) {
      setActiveIndex(Math.round(element.scrollLeft / (card.offsetWidth + gap)))
    }
    setAtStart(element.scrollLeft < 8)
    setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 8)
  }

  useEffect(() => {
    updateScrollState()
  }, [items.length])

  const step = (direction: number) => {
    const element = scroller.current
    if (!element) return
    const card = element.querySelector<HTMLElement>('[data-card]')
    const gap = parseFloat(getComputedStyle(element).columnGap || '0')
    const distance = card ? card.offsetWidth + gap : 300
    element.scrollBy({ left: distance * direction, behavior: 'smooth' })
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const element = scroller.current
    if (!element) return
    drag.current = { active: true, startX: event.clientX, startLeft: element.scrollLeft }
    dragged.current = false
    element.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = scroller.current
    if (!element || !drag.current.active) return
    const delta = event.clientX - drag.current.startX
    if (Math.abs(delta) > 5) dragged.current = true
    element.scrollLeft = drag.current.startLeft - delta
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    drag.current.active = false
    try {
      scroller.current?.releasePointerCapture(event.pointerId)
    } catch {
      // Pointer capture may already be released.
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    }
    if (event.key === 'Home') {
      event.preventDefault()
      scroller.current?.scrollTo({ left: 0, behavior: 'smooth' })
    }
    if (event.key === 'End') {
      event.preventDefault()
      scroller.current?.scrollTo({ left: scroller.current.scrollWidth, behavior: 'smooth' })
    }
  }

  return (
    <div className="container-shell relative">
      <div className="relative">
        <div
          ref={scroller}
          role="region"
        aria-roledescription="carousel"
        aria-label="Featured properties"
        tabIndex={0}
        onScroll={updateScrollState}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (dragged.current) {
            event.preventDefault()
            event.stopPropagation()
            dragged.current = false
          }
        }}
        className="no-scrollbar -mx-5 flex cursor-grab snap-x snap-proximity gap-4 overflow-x-auto px-5 pb-2 active:cursor-grabbing sm:mx-0 sm:gap-5 sm:px-0"
      >
        {items.map((property, index) => {
          const showInfo = index === activeIndex
          return (
            <article
              key={property.slug}
              data-card
              className={cn(
                'group relative h-[330px] shrink-0 snap-start overflow-hidden rounded-xl bg-navy shadow-[0_24px_50px_-40px_rgba(10,17,40,0.7)] sm:h-[430px]',
                index === 0 ? 'w-[82vw] max-w-[420px] sm:w-[400px]' : 'w-[58vw] max-w-[236px] sm:w-[242px]',
              )}
            >
              <Link to={`/properties/${property.slug}`} className="block h-full">
                <Photo
                  id={property.images[0]}
                  alt={`Exterior view of ${property.name} featuring ${property.highlights[0].toLowerCase()}`}
                  sizes={index === 0 ? '(min-width: 640px) 400px, 82vw' : '(min-width: 640px) 242px, 58vw'}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
                <div
                  className={cn(
                    'absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,40,0)_40%,rgba(10,17,40,0.88)_100%)] transition-opacity duration-500',
                    showInfo ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                  )}
                />
                <div
                  className={cn(
                    'absolute inset-x-0 bottom-0 p-5 text-ivory transition-all duration-500',
                    showInfo ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100',
                  )}
                >
                  <h3 className="font-display text-[1.05rem] font-bold tracking-tight">{property.name}</h3>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <p className="flex items-center gap-1.5 text-[0.72rem] text-ivory/70">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span className="truncate">{locationLabel(property)}</span>
                    </p>
                    <p className="shrink-0 font-display text-[0.8125rem] font-semibold text-gold">
                      {formatPrice(property.price)}
                    </p>
                  </div>
                </div>
              </Link>

              <FavoriteButton
                slug={property.slug}
                name={property.name}
                className="absolute right-4 top-4"
              />
            </article>
          )
        })}
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          disabled={atStart}
          aria-label="Previous properties"
          className="absolute -left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition-colors hover:border-gold hover:text-gold disabled:opacity-35 sm:grid"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={atEnd}
          aria-label="Next properties"
          className="absolute -right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition-colors hover:border-gold hover:text-gold disabled:opacity-35 sm:grid"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-navy/35">
          Drag or swipe to explore
        </p>
        <div className="flex gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous properties"
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:text-gold disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next properties"
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-gold hover:text-gold disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
