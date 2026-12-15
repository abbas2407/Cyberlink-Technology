import { useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SplitText } from '../ui/SplitText'
import { Magnetic } from '../ui/Magnetic'
import { Img } from '../ui/Img'
import { HeroServerArt } from '../ui/ServerArt'
import { seen } from '../layout/Preloader'
import { openQuote } from '../../lib/ui'
import { scrollToId } from '../../lib/scroll'
import { useReducedMotion, useRichMotion } from '../../hooks/useEnv'
import { EASE_OUT } from '../../lib/motion'

const TRACES = [
  'M0 120 H140 L180 80 H360 L400 120 H520',
  'M0 220 H90 L130 260 H300 L340 220 H480 L520 180',
  'M60 320 H200 L240 360 H420 L450 330 H560',
  'M0 420 H160 L200 380 H260',
]

export function Hero() {
  const rich = useRichMotion()
  const reduced = useReducedMotion()
  const [base] = useState(() => (seen() ? 0.1 : 1.55))
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const parallax = useTransform(scrollYProgress, [0, 1], [0, rich ? 90 : 0])

  const tx = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const ty = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const rotY = useTransform(tx, [-0.5, 0.5], [-5, 5])
  const rotX = useTransform(ty, [-0.5, 0.5], [4, -4])

  const onMove = (e: React.MouseEvent) => {
    if (!rich || !photoRef.current) return
    const r = photoRef.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    tx.set(px - 0.5)
    ty.set(py - 0.5)
    photoRef.current.style.setProperty('--mx', `${px * 100}%`)
    photoRef.current.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = () => {
    tx.set(0)
    ty.set(0)
  }

  const reveal = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.6, delay: base } }
    : {
        initial: { clipPath: 'circle(0% at 0% 100%)' },
        animate: { clipPath: 'circle(150% at 0% 100%)' },
        transition: { duration: 1.1, ease: EASE_OUT, delay: base + 0.1 },
      }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-116px)] items-center overflow-hidden bg-white py-10 lg:py-16"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* circuit traces: draw once, then rest at 8% */}
      <svg aria-hidden="true" viewBox="0 0 560 480" className="pointer-events-none absolute left-0 top-1/2 hidden h-[620px] w-[720px] -translate-y-1/2 lg:block" fill="none">
        {TRACES.map((d, i) => (
          <g key={i}>
            <motion.path
              d={d}
              stroke="#3830e7"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.7 }}
              animate={{ pathLength: 1, opacity: [0.7, 0.7, 0.08] }}
              transition={{ duration: 2.2, ease: 'easeInOut', delay: base + i * 0.12, times: [0, 0.75, 1] }}
            />
          </g>
        ))}
      </svg>

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-5">
          <motion.p className="eyebrow mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base, duration: 0.7, ease: EASE_OUT }}>
            Hyderabad · Pan-India · Overseas
          </motion.p>
          <SplitText as="h1" text="Hardware that keeps your business running." className="h1" immediate delay={base + 0.05} />
          <motion.p className="mt-6 max-w-[46ch] text-ink2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base + 0.55, duration: 0.8, ease: EASE_OUT }}>
            Servers, storage, memory and networking parts from 30+ brands. Tested in Hyderabad. Shipped across India and overseas.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap items-center gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base + 0.7, duration: 0.8, ease: EASE_OUT }}>
            <Magnetic>
              <a
                href="#components"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('components')
                }}
              >
                Explore Components <ArrowRight size={18} aria-hidden="true" />
              </a>
            </Magnetic>
            <button type="button" className="btn btn-outline" onClick={() => openQuote()}>
              Request a Quote
            </button>
          </motion.div>
          <motion.p className="small mt-6 text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: base + 0.95, duration: 0.8 }}>
            90-day warranty · GST invoice · Quote in 24 hours
          </motion.p>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:-mr-24 xl:-mr-32">
          <motion.div style={{ y: parallax }}>
            <motion.div style={rich ? { rotateX: rotX, rotateY: rotY, transformPerspective: 1100 } : undefined}>
              <motion.div
                ref={photoRef}
                {...reveal}
                className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-soft shadow-[0_40px_80px_-30px_rgba(10,15,28,0.35)] lg:rounded-r-none"
              >
                <motion.div
                  className="absolute inset-0"
                  initial={reduced ? undefined : { scale: 1.12 }}
                  animate={reduced ? undefined : { scale: 1 }}
                  transition={{ duration: 1.4, ease: EASE_OUT, delay: base + 0.1 }}
                >
                  <Img src="/images/hero.jpg" alt="Open rack server on a bright bench" eager fit="cover" className="h-full w-full" fallback={<HeroServerArt className="h-full w-full" />} />
                </motion.div>
                {/* cursor spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden mix-blend-soft-light lg:block"
                  style={{ background: 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 40%), rgba(255,255,255,.85), transparent 60%)' }}
                />
              </motion.div>

              <Chip className="left-4 top-5 sm:left-8 sm:top-8" delay={base + 1.1} phase={0}>
                <span className="h-2 w-2 rounded-full bg-success" /> ECC DDR4 · 32GB · In stock
              </Chip>
              <Chip className="bottom-5 left-4 sm:bottom-8 sm:left-12" delay={base + 1.3} phase={3}>
                <span className="h-2 w-2 rounded-full bg-brand" /> Ships today from Hyderabad
              </Chip>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Chip({ children, className, delay, phase }: { children: React.ReactNode; className: string; delay: number; phase: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={`glass absolute z-10 rounded-full ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18, delay }}
    >
      <motion.div
        className="flex items-center gap-2.5 px-4 py-2.5 text-[14px] font-bold text-ink"
        animate={reduced ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: phase }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
