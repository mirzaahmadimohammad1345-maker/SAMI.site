import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageHero } from '../components/property/PageHero'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { SelectField } from '../components/ui/SelectField'
import { Check, Facebook, Instagram, LinkedIn, Mail, MapPin, Phone } from '../components/ui/Icons'
import { saveInquiry } from '../lib/api'
import { site } from '../data/site'

const inputClass =
  'w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/30 transition-colors focus:border-gold focus:outline-none'

const interestOptions = [
  { value: 'Buying a home', label: 'Buying a home' },
  { value: 'Selling a property', label: 'Selling a property' },
  { value: 'Investment advice', label: 'Investment advice' },
  { value: 'Relocation', label: 'Relocation' },
  { value: 'General enquiry', label: 'General enquiry' },
]

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState('Buying a home')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !email.trim()) return
    saveInquiry({
      kind: 'general',
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: `${interest} — ${message.trim()}`,
    })
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your next address"
        description="Tell us what you are looking for — or what you are thinking of selling. An advisor will reply within one business day."
        image="photo-1564013799919-ab600027ffc6"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Get in touch</p>
            <h2 className="section-title mt-4 max-w-[18ch] text-[clamp(1.9rem,3.4vw,2.7rem)] text-navy">
              A conversation, not a sales call
            </h2>
            <p className="prose-body mt-4 max-w-[40ch] text-[0.95rem]">
              We keep our client list small on purpose. Expect a considered reply from the advisor
              who will actually handle your enquiry.
            </p>

            <ul className="mt-9 space-y-5">
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-white text-gold">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                    Telephone
                  </p>
                  <a href={site.phoneHref} className="mt-1 block text-sm text-navy/70 transition-colors hover:text-gold">
                    {site.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-white text-gold">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block break-all text-sm text-navy/65 transition-colors hover:text-gold"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-white text-gold">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                    Office
                  </p>
                  <p className="mt-1 text-sm text-navy/65">{site.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-white text-gold">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                    Office hours
                  </p>
                  <p className="mt-1 text-sm text-navy/65">{site.hours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-9 flex items-center gap-2.5">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Horizon Properties on Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy/60 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Horizon Properties on LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy/60 transition-colors hover:border-gold hover:text-gold"
              >
                <LinkedIn className="h-4 w-4" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Horizon Properties on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy/60 transition-colors hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
              {sent ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 font-display text-[1.4rem] font-bold text-navy">
                    Message received
                  </h2>
                  <p className="mx-auto mt-3 max-w-[38ch] text-sm leading-relaxed text-navy/55">
                    Thank you, {name.split(' ')[0]}. An advisor will reply within one business day.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false)
                      setName('')
                      setEmail('')
                      setPhone('')
                      setMessage('')
                    }}
                    className="mt-6"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <p className="eyebrow">Send a message</p>
                  <h2 className="section-title text-[1.5rem] text-navy">
                    Tell us what you have in mind
                  </h2>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                        Full name
                      </span>
                      <input
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Jane Whitfield"
                        className={inputClass}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                        Phone
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="(555) 000-0000"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </label>

                  <SelectField
                    label="I'm interested in"
                    value={interest}
                    onChange={setInterest}
                    options={interestOptions}
                    className="mt-4 block"
                  />

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                      Message
                    </span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="A little about what you have in mind…"
                      className={`${inputClass} resize-none`}
                    />
                  </label>

                  <Button type="submit" className="mt-6 w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-20 md:pb-28">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-2xl bg-navy">
            <Photo
              id="photo-1600585152220-90363fe7e115"
              alt="Horizon Properties office exterior in Austin"
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-[300px] w-full object-cover opacity-45 sm:h-[360px]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,17,40,0.92)_0%,rgba(10,17,40,0.55)_60%,rgba(10,17,40,0.2)_100%)]" />
            <div className="absolute inset-0 flex items-center">
              <div className="px-7 sm:px-12">
                <p className="eyebrow">Our Office</p>
                <p className="mt-3 font-display text-[clamp(1.3rem,2.6vw,1.9rem)] font-bold text-ivory">
                  {site.address}
                </p>
                <p className="mt-2 text-sm text-ivory/60">{site.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
