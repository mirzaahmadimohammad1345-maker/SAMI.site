const BASE = 'https://images.unsplash.com/'

export function unsplash(id: string, width = 1400, quality = 80): string {
  return `${BASE}${id}?auto=format&fit=crop&w=${width}&q=${quality}`
}

export function unsplashSet(id: string, widths: number[] = [640, 960, 1400, 1920]): string {
  return widths.map((width) => `${unsplash(id, width)} ${width}w`).join(', ')
}

export type InquiryKind = 'contact' | 'viewing' | 'general'

export type Inquiry = {
  id: string
  kind: InquiryKind
  name: string
  email: string
  phone: string
  message: string
  date?: string
  property?: string
  createdAt: string
}

const INQUIRIES_KEY = 'horizon:inquiries'

export function saveInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt'>): void {
  try {
    const stored = window.localStorage.getItem(INQUIRIES_KEY)
    const existing: Inquiry[] = stored ? JSON.parse(stored) : []
    existing.push({
      ...inquiry,
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(Date.now()),
      createdAt: new Date().toISOString(),
    })
    window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(existing))
  } catch {
    // Storage can be unavailable in private browsing — the form still confirms.
  }
}

export function saveNewsletterSignup(email: string): void {
  try {
    const stored = window.localStorage.getItem('horizon:newsletter')
    const existing: string[] = stored ? JSON.parse(stored) : []
    if (!existing.includes(email)) existing.push(email)
    window.localStorage.setItem('horizon:newsletter', JSON.stringify(existing))
  } catch {
    // Ignore unavailable storage.
  }
}
