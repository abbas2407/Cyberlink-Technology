import { Home, Layers, MessageCircle, FileText } from 'lucide-react'
import { WHATSAPP_URL } from '../../data/site'
import { openQuote } from '../../lib/ui'
import { scrollToId } from '../../lib/scroll'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/utils'

const base = 'relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-[14px] font-semibold text-ink2 active:bg-surface'

/** Sticky bottom bar on mobile. 44px+ targets. */
export function MobileBar() {
  const active = useActiveSection()
  return (
    <nav aria-label="Quick actions" className="push-fixed fixed inset-x-0 bottom-0 z-[70] flex border-t border-line bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <button type="button" onClick={() => scrollToId('hero')} className={cn(base, active === 'hero' && 'text-brand')}>
        <Home size={22} aria-hidden="true" />
        Home
      </button>
      <button type="button" onClick={() => scrollToId('components')} className={cn(base, active === 'components' && 'text-brand')}>
        <Layers size={22} aria-hidden="true" />
        Components
      </button>
      <button type="button" onClick={() => openQuote()} className={cn(base, 'text-brand')}>
        <FileText size={22} aria-hidden="true" />
        Quote
      </button>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={base}>
        <MessageCircle size={22} aria-hidden="true" />
        WhatsApp
      </a>
    </nav>
  )
}
