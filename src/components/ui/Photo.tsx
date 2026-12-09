import { unsplash, unsplashSet } from '../../lib/api'
import { cn } from '../../lib/cn'

type PhotoProps = {
  id: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  widths?: number[]
}

export function Photo({ id, alt, className, sizes = '100vw', priority = false, widths }: PhotoProps) {
  return (
    <img
      src={unsplash(id, 1400)}
      srcSet={unsplashSet(id, widths)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={cn(className)}
    />
  )
}
