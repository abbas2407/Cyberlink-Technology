import { motion, useMotionValue, useSpring, useTransform, type Variants } from 'framer-motion'
import { useId, type PointerEvent, type ReactNode } from 'react'
import { useRichMotion } from '../hooks/useEnv'
import { Magnetic } from './Magnetic'

const TILT = 6
const SPRING = { stiffness: 160, damping: 20, mass: 0.6 }
const GLOW = 480

interface DivisionCardProps {
  title: string
  text: string
  href: string
  variants: Variants
  surface: string
  backdrop: ReactNode
  art: ReactNode
}

export function DivisionCard({ title, text, href, variants, surface, backdrop, art }: DivisionCardProps) {
  const rich = useRichMotion()
  const textId = useId()

  // Pointer position inside the card, -0.5 to 0.5.
  const px = useSpring(useMotionValue(0), SPRING)
  const py = useSpring(useMotionValue(0), SPRING)
  const lift = useSpring(useMotionValue(0), SPRING)
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)

  const rotateX = useTransform(py, [-0.5, 0.5], [TILT, -TILT])
  const rotateY = useTransform(px, [-0.5, 0.5], [-TILT, TILT])
  const artX = useTransform(px, [-0.5, 0.5], [-14, 14])
  const artY = useTransform(py, [-0.5, 0.5], [-10, 10])
  const backX = useTransform(px, [-0.5, 0.5], [8, -8])
  const backY = useTransform(py, [-0.5, 0.5], [6, -6])

  // The link itself never moves, so hover cannot flicker at the edges.
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!rich || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
    glowX.set(e.clientX - r.left - GLOW / 2)
    glowY.set(e.clientY - r.top - GLOW / 2)
    lift.set(-8)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
    lift.set(0)
  }

  return (
    <motion.li variants={variants} className="flex">
      <a
        href={href}
        aria-label={`Go to ${title}`}
        aria-describedby={textId}
        className="group flex w-full rounded-[24px]"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <motion.div className="relative flex w-full" style={rich ? { rotateX, rotateY, y: lift, transformPerspective: 1100 } : undefined}>
          <span aria-hidden="true" className="absolute inset-0 rounded-[24px] shadow-(--shadow-soft) transition-opacity duration-[400ms] ease-out group-hover:opacity-0" />
          <span aria-hidden="true" className="absolute inset-0 rounded-[24px] opacity-0 shadow-[0_44px_70px_-30px_rgba(56,48,231,0.42)] transition-opacity duration-[400ms] ease-out group-hover:opacity-100" />

          <div className={`relative flex min-h-[380px] w-full flex-col overflow-hidden rounded-[24px] border border-line lg:min-h-[440px] ${surface}`}>
            <motion.span aria-hidden="true" className="absolute -inset-3" style={rich ? { x: backX, y: backY } : undefined}>
              {backdrop}
            </motion.span>

            {rich && (
              <motion.span aria-hidden="true" className="pointer-events-none absolute top-0 left-0" style={{ x: glowX, y: glowY, width: GLOW, height: GLOW }}>
                <span className="block h-full w-full bg-[radial-gradient(closest-side,rgba(56,48,231,0.17),transparent)] opacity-0 transition-opacity duration-[400ms] ease-out group-hover:opacity-100" />
              </motion.span>
            )}

            <span className="relative flex flex-1 items-center justify-center px-6 pt-8 pb-2">
              <motion.span className="block w-full max-w-[360px]" style={rich ? { x: artX, y: artY } : undefined}>
                {art}
              </motion.span>
            </span>

            <div className="relative p-6 sm:p-8 md:max-lg:p-6">
              <h2 className="text-[24px] leading-[1.25] font-extrabold sm:text-[28px] md:max-lg:text-[24px]">{title}</h2>

              <div className="mt-3 flex items-end justify-between gap-4 max-[360px]:flex-col sm:gap-6 md:max-lg:flex-col">
                <p id={textId} className="max-w-[38ch] text-[16px] leading-[1.6] text-ink2 max-[360px]:self-stretch md:min-h-[4.8em] md:self-start md:max-lg:self-stretch">
                  {text}
                </p>

                <span className="shrink-0">
                  <Magnetic>
                    <span className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-tint text-brand">
                      <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-brand opacity-0 transition-[translate,opacity] duration-[400ms] ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
                      <Arrow className="absolute transition-transform duration-[400ms] ease-out group-hover:translate-x-12 group-focus-visible:translate-x-12" />
                      <Arrow className="absolute -translate-x-12 text-white transition-transform duration-[400ms] ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0" />
                    </span>
                  </Magnetic>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </a>
    </motion.li>
  )
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  )
}
