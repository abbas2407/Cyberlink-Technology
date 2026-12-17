import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Mail, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react'
import { useUi } from '../../lib/ui'
import { useOverlay } from '../../hooks/useOverlay'
import { Magnetic } from '../ui/Magnetic'
import { LiquidButton } from '../ui/LiquidButton'
import { CATEGORY_OPTIONS, CONDITIONS, CONTACT_METHODS } from '../../data/quote'
import { makeRef, mailtoUrl, submitQuote, whatsappUrl, type QuotePayload } from '../../lib/submitQuote'
import { EASE_OUT } from '../../lib/motion'
import { cn } from '../../lib/utils'

interface Item {
  id: number
  category: string
  product: string
  qty: number
  specs: string
}

const MAX_ITEMS = 10
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneDigits = (p: string) => p.replace(/\D/g, '')

const control =
  'mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 text-[16px] text-ink outline-none transition-shadow focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-tint)]'

type Status = 'idle' | 'sending' | 'success' | 'fallback'

function ChipGroup<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="text-[15px] font-semibold">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            onClick={() => onChange(o)}
            className={cn(
              'min-h-[44px] rounded-full border-2 px-5 text-[15px] font-bold transition-colors',
              value === o ? 'border-brand bg-brand text-white' : 'border-line text-ink2 hover:border-brand/50',
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? (
    <p id={id} role="alert" className="small mt-1.5 text-sale">
      {msg}
    </p>
  ) : null
}

export function QuoteModal() {
  const open = useUi((s) => s.quoteOpen)
  const nonce = useUi((s) => s.quoteNonce)
  const close = useUi((s) => s.closeQuote)
  const ref = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const idRef = useRef(1)
  const newItem = (over: Partial<Item> = {}): Item => ({ id: idRef.current++, category: '', product: '', qty: 1, specs: '', ...over })

  const [items, setItems] = useState<Item[]>(() => [newItem()])
  const [condition, setCondition] = useState<(typeof CONDITIONS)[number]>('Either')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [location, setLocation] = useState('')
  const [contactMethod, setContactMethod] = useState<(typeof CONTACT_METHODS)[number]>('WhatsApp')
  const [notes, setNotes] = useState('')
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [payload, setPayload] = useState<QuotePayload | null>(null)
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [attempted, setAttempted] = useState(false)
  const sending = useRef(false)

  useOverlay(ref, open, close)

  const resetAll = () => {
    setItems([newItem()])
    setCondition('Either')
    setName(''); setCompany(''); setPhone(''); setEmail(''); setLocation(''); setNotes(''); setTrap('')
    setContactMethod('WhatsApp')
    setStatus('idle'); setPayload(null); setTouched({}); setAttempted(false)
  }

  // On every open: start fresh after a finished request, then apply any pre-fill.
  useEffect(() => {
    if (!open) return
    const { prefill } = useUi.getState()
    let base = items
    if (status === 'success' || status === 'fallback') {
      resetAll()
      base = []
    }
    if (prefill && (prefill.category || prefill.productName || prefill.spec)) {
      const fill = { category: prefill.category ?? '', product: prefill.productName ?? '', specs: prefill.spec ?? '' }
      const pristine = base.length === 0 || (base.length === 1 && !base[0].product && !base[0].specs && !base[0].category)
      if (pristine) setItems([newItem(fill)])
      else if (base.length < MAX_ITEMS) setItems([...base, newItem(fill)])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonce, open])

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (name.trim().length < 2) e.name = 'Enter your full name.'
    const d = phoneDigits(phone)
    if (d.length < 10 || d.length > 15) e.phone = 'Enter a valid phone or WhatsApp number.'
    if (!EMAIL.test(email.trim())) e.email = 'Enter a valid email address.'
    items.forEach((i) => {
      if (!i.category) e[`c${i.id}`] = 'Choose a component type.'
      if (!i.product.trim() && !i.specs.trim()) e[`p${i.id}`] = 'Add a product name, part number or specification.'
    })
    return e
  }, [name, phone, email, items])

  const show = (k: string) => (attempted || touched[k] ? errors[k] : undefined)
  const blur = (k: string) => setTouched((t) => ({ ...t, [k]: true }))
  const patch = (id: number, p: Partial<Item>) => setItems((cur) => cur.map((i) => (i.id === id ? { ...i, ...p } : i)))

  const build = (): QuotePayload => ({
    ref: makeRef(),
    items: items.map(({ category, product, qty, specs }) => ({ category, product: product.trim(), qty, specs: specs.trim() })),
    condition,
    name: name.trim(),
    company: company.trim(),
    phone: phone.trim(),
    email: email.trim(),
    location: location.trim(),
    contactMethod,
    notes: notes.trim(),
  })

  const send = async (existing?: QuotePayload) => {
    if (sending.current) return
    const p = existing ?? build()
    sending.current = true
    setStatus('sending')
    setPayload(p)
    const ok = await submitQuote(p)
    sending.current = false
    setStatus(ok ? 'success' : 'fallback')
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setAttempted(true)
    if (trap) {
      // bots fill hidden fields. Pretend success, send nothing.
      setPayload(build())
      setStatus('success')
      return
    }
    if (Object.keys(errors).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    void send()
  }

  const done = () => {
    close()
    setTimeout(resetAll, 350)
  }

  const hasEndpoint = Boolean(import.meta.env.VITE_QUOTE_ENDPOINT)
  const border = (k: string) => (show(k) ? 'border-sale' : 'border-line')

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[400] bg-ink/50 backdrop-blur-sm md:grid md:place-items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            className="relative flex h-full w-full flex-col overflow-hidden bg-white md:h-auto md:max-h-[90vh] md:max-w-[680px] md:rounded-[24px] md:shadow-[0_40px_90px_-30px_rgba(10,15,28,0.5)]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            {status === 'success' && payload ? (
              <div className="flex-1 overflow-y-auto px-6 py-12 text-center md:px-10">
                <svg viewBox="0 0 80 80" className="mx-auto h-20 w-20" aria-hidden="true">
                  <motion.circle cx="40" cy="40" r="34" fill="none" stroke="var(--brand)" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE_OUT }} />
                  <motion.path d="M25 41 L36 52 L56 29" fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6, ease: EASE_OUT }} />
                </svg>
                <h2 id="quote-title" className="h3 mt-6" tabIndex={-1}>Request received.</h2>
                <p className="mx-auto mt-2 text-ink2">We'll reply within 24 hours.</p>
                <p className="mt-5 text-[15px] text-ink2">Reference <span className="mono font-bold text-ink">{payload.ref}</span></p>
                <ul className="mx-auto mt-6 max-w-[460px] divide-y divide-line rounded-2xl border border-line text-left">
                  {payload.items.map((i, n) => (
                    <li key={n} className="flex justify-between gap-4 px-4 py-3 text-[15px]">
                      <span className="min-w-0"><span className="block font-semibold">{i.product || i.category}</span><span className="small text-muted">{i.category}</span></span>
                      <span className="shrink-0 font-bold">× {i.qty}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <LiquidButton variant="primary" onClick={done}>Back to site</LiquidButton>
                  <LiquidButton href={whatsappUrl(payload)} target="_blank" rel="noreferrer" variant="outline" dir="up-right" icon={<MessageCircle size={18} />}>Chat on WhatsApp</LiquidButton>
                </div>
              </div>
            ) : status === 'fallback' && payload ? (
              <div className="flex-1 overflow-y-auto px-6 py-12 md:px-10">
                <h2 id="quote-title" className="h3" tabIndex={-1}>One more tap to send</h2>
                <p className="mt-3 text-ink2">We could not send this automatically. Your request is ready. Send it by WhatsApp or email and we will reply within 24 hours.</p>
                <p className="mt-4 text-[15px] text-ink2">Reference <span className="mono font-bold text-ink">{payload.ref}</span></p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <LiquidButton href={whatsappUrl(payload)} target="_blank" rel="noreferrer" variant="primary" dir="up-right" icon={<MessageCircle size={18} />}>Send via WhatsApp</LiquidButton>
                  <LiquidButton href={mailtoUrl(payload)} variant="outline" dir="up-right" icon={<Mail size={18} />}>Send via email</LiquidButton>
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {hasEndpoint && <button type="button" onClick={() => void send(payload)} className="link-draw min-h-[44px] text-brand">Try sending again</button>}
                  <button type="button" onClick={() => setStatus('idle')} className="link-draw min-h-[44px] text-ink2">Back to the form</button>
                </div>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
                <div className="px-5 pb-4 pt-6 pr-16 md:px-8 md:pt-8">
                  <h2 id="quote-title" className="h3">Request a Quote</h2>
                  <p className="mt-1 text-[16px] text-ink2">Tell us what you need. We reply within 24 hours.</p>
                </div>

                <div className="flex-1 space-y-8 overflow-y-auto border-t border-line px-5 py-6 md:px-8">
                  <fieldset>
                    <legend className="eyebrow mb-4">Your requirement</legend>
                    <ul className="space-y-4">
                      <AnimatePresence initial={false}>
                        {items.map((it, n) => (
                          <motion.li
                            key={it.id}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.3, ease: EASE_OUT }}
                            className="relative rounded-2xl border border-line bg-soft/60 p-4 md:p-5"
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-[14px] font-bold text-muted">Component {n + 1}</p>
                              {n > 0 && (
                                <button type="button" aria-label={`Remove component ${n + 1}`} onClick={() => setItems((cur) => cur.filter((x) => x.id !== it.id))} className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink2 hover:bg-white hover:text-sale">
                                  <Trash2 size={18} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                              <div>
                                <label htmlFor={`cat-${it.id}`} className="text-[15px] font-semibold">Component type</label>
                                <select
                                  id={`cat-${it.id}`}
                                  value={it.category}
                                  onChange={(e) => patch(it.id, { category: e.target.value })}
                                  onBlur={() => blur(`c${it.id}`)}
                                  aria-invalid={Boolean(show(`c${it.id}`))}
                                  aria-describedby={`cat-${it.id}-e`}
                                  className={cn(control, border(`c${it.id}`))}
                                >
                                  <option value="">Choose a type</option>
                                  {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <Err id={`cat-${it.id}-e`} msg={show(`c${it.id}`)} />
                              </div>
                              <div>
                                <label htmlFor={`qty-${it.id}`} className="text-[15px] font-semibold">Quantity</label>
                                <div className="mt-1.5 flex h-[48px] items-center rounded-xl border border-line bg-white">
                                  <button type="button" aria-label="Decrease quantity" onClick={() => patch(it.id, { qty: Math.max(1, it.qty - 1) })} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-surface"><Minus size={16} aria-hidden="true" /></button>
                                  <input
                                    id={`qty-${it.id}`}
                                    inputMode="numeric"
                                    value={it.qty}
                                    onChange={(e) => patch(it.id, { qty: Math.min(9999, Math.max(1, Number(e.target.value.replace(/\D/g, '')) || 1)) })}
                                    className="h-11 w-14 bg-transparent text-center text-[16px] font-bold outline-none"
                                  />
                                  <button type="button" aria-label="Increase quantity" onClick={() => patch(it.id, { qty: Math.min(9999, it.qty + 1) })} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-surface"><Plus size={16} aria-hidden="true" /></button>
                                </div>
                              </div>
                            </div>
                            <div className="mt-4">
                              <label htmlFor={`prod-${it.id}`} className="text-[15px] font-semibold">Product name or part number</label>
                              <input
                                id={`prod-${it.id}`}
                                value={it.product}
                                onChange={(e) => patch(it.id, { product: e.target.value })}
                                onBlur={() => blur(`p${it.id}`)}
                                placeholder="e.g. HPE 32GB DDR4-2933 ECC RDIMM"
                                aria-invalid={Boolean(show(`p${it.id}`))}
                                aria-describedby={`prod-${it.id}-e`}
                                className={cn(control, border(`p${it.id}`))}
                              />
                              <Err id={`prod-${it.id}-e`} msg={show(`p${it.id}`)} />
                            </div>
                            <div className="mt-4">
                              <label htmlFor={`spec-${it.id}`} className="text-[15px] font-semibold">Specifications <span className="font-normal text-muted">(optional)</span></label>
                              <textarea
                                id={`spec-${it.id}`}
                                rows={2}
                                value={it.specs}
                                onChange={(e) => patch(it.id, { specs: e.target.value })}
                                placeholder="Capacity, speed, compatible server model"
                                className={cn(control, 'border-line py-3')}
                              />
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                    {items.length < MAX_ITEMS && (
                      <button type="button" onClick={() => setItems((cur) => [...cur, newItem()])} className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-dashed border-brand/50 px-5 text-[15px] font-bold text-brand transition-colors hover:border-brand hover:bg-tint">
                        <Plus size={18} aria-hidden="true" /> Add another component
                      </button>
                    )}
                    <div className="mt-6"><ChipGroup label="Condition" options={CONDITIONS} value={condition} onChange={setCondition} /></div>
                  </fieldset>

                  <fieldset>
                    <legend className="eyebrow mb-4">Your details</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="q-name" className="text-[15px] font-semibold">Full name</label>
                        <input id="q-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => blur('name')} aria-invalid={Boolean(show('name'))} aria-describedby="q-name-e" className={cn(control, border('name'))} />
                        <Err id="q-name-e" msg={show('name')} />
                      </div>
                      <div>
                        <label htmlFor="q-company" className="text-[15px] font-semibold">Company <span className="font-normal text-muted">(optional)</span></label>
                        <input id="q-company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={cn(control, 'border-line')} />
                      </div>
                      <div>
                        <label htmlFor="q-phone" className="text-[15px] font-semibold">Phone or WhatsApp</label>
                        <input id="q-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => blur('phone')} aria-invalid={Boolean(show('phone'))} aria-describedby="q-phone-e" className={cn(control, border('phone'))} />
                        <Err id="q-phone-e" msg={show('phone')} />
                      </div>
                      <div>
                        <label htmlFor="q-email" className="text-[15px] font-semibold">Email</label>
                        <input id="q-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => blur('email')} aria-invalid={Boolean(show('email'))} aria-describedby="q-email-e" className={cn(control, border('email'))} />
                        <Err id="q-email-e" msg={show('email')} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="q-loc" className="text-[15px] font-semibold">City and country <span className="font-normal text-muted">(optional)</span></label>
                        <input id="q-loc" autoComplete="address-level2" value={location} onChange={(e) => setLocation(e.target.value)} className={cn(control, 'border-line')} />
                      </div>
                    </div>
                    <div className="mt-5"><ChipGroup label="Preferred contact method" options={CONTACT_METHODS} value={contactMethod} onChange={setContactMethod} /></div>
                    <div className="mt-5">
                      <label htmlFor="q-notes" className="text-[15px] font-semibold">Notes <span className="font-normal text-muted">(optional)</span></label>
                      <textarea id="q-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Delivery location, timeline, anything else" className={cn(control, 'border-line py-3')} />
                    </div>
                    {/* honeypot: hidden from people, visible to bots */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="q-website">Website</label>
                      <input id="q-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
                    </div>
                  </fieldset>
                </div>

                <div className="border-t border-line bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:px-8">
                  <Magnetic className="block w-full">
                    <LiquidButton type="submit" block variant="primary" disabled={status === 'sending'} aria-busy={status === 'sending'} icon={status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}>
                      {status === 'sending' ? 'Sending…' : 'Send quote request'}
                    </LiquidButton>
                  </Magnetic>
                  {attempted && Object.keys(errors).length > 0 && <p role="alert" className="small mt-2 text-center text-sale">Please fix the highlighted fields.</p>}
                </div>
              </form>
            )}

            <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 hover:bg-surface md:right-5 md:top-5">
              <X size={22} aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
