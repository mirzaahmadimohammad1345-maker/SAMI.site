import { useEffect, useState } from 'react'
import { unsplash } from '../../lib/api'
import type { Property } from '../../data/properties'
import { Photo } from '../ui/Photo'
import { ChevronLeft, ChevronRight, Close } from '../ui/Icons'

function altFor(property: Property, index: number): string {
  const highlight = property.highlights[index % property.highlights.length].toLowerCase()
  return index === 0
    ? `Exterior view of ${property.name} featuring ${highlight}`
    : `Interior view of ${property.name} featuring ${highlight}`
}

export function PropertyGallery({ property }: { property: Property }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const images = property.images

  return (
    <div className="relative">
      <div className="grid gap-3 sm:grid-cols-[1.8fr_1fr] sm:grid-rows-2">
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          aria-label={`Open photo 1 of ${images.length}: ${altFor(property, 0)}`}
          className="group relative overflow-hidden rounded-xl sm:row-span-2"
        >
          <Photo
            id={images[0]}
            alt={altFor(property, 0)}
            priority
            sizes="(min-width: 1024px) 760px, 100vw"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:aspect-auto sm:h-full"
          />
        </button>

        {images.slice(1, 3).map((id, index) => (
          <button
            key={id}
            type="button"
            onClick={() => setOpenIndex(index + 1)}
            aria-label={`Open photo ${index + 2} of ${images.length}: ${altFor(property, index + 1)}`}
            className="group relative hidden overflow-hidden rounded-xl sm:block"
          >
            <Photo
              id={id}
              alt={altFor(property, index + 1)}
              sizes="(min-width: 1024px) 420px, 40vw"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpenIndex(0)}
        className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-ivory/95 px-4 py-2 text-[0.75rem] font-semibold text-navy shadow-sm transition-colors hover:bg-white"
      >
        View all {images.length} photos
      </button>

      {openIndex !== null ? (
        <Lightbox
          images={images}
          name={property.name}
          alts={images.map((_, index) => altFor(property, index))}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </div>
  )
}

function Lightbox({
  images,
  name,
  alts,
  initialIndex,
  onClose,
}: {
  images: string[]
  name: string
  alts: string[]
  initialIndex: number
  onClose: () => void
}) {
  const [index, setIndex] = useState(initialIndex)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % images.length)
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [images.length, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${name} photo gallery`}
      className="fixed inset-0 z-[60] flex flex-col bg-navy/97 p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4 text-ivory">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ivory/50">
          {index + 1} / {images.length} · {name}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          <Close className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
        <button
          type="button"
          onClick={() => setIndex((current) => (current - 1 + images.length) % images.length)}
          aria-label="Previous photo"
          className="absolute left-0 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/20 bg-navy/40 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <img
          src={unsplash(images[index], 1800, 85)}
          alt={alts[index]}
          className="max-h-full max-w-full rounded-lg object-contain"
        />
        <button
          type="button"
          onClick={() => setIndex((current) => (current + 1) % images.length)}
          aria-label="Next photo"
          className="absolute right-0 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/20 bg-navy/40 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto pb-1">
        {images.map((id, imageIndex) => (
          <button
            key={id}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-label={`Show photo ${imageIndex + 1}`}
            aria-current={imageIndex === index}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
              imageIndex === index ? 'border-gold opacity-100' : 'border-transparent opacity-45 hover:opacity-80'
            }`}
          >
            <img
              src={unsplash(id, 320, 60)}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
