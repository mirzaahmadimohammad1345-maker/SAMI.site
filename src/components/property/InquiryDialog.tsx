import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { saveInquiry } from '../../lib/api'
import { Button } from '../ui/Button'
import { Calendar, Check, Close, Mail, Phone } from '../ui/Icons'

export type InquiryMode = 'contact' | 'viewing'

const inputClass =
  'w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/30 transition-colors focus:border-gold focus:outline-none'

export function InquiryDialog({
  open,
  mode,
  onClose,
  propertyName,
  agentName,
}: {
  open: boolean
  mode: InquiryMode
  onClose: () => void
  propertyName?: string
  agentName?: string
}) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!open) return
    setSent(false)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !email.trim()) return
    saveInquiry({
      kind: mode,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      date: mode === 'viewing' ? date : undefined,
      property: propertyName,
    })
    setSent(true)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/70 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-ivory p-6 shadow-2xl sm:rounded-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow">{propertyName ? 'Horizon Properties' : 'Get in touch'}</p>
            <h2 id="inquiry-title" className="section-title mt-2 text-[1.6rem] text-navy">
              {mode === 'viewing' ? 'Schedule a Viewing' : 'Contact an Advisor'}
            </h2>
            {propertyName ? (
              <p className="mt-2 text-sm text-navy/55">
                {propertyName}
                {agentName ? ` · ${agentName}` : ''}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:border-gold hover:text-gold"
          >
            <Close className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-8 rounded-xl border border-gold/30 bg-white p-6 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-navy">Request received</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/60">
              Thank you, {name.split(' ')[0]}. An advisor will be in touch to confirm the details.
            </p>
            <Button onClick={onClose} className="mt-6">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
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

            <label className="block">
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

            {mode === 'viewing' ? (
              <label className="block">
                <span className="mb-1.5 flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                  <Calendar className="h-3.5 w-3.5 text-gold" /> Preferred date
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className={inputClass}
                />
              </label>
            ) : null}

            <label className="block">
              <span className="mb-1.5 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-navy/45">
                {mode === 'viewing' ? 'Anything we should know?' : 'Message'}
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={
                  mode === 'viewing'
                    ? 'Preferred time, questions about the property…'
                    : 'Tell us what you are looking for.'
                }
                className={`${inputClass} resize-none`}
              />
            </label>

            <Button type="submit" className="w-full">
              {mode === 'viewing' ? 'Request Viewing' : 'Send Message'}
            </Button>

            <p className="flex items-center justify-center gap-4 pt-1 text-[0.7rem] text-navy/40">
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gold" /> +1 (555) 246-7890
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-gold" /> hello@horizonproperties.com
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
