import { MessageCircle } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { LiquidButton } from '../ui/LiquidButton'
import { openQuote } from '../../lib/ui'
import { PHONE, WHATSAPP_URL } from '../../data/site'

export function ClosingBand() {
  return (
    <section aria-label="Bulk quote" className="relative flex min-h-[280px] items-center overflow-hidden bg-brand text-white">
      {/* slow light sweep every 8s */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animation: 'sweep 8s var(--ease-in-out) infinite' }} />
      <div className="container-x relative z-10 flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center">
        <Reveal>
          <h2 className="max-w-[18ch] text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.15] !text-white">Need 10+ units? Get a bulk quote in 24 hours.</h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-4">
          <LiquidButton variant="white" onClick={() => openQuote()}>Request bulk quote</LiquidButton>
          <LiquidButton href={WHATSAPP_URL} target="_blank" rel="noreferrer" variant="ghost" dir="up-right" icon={<MessageCircle size={18} />}>
            WhatsApp {PHONE}
          </LiquidButton>
        </Reveal>
      </div>
    </section>
  )
}
