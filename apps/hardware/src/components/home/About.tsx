import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { Img } from '../ui/Img'
import { LiquidButton } from '../ui/LiquidButton'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { CountUp } from '../ui/Counters'
import { ADDRESS, WHATSAPP_URL } from '../../data/site'
import { useReducedMotion } from '../../hooks/useEnv'
import { EASE_OUT } from '../../lib/motion'
import { HardwareArt } from '../ui/HardwareArt'

const draw = (delay = 0) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: 1.1, ease: EASE_OUT, delay },
})

function PillarIcon({ kind }: { kind: 'test' | 'genuine' | 'people' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
      {kind === 'test' && (
        <>
          <motion.rect x="4" y="9" width="24" height="14" rx="3" {...p} {...draw()} />
          <motion.path d="M10 16h4M18 16h4" {...p} {...draw(0.3)} />
          <motion.path d="M9 27h14" {...p} {...draw(0.5)} />
        </>
      )}
      {kind === 'genuine' && (
        <>
          <motion.path d="M16 3l11 4v8c0 7-4.5 11-11 14C9.5 26 5 22 5 15V7z" {...p} {...draw()} />
          <motion.path d="M11 16l4 4 7-8" {...p} {...draw(0.4)} />
        </>
      )}
      {kind === 'people' && (
        <>
          <motion.path d="M5 18v-2a11 11 0 0 1 22 0v2" {...p} {...draw()} />
          <motion.rect x="3" y="17" width="5" height="8" rx="2" {...p} {...draw(0.3)} />
          <motion.rect x="24" y="17" width="5" height="8" rx="2" {...p} {...draw(0.3)} />
          <motion.path d="M26 25c0 3-3 4-7 4" {...p} {...draw(0.5)} />
        </>
      )}
    </svg>
  )
}

const pillars = [
  { kind: 'test', title: 'Tested before dispatch' },
  { kind: 'genuine', title: 'Genuine parts, 30+ brands' },
  { kind: 'people', title: 'Support from real people' },
] as const

const stats = [
  { to: 500, suffix: '+', label: 'parts in stock' },
  { to: 30, suffix: '+', label: 'brands' },
  { to: 24, suffix: 'hr', label: 'quote' },
  { to: 90, suffix: '-day', label: 'warranty' },
]

export function About({ showHeading = true }: { showHeading?: boolean }) {
  const reduced = useReducedMotion()
  const photoRef = useRef<HTMLDivElement>(null)
  // Watch the unclipped wrapper: an element clipped to nothing never counts as "in view".
  const photoSeen = useInView(photoRef, { once: true, margin: '-10%' })
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-9%', '9%'])

  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <div ref={photoRef}>
          <motion.div
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(50% 50% 50% 50% round 220px)' }}
            animate={photoSeen ? (reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0% round 24px)' }) : undefined}
            transition={{ duration: 1.2, ease: EASE_OUT }}
            className="relative aspect-[7/8] overflow-hidden rounded-[24px] bg-tint"
          >
            <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y }}>
              <Img
                src="/images/about-technician.jpg"
                alt="Technician testing server hard drives at a bright bench"
                fit="cover"
                className="h-full w-full"
                fallback={
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-tint via-soft to-white">
                    <div className="grid w-[70%] grid-cols-2 gap-4">
                      {(['drive', 'ram', 'raid', 'switch'] as const).map((k) => (
                        <div key={k} className="aspect-square rounded-2xl bg-white/80 p-3 shadow-sm"><HardwareArt kind={k} className="h-full w-full" /></div>
                      ))}
                    </div>
                  </div>
                }
              />
            </motion.div>
          </motion.div>
        </div>

        <div>
          <Reveal><p className="eyebrow mb-3">About Cyberlink Technology</p></Reveal>
          {showHeading && <SplitText as="h2" text="Hardware you can trust. People you can call." className="h2" />}
          <span id="about-title" className="sr-only">About Cyberlink Technology</span>
          <Reveal delay={0.1}>
            <p className="mt-6 text-ink2">
              Cyberlink Technology supplies servers, storage, networking gear and laptops to businesses across India and overseas. Every part is tested in our Hyderabad facility before it ships, and every order is backed by a 90-day warranty.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-3">
            {pillars.map((p) => (
              <RevealItem key={p.title} className="rounded-2xl bg-soft p-5">
                <div className="text-brand"><PillarIcon kind={p.kind} /></div>
                <p className="mt-3 text-[16px] font-bold leading-snug">{p.title}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="m-0">
                  <span className="block whitespace-nowrap text-[40px] font-extrabold leading-none tracking-tight text-brand">
                    <CountUp to={s.to} suffix={s.suffix} />
                  </span>
                  <span className="small mt-1 block text-ink2">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <LiquidButton href={WHATSAPP_URL} target="_blank" rel="noreferrer" variant="primary" dir="up-right">Talk to our experts</LiquidButton>
            <p className="small flex items-start gap-2 text-ink2"><MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />{ADDRESS}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
