import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hotspots } from '../../data/site'
import { componentById } from '../../data/components'
import { openQuote, useUi } from '../../lib/ui'
import type { Hotspot } from '../../data/types'
import { Img } from '../ui/Img'
import { ServerTopArt } from '../ui/ServerArt'
import { SplitText } from '../ui/SplitText'
import { useDesktop, useReducedMotion } from '../../hooks/useEnv'
import { lenisRef } from '../../hooks/useLenis'
import { clamp } from '../../lib/utils'
import { EASE_OUT } from '../../lib/motion'

const INTRO = 0.1
const STEP = 0.17
const END = INTRO + STEP * 5 // 0.95

const viewDetails = (h: Hotspot) => useUi.getState().openDrawer(h.id)
const quoteFor = (h: Hotspot) => openQuote({ category: componentById(h.id).categoryValue })
const progressFor = (i: number) => INTRO + STEP * i + STEP / 2

function Stage({ className }: { className?: string }) {
  return (
    <div className={className}>
    <Img
      src="/images/server-topdown.png"
      alt="Top-down view of an open rack server with memory, drives, RAID controller, power supply and network card"
      fit="cover"
      className="h-full w-full"
      fallback={<ServerTopArt className="h-full w-full" />}
    />
    </div>
  )
}

function Detail({ h, index, total, showCta }: { h: Hotspot | null; index: number; total: number; showCta: boolean }) {
  return (
    <div
      id="server-detail"
      aria-live="polite"
      className="relative min-h-[270px] rounded-[24px] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md"
    >
      <AnimatePresence mode="wait">
        {h ? (
          <motion.div key={h.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
            <p className="text-[14px] font-bold tracking-widest text-[#a9a5ff]">
              {index + 1} / {total}
            </p>
            <h3 className="mt-2 text-[28px] font-extrabold leading-tight text-white">{h.label}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-white/75">{h.function}</p>
            <motion.ul
              className="mt-5 flex flex-wrap gap-2"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
            >
              {h.chips.map((c) => (
                <motion.li
                  key={c}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[14px] font-semibold text-white"
                >
                  {c}
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={() => viewDetails(h)} className="link-draw inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-[16px] text-white">
                View details <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => quoteFor(h)} className="btn btn-ghost-white btn-sm">
                Request quote
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <p className="text-[14px] font-bold tracking-widest text-[#a9a5ff]">0 / {total}</p>
            <h3 className="mt-2 text-[28px] font-extrabold leading-tight text-white">Scroll to open it up</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-white/75">Five parts. Each one on the shelf, tested, ready to ship.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCta && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }} className="mt-6">
            <button type="button" onClick={() => openQuote()} className="btn btn-white btn-sm">
              Request a Quote <ArrowRight size={16} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Heading({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <SplitText as="h2" text="Every part. One place." className="h2 !text-white" />
        <p className="mt-3 text-white/70">Tap a component to see what it does and what we stock.</p>
      </div>
      {children}
    </div>
  )
}

/* ---------- desktop ---------- */

function DesktopStage({ pinned }: { pinned: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(pinned ? -1 : 0)
  const [finished, setFinished] = useState(!pinned)
  const [line, setLine] = useState<{ d: string; ex: number; ey: number } | null>(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const photoOpacity = useTransform(scrollYProgress, [0, INTRO], [0, 1])
  const photoScale = useTransform(scrollYProgress, [0, INTRO], [1.15, 1])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!pinned) return
    const idx = p < INTRO ? -1 : clamp(Math.floor((p - INTRO) / STEP), 0, 4)
    setActive((a) => (a === idx ? a : idx))
    setFinished(p >= END)
  })

  const jump = useCallback(
    (i: number) => {
      const next = clamp(i, 0, hotspots.length - 1)
      if (!pinned) {
        setActive(next)
        return
      }
      const el = sectionRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      const y = top + progressFor(next) * (el.offsetHeight - window.innerHeight)
      if (lenisRef) lenisRef.scrollTo(y, { duration: 1.1 })
      else window.scrollTo({ top: y, behavior: 'smooth' })
      setActive(next)
    },
    [pinned],
  )

  const measure = useCallback(() => {
    const grid = gridRef.current
    const panel = panelRef.current
    const dot = active >= 0 ? dotRefs.current[active] : null
    if (!grid || !panel || !dot) {
      setLine(null)
      return
    }
    const g = grid.getBoundingClientRect()
    const d = dot.getBoundingClientRect()
    const p = panel.getBoundingClientRect()
    const hx = d.left + d.width / 2 - g.left
    const hy = d.top + d.height / 2 - g.top
    const ex = p.left - g.left
    const ey = clamp(p.top - g.top + 64, 0, g.height)
    const mx = hx + (ex - hx) / 2
    setLine({ d: `M${hx} ${hy} C ${mx} ${hy}, ${mx} ${ey}, ${ex} ${ey}`, ex, ey })
  }, [active])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (gridRef.current) ro.observe(gridRef.current)
    return () => ro.disconnect()
  }, [measure])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const n = clamp(active + 1, 0, 4)
      jump(n)
      dotRefs.current[n]?.focus()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const n = clamp(active - 1, 0, 4)
      jump(n)
      dotRefs.current[n]?.focus()
    }
  }

  const stageInner = (
    <div className="container-x relative mx-auto flex h-full max-w-[1480px] flex-col justify-center gap-8 pb-8 pt-28">
      <Heading />
      <div ref={gridRef} className="relative grid grid-cols-[minmax(0,1fr)_380px] items-center gap-10">
        <motion.div
          className="relative mx-auto aspect-[5/3] w-full max-w-[1000px] overflow-hidden rounded-[24px] border border-white/10 bg-[#0b1124]"
          style={pinned ? { opacity: photoOpacity, scale: photoScale } : undefined}
        >
          <Stage className="absolute inset-0" />
          <div role="group" aria-label="Server components" onKeyDown={onKey} className="absolute inset-0">
            {hotspots.map((h, i) => {
              const on = i === active
              const dim = active >= 0 && !on && !finished
              return (
                <button
                  key={h.id}
                  ref={(el) => {
                    dotRefs.current[i] = el
                  }}
                  type="button"
                  aria-pressed={on}
                  aria-controls="server-detail"
                  aria-label={h.label}
                  data-cursor="View"
                  onClick={() => jump(i)}
                  className="group absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-opacity duration-500"
                  style={{ left: `${h.x}%`, top: `${h.y}%`, opacity: dim ? 0.4 : 1 }}
                  tabIndex={on || (active === -1 && i === 0) ? 0 : -1}
                >
                  {(on || finished) && <span aria-hidden="true" className="absolute inset-1 rounded-full border-2 border-[#8a84ff]" style={{ animation: 'pulse-ring 1.8s var(--ease-out) infinite' }} />}
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full border-2 border-white transition-all duration-500"
                    style={{ background: on || finished ? '#6a63ff' : '#fff', boxShadow: on || finished ? '0 0 24px 6px rgba(106,99,255,.75)' : '0 0 0 4px rgba(255,255,255,.25)' }}
                  />
                  <span className="pointer-events-none absolute bottom-full mb-1 whitespace-nowrap rounded-md bg-ink/90 px-2 py-1 text-[14px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {h.label}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div ref={panelRef}>
          <Detail h={active >= 0 ? hotspots[active] : null} index={Math.max(active, 0)} total={hotspots.length} showCta={finished} />
        </div>

        {line && (
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <motion.path
              key={active}
              d={line.d}
              fill="none"
              stroke="#8a84ff"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            />
            <motion.circle key={`c${active}`} cx={line.ex} cy={line.ey} r="5" fill="#8a84ff" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 }} />
          </svg>
        )}
      </div>
    </div>
  )

  if (!pinned) {
    return (
      <section ref={sectionRef} id="components" aria-label="Inside a server" className="relative bg-dark text-white">
        <div className="py-16">{stageInner}</div>
      </section>
    )
  }
  return (
    <section ref={sectionRef} id="components" aria-label="Inside a server" className="relative h-[400vh] bg-dark text-white">
      <div className="sticky top-0 h-svh overflow-hidden">{stageInner}</div>
    </section>
  )
}

/* ---------- mobile / tablet ---------- */

function MobileCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const onScroll = () => {
      const w = el.firstElementChild?.getBoundingClientRect().width ?? 1
      setIdx(clamp(Math.round(el.scrollLeft / (w + 16)), 0, hotspots.length - 1))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const go = (i: number) => {
    const el = trackRef.current
    const w = el?.firstElementChild?.getBoundingClientRect().width ?? 0
    el?.scrollTo({ left: i * (w + 16), behavior: 'smooth' })
  }

  return (
    <section id="components" aria-label="Inside a server" className="bg-dark py-16 text-white md:py-24">
      <div className="container-x">
        <Heading />
      </div>
      <ul ref={trackRef} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:px-8" aria-label="Swipe through components">
        {hotspots.map((h, i) => (
          <li key={h.id} className="w-[86vw] max-w-[520px] shrink-0 snap-center rounded-[24px] border border-white/15 bg-white/[0.06] p-4" aria-roledescription="slide" aria-label={`${i + 1} of ${hotspots.length}`}>
            <div className="relative aspect-[5/3] overflow-hidden rounded-[16px] border border-white/10 bg-[#0b1124]">
              <Stage className="absolute inset-0" />
              <span aria-hidden="true" className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                <span className="absolute inset-0 rounded-full border-2 border-[#8a84ff]" style={{ animation: 'pulse-ring 1.8s var(--ease-out) infinite' }} />
                <span className="h-4 w-4 rounded-full border-2 border-white bg-[#6a63ff] shadow-[0_0_20px_5px_rgba(106,99,255,.75)]" />
              </span>
            </div>
            <div className="px-2 pb-2 pt-5">
              <p className="text-[14px] font-bold tracking-widest text-[#a9a5ff]">{i + 1} / {hotspots.length}</p>
              <h3 className="mt-1 text-[24px] font-extrabold text-white">{h.label}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-white/75">{h.function}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {h.chips.map((c) => (
                  <li key={c} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[14px] font-semibold">{c}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button type="button" onClick={() => viewDetails(h)} className="link-draw inline-flex min-h-[44px] items-center gap-2 text-white">
                  View details <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => quoteFor(h)} className="btn btn-ghost-white btn-sm">
                  Request quote
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="container-x mt-8 flex flex-col items-center gap-6">
        <div className="flex gap-2" role="tablist" aria-label="Components">
          {hotspots.map((h, i) => (
            <button key={h.id} type="button" role="tab" aria-selected={i === idx} aria-label={h.label} onClick={() => go(i)} className="grid h-11 w-8 place-items-center">
              <span className={`h-2.5 rounded-full transition-all duration-300 ${i === idx ? 'w-7 bg-[#8a84ff]' : 'w-2.5 bg-white/35'}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => openQuote()} className="btn btn-white btn-sm">Request a Quote <ArrowRight size={16} aria-hidden="true" /></button>
      </div>
    </section>
  )
}

export function InsideServer() {
  const desktop = useDesktop()
  const reduced = useReducedMotion()
  if (!desktop) return <MobileCarousel />
  return <DesktopStage pinned={!reduced} />
}
