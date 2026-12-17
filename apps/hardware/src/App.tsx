import { MotionConfig } from 'framer-motion'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { MobileMenu } from './components/layout/MobileMenu'
import { MobileBar } from './components/layout/MobileBar'
import { WhatsAppFab } from './components/layout/WhatsAppFab'
import { Cursor } from './components/layout/Cursor'
import { Preloader } from './components/layout/Preloader'
import { Hero } from './components/home/Hero'
import { InsideServer } from './components/home/InsideServer'
import { About } from './components/home/About'
import { InfrastructureEngine } from './components/home/InfrastructureEngine'
import { ServicesBlock } from './components/home/ServicesBlock'
import { ClosingBand } from './components/home/ClosingBand'
import { ComponentDrawer } from './components/components/ComponentDrawer'
import { QuoteModal } from './components/quote/QuoteModal'
import { useLenis } from './hooks/useLenis'
import { LiquidDefs } from './components/ui/LiquidButton'

export default function App() {
  useLenis()

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed left-4 top-4 z-[600] -translate-y-24 rounded-full bg-brand px-5 py-3 font-bold text-white focus:translate-y-0">Skip to content</a>
      <LiquidDefs />
      <Preloader />
      <Cursor />
      <MobileMenu />
      <div className="push-page">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none" data-drawer-inert>
        <Hero />
        <InsideServer />
        <InfrastructureEngine />
        <About />
        <ServicesBlock />
        <ClosingBand />
      </main>
      <div data-drawer-inert>
        <Footer />
      </div>
      </div>
      <MobileBar />
      <WhatsAppFab />
      <ComponentDrawer />
      <QuoteModal />
    </MotionConfig>
  )
}
