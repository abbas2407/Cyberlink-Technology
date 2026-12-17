import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { components, componentById } from '../../data/components'
import { useUi, openQuote } from '../../lib/ui'
import { useOverlay } from '../../hooks/useOverlay'
import { useMd } from '../../hooks/useEnv'
import { Img } from '../ui/Img'
import { LiquidButton } from '../ui/LiquidButton'
import { EASE_OUT } from '../../lib/motion'
import { cn } from '../../lib/utils'

const quote = (p: Parameters<typeof openQuote>[0]) => {
  useUi.getState().closeDrawer()
  setTimeout(() => openQuote(p), 120)
}

/** Detail overlay for the five hardware components. Right drawer on desktop, bottom sheet on mobile. */
export function ComponentDrawer() {
  const id = useUi((s) => s.drawerId)
  const close = useUi((s) => s.closeDrawer)
  const ref = useRef<HTMLDivElement>(null)
  const md = useMd()
  useOverlay(ref, id !== null, close)

  const idx = id ? components.findIndex((c) => c.id === id) : -1
  const comp = id ? componentById(id) : null
  const go = (d: number) => useUi.getState().openDrawer(components[(idx + d + components.length) % components.length].id)

  return (
    <AnimatePresence>
      {comp && (
        <motion.div
          className="fixed inset-0 z-[400] bg-ink/55 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[92vh] flex-col rounded-t-[28px] bg-dark text-white shadow-2xl md:inset-x-auto md:bottom-0 md:right-0 md:top-0 md:max-h-none md:w-[540px] md:rounded-none md:rounded-l-[28px]"
            initial={md ? { x: '100%' } : { y: '100%' }}
            animate={md ? { x: 0 } : { y: 0 }}
            exit={md ? { x: '100%' } : { y: '100%' }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-white/25 md:hidden" aria-hidden="true" />

            <div className="flex items-center gap-2 px-5 pb-3 pt-4 md:px-7 md:pt-6">
              <div role="tablist" aria-label="Components" className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
                {components.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={c.id === comp.id}
                    onClick={() => useUi.getState().openDrawer(c.id)}
                    className={cn(
                      'min-h-[44px] shrink-0 rounded-full border px-4 text-[14px] font-bold transition-colors',
                      c.id === comp.id ? 'border-[#8a84ff] bg-[#3830e7] text-white' : 'border-white/20 text-white/75 hover:border-white/50',
                    )}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <button type="button" onClick={close} aria-label="Close details" className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10">
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-6 md:px-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={comp.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1d2547] to-[#0b1124]">
                    <Img src={comp.image} alt={`${comp.name} illustration`} art={comp.art} className="absolute inset-0" imgClassName="p-6" />
                  </div>

                  <h2 id="drawer-title" className="mt-6 text-[32px] font-extrabold leading-tight tracking-tight !text-white">{comp.name}</h2>
                  <p className="mt-3 text-[17px] leading-relaxed text-white/75">{comp.description}</p>

                  <h3 className="mt-8 text-[14px] font-bold uppercase tracking-widest text-[#a9a5ff]">Key features</h3>
                  <ul className="mt-3 space-y-2.5">
                    {comp.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[16px] text-white/90">
                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#3830e7]"><Check size={12} aria-hidden="true" /></span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-8 text-[14px] font-bold uppercase tracking-widest text-[#a9a5ff]">Technical specifications</h3>
                  <dl className="mt-3 overflow-hidden rounded-2xl border border-white/15">
                    {Object.entries(comp.specs).map(([k, v], i) => (
                      <div key={k} className={cn('grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-4 py-3', i % 2 ? 'bg-white/[0.03]' : 'bg-white/[0.07]')}>
                        <dt className="text-[15px] text-white/70">{k}</dt>
                        <dd className="mono m-0 break-words !text-[14px] text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <h3 className="mt-8 text-[14px] font-bold uppercase tracking-widest text-[#a9a5ff]">Compatible with</h3>
                  <p className="mt-3 text-[16px] text-white/85">{comp.compatibleBrands.join(' · ')}</p>

                  <h3 className="mt-8 text-[14px] font-bold uppercase tracking-widest text-[#a9a5ff]">Popular parts we supply</h3>
                  <ul className="mt-3 space-y-3">
                    {comp.popularParts.map((p) => (
                      <li key={p.name} className="rounded-2xl border border-white/15 bg-white/[0.05] p-4">
                        <p className="text-[16px] font-bold leading-snug text-white">{p.name}</p>
                        <p className="mono mt-1 text-white/60">{p.partNumber}</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <ul className="flex flex-wrap gap-2">
                            {p.keySpecs.map((s) => (
                              <li key={s} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[14px] font-semibold text-white">{s}</li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => quote({ category: comp.categoryValue, productName: p.name })}
                            className="link-draw inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-white"
                          >
                            Request quote <ArrowRight size={15} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-3 border-t border-white/15 bg-dark px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:px-7">
              <button type="button" onClick={() => go(-1)} aria-label="Previous component" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/10">
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next component" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/10">
                <ChevronRight size={22} aria-hidden="true" />
              </button>
              <LiquidButton variant="white" size="sm" className="ml-auto" onClick={() => quote({ category: comp.categoryValue })}>
                Quote this component
              </LiquidButton>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
