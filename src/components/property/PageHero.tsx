import type { ReactNode } from 'react'
import { Photo } from '../ui/Photo'
import { Eyebrow } from '../ui/SectionHeading'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  image?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-ivory">
      {image ? (
        <Photo
          id={image}
          alt=""
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,40,0.86)_0%,rgba(10,17,40,0.72)_60%,rgba(10,17,40,0.9)_100%)]" />
      <div className="container-shell relative pb-12 pt-32 sm:pb-14 sm:pt-36">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="display mt-4 max-w-[24ch] text-[clamp(2.4rem,5vw,4rem)]">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-relaxed text-ivory/65">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  )
}
