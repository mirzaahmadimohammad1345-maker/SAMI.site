import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { navLinks, site } from '../../data/site'
import { saveNewsletterSignup } from '../../lib/api'
import { Logo } from '../ui/Logo'
import { ArrowRight, Facebook, Instagram, LinkedIn, Mail, MapPin, Phone } from '../ui/Icons'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    saveNewsletterSignup(email.trim())
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-navy text-ivory">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-ivory/55">
            A private real estate practice representing exceptional homes and considered
            investments across the United States since 2004.
          </p>
          <div className="mt-7 flex items-center gap-2.5">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Horizon Properties on Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Horizon Properties on LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <LinkedIn className="h-4 w-4" />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Horizon Properties on Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav className="lg:col-span-2" aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-ivory/65 transition-colors hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/saved" className="text-sm text-ivory/65 transition-colors hover:text-ivory">
                Saved Properties
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow">Contact</p>
          <ul className="mt-5 space-y-4 text-sm text-ivory/60">
            <li>
              <a href={site.phoneHref} className="flex items-start gap-3 transition-colors hover:text-gold">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3 break-all transition-colors hover:text-gold"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow">Newsletter</p>
          <p className="mt-5 text-sm leading-relaxed text-ivory/55">
            New listings and market notes, sent once a month.
          </p>
          {subscribed ? (
            <p className="mt-5 text-sm font-medium text-gold">You&apos;re on the list — thank you.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center gap-2 border-b border-ivory/25 pb-2 focus-within:border-gold">
                <Mail className="h-4 w-4 shrink-0 text-ivory/35" />
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the newsletter"
                  className="text-gold transition-transform hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-[0.6875rem] tracking-[0.06em] text-ivory/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span aria-hidden="true">·</span>
            <span>Terms of Service</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
