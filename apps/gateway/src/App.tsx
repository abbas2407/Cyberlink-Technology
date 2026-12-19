import { MotionConfig, motion, type Variants } from 'framer-motion'
import { useState } from 'react'
import { CircuitTraces, CodeMonitor, ServerStack } from './components/Art'
import { Cursor } from './components/Cursor'
import { DivisionCard } from './components/DivisionCard'
import { SplitText } from './components/SplitText'
import { useReducedMotion } from './hooks/useEnv'
import { EASE_IN_OUT, EASE_OUT } from './lib/motion'

/** Card gradient shared by both divisions. */
const TINT =
  'block h-full w-full bg-[radial-gradient(70%_60%_at_85%_0%,rgba(56,48,231,0.18),transparent_70%),radial-gradient(60%_55%_at_0%_75%,rgba(56,48,231,0.10),transparent_70%),linear-gradient(160deg,#ffffff_0%,var(--brand-tint)_100%)]'

export default function App() {
  const reduced = useReducedMotion()
  const [veiled, setVeiled] = useState(true)

  const rise: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
  }

  return (
    <MotionConfig reducedMotion="user">
      {veiled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[200] bg-white"
          initial={{ y: 0, opacity: 1 }}
          animate={reduced ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: 0.7, ease: EASE_IN_OUT, delay: 0.1 }}
          onAnimationComplete={() => setVeiled(false)}
        />
      )}
      <Cursor />

      <div className="mx-auto flex min-h-svh w-full max-w-[1184px] flex-col px-4 md:px-8">
        <main className="flex flex-1 flex-col items-center justify-center py-10 md:py-14">
          <motion.img
            src="/logo.png"
            alt="Cyberlink Technology"
            width={1040}
            height={238}
            draggable={false}
            className="h-auto w-[clamp(220px,34vw,360px)]"
            variants={rise}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.4 }}
          />

          <SplitText
            text="Choose where you want to go."
            delay={0.55}
            className="mt-8 text-center text-[clamp(24px,3.4vw,40px)] leading-[1.2] font-extrabold text-balance"
          />

          <motion.ul
            className="m-0 mt-10 grid w-full list-none grid-cols-1 gap-6 p-0 md:mt-14 md:grid-cols-2 lg:gap-8"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.75 } } }}
          >
            <DivisionCard
              title="Hardware & Services"
              text="IT services, servers, memory, storage and networking parts. Specs and quotes in 24 hours."
              href={import.meta.env.VITE_HARDWARE_URL || "/hardware/"}
              variants={rise}
              surface="bg-white"
              backdrop={
                <span className={TINT}>
                  <CircuitTraces className="h-full w-full" />
                </span>
              }
              art={<ServerStack className="block h-auto w-full" />}
            />
            <DivisionCard
              title="Software"
              text="Software and technology solutions for your business."
              href={import.meta.env.VITE_SERVICES_URL || "/software/"}
              variants={rise}
              surface="bg-white"
              backdrop={
                <span className={TINT}>
                  <CircuitTraces className="h-full w-full" />
                </span>
              }
              art={<CodeMonitor className="block h-auto w-full" />}
            />
          </motion.ul>
        </main>

        <footer className="pb-6 text-center text-[14px] text-ink2">© 2026 Cyberlink Technology · Hyderabad</footer>
      </div>
    </MotionConfig>
  )
}
