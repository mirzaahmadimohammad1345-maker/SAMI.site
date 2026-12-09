import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navLinks, site } from '../../data/site'
import { cn } from '../../lib/cn'
import { Logo } from '../ui/Logo'
import { ArrowRight, Close, Heart, Mail, Menu, Phone } from '../ui/Icons'

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const solid = scrolled && !open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid && 'border-b border-navy/10 bg-ivory/95 shadow-[0_12px_34px_-28px_rgba(5,7,10,0.5)] backdrop-blur-md',
        open && 'bg-navy',
        !solid && !open && 'bg-transparent',
      )}
    >
      <div className="container-shell flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Horizon Properties — home" className="shrink-0">
          <Logo tone={solid ? 'dark' : 'light'} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-2 text-[0.8125rem] font-medium tracking-[0.02em] transition-colors duration-300',
                  'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100',
                  solid ? 'text-navy/65 hover:text-navy' : 'text-ivory/75 hover:text-ivory',
                  isActive && 'text-gold after:scale-x-100 hover:text-gold',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className={cn(
              'hidden items-center gap-2 rounded-full border px-4 py-2 text-[0.75rem] font-medium tracking-[0.04em] transition-colors duration-300 sm:inline-flex',
              solid
                ? 'border-navy/20 text-navy hover:border-gold hover:text-gold'
                : 'border-ivory/35 text-ivory hover:border-gold hover:text-gold',
            )}
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phone}
          </a>

          <Link
            to="/saved"
            aria-label="Saved properties"
            className={cn(
              'grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300',
              solid
                ? 'border-navy/15 text-navy hover:border-gold hover:text-gold'
                : 'border-ivory/25 text-ivory hover:border-gold hover:text-gold',
            )}
          >
            <Heart className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cn(
              'grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 lg:hidden',
              open
                ? 'border-ivory/30 text-ivory'
                : solid
                  ? 'border-navy/15 text-navy'
                  : 'border-ivory/25 text-ivory',
            )}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="menu-enter fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-navy px-6 pb-10 pt-6 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between border-b border-ivory/10 py-4 font-display text-[1.35rem] font-semibold tracking-tight transition-colors',
                    isActive ? 'text-gold' : 'text-ivory',
                  )
                }
              >
                {link.label}
                <span className="text-[0.625rem] font-sans font-medium tracking-[0.2em] text-ivory/35">
                  0{index + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a href={site.phoneHref} className="flex items-center gap-3 text-sm text-ivory/75">
              <Phone className="h-4 w-4 text-gold" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm text-ivory/75">
              <Mail className="h-4 w-4 text-gold" />
              {site.email}
            </a>
          </div>

          <Link
            to="/contact"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-ivory px-6 text-[0.8125rem] font-semibold text-navy"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </header>
  )
}
