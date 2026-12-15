import { QUOTE_EMAIL, WHATSAPP_NUMBER } from '../data/site'

export interface QuoteItem {
  category: string
  product: string
  qty: number
  specs: string
}

export interface QuotePayload {
  ref: string
  items: QuoteItem[]
  condition: string
  name: string
  company: string
  phone: string
  email: string
  location: string
  contactMethod: string
  notes: string
}

export const makeRef = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return `CL-Q-${s}`
}

/** Plain-text version used by WhatsApp, email and the endpoint message. */
export function formatQuote(p: QuotePayload) {
  const lines = [
    `Quote request ${p.ref}`,
    '',
    'Requirement',
    ...p.items.map((i, n) => `${n + 1}. ${i.category}: ${i.product || '(not specified)'} x ${i.qty}${i.specs ? ` (${i.specs})` : ''}`),
    `Condition: ${p.condition}`,
    '',
    'Contact',
    `Name: ${p.name}`,
  ]
  if (p.company) lines.push(`Company: ${p.company}`)
  lines.push(`Phone: ${p.phone}`, `Email: ${p.email}`)
  if (p.location) lines.push(`Location: ${p.location}`)
  lines.push(`Preferred contact: ${p.contactMethod}`)
  if (p.notes) lines.push(`Notes: ${p.notes}`)
  return lines.join('\n')
}

export const whatsappUrl = (p: QuotePayload) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatQuote(p))}`

export const mailtoUrl = (p: QuotePayload) =>
  `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(`Quote request ${p.ref}`)}&body=${encodeURIComponent(formatQuote(p))}`

/**
 * POSTs to VITE_QUOTE_ENDPOINT when set (Web3Forms, Formspree, any API).
 * Resolves true on success. Resolves false when there is no endpoint or the request fails,
 * so the caller can show the WhatsApp and email fallback.
 */
export async function submitQuote(p: QuotePayload): Promise<boolean> {
  const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT as string | undefined
  if (!endpoint) return false
  const accessKey = import.meta.env.VITE_QUOTE_ACCESS_KEY as string | undefined
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...(accessKey ? { access_key: accessKey } : {}),
        to: QUOTE_EMAIL,
        subject: `Quote request ${p.ref} from ${p.name}`,
        from_name: p.name,
        email: p.email,
        message: formatQuote(p),
        payload: p,
      }),
    })
    if (!res.ok) return false
    // Web3Forms returns { success: boolean }. Other services just return 2xx.
    const data = (await res.json().catch(() => null)) as { success?: boolean } | null
    return data?.success === false ? false : true
  } catch {
    return false
  }
}
