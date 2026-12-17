import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { reveal } from './utils/transition';
import Nav from './components/Nav';
import { LiquidDefs } from './components/LiquidButton';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WhatWeDo from './components/WhatWeDo';
import WhoWeAre from './components/WhoWeAre';
import StatsRow from './components/StatsRow';
import Softwares from './components/Softwares';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import FieldPulsePage from './app/products/fieldpulse/page';
import CyberlinkHRPage from './app/products/cyberlinkhr/page';
import HotelWifiPage from './app/products/hotelwifi/page';
import AgentProPage from './app/products/agentpro/page';
import { InView } from './components/InView';
import { TECH_STACK } from './data/software';

// The app is served from a sub-path in production (`/software/`), at the root in dev.
// (vite-plugin-singlefile forces BASE_URL to './', so the path is set here.)
const BASE = import.meta.env.PROD ? '/software' : '';
/** Pathname relative to the app base, without a trailing slash (home is '/'). */
const routeOf = (pathname: string) => {
  const rel = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return rel.replace(/\/+$/, '') || '/';
};

export default function App() {
  const [currentPath, setCurrentPath] = useState(routeOf(window.location.pathname));

  // Sync state with popstate event (back/forward browser buttons)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(routeOf(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Intercept normal anchor tag clicks for client-side routing
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor) {
        const href = anchor.getAttribute('href');

        if (!href) return;

        // If the menu drawer is open, let it close before moving, so scroll positions are right.
        const later = (fn: () => void) =>
          document.documentElement.classList.contains('drawer-active') ? window.setTimeout(fn, 650) : fn();

        // In-app routes (e.g. /products/fieldpulse). Other absolute links, such as the gateway, load normally.
        if (href.startsWith('/products/')) {
          e.preventDefault();
          later(() => {
            const open = () => {
              window.history.pushState({}, '', BASE + href);
              flushSync(() => setCurrentPath(routeOf(href)));
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            };
            if (!reveal(open)) {
              window.history.pushState({}, '', BASE + href);
              setCurrentPath(routeOf(href));
              window.scrollTo(0, 0);
            }
          });
          return;
        }

        // Hash-only links (e.g. #networking, #contact)
        if (href.startsWith('#') && href.length > 1) {
          e.preventDefault();
          const id = href.slice(1);

          later(() => {
          // Page reveal: jump straight to the section while the old view slides away.
          const here = document.getElementById(id);
          if (currentPath === '/' && here && Math.abs(here.getBoundingClientRect().top) < 8) return;
          const jump = () => {
            if (currentPath !== '/') {
              window.history.pushState({}, '', BASE + '/');
              flushSync(() => setCurrentPath('/'));
            }
            document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
          };
          if (reveal(jump)) return;
          if (currentPath !== '/') {
            // Navigate home first, then scroll after the home page renders
            window.history.pushState({}, '', BASE + '/');
            setCurrentPath('/');
            window.scrollTo(0, 0);
            setTimeout(() => {
              const el = document.getElementById(id);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 120);
          } else {
            // Already on home — just scroll
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
          });
          return;
        }

        // Placeholder '#' — prevent default
        if (href === '#') {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, [currentPath]);

  const isFieldPulse = currentPath === '/products/fieldpulse';
  const isCyberlinkHR = currentPath === '/products/cyberlinkhr';
  const isHotelWifi = currentPath === '/products/hotelwifi';
  const isAgentPro = currentPath === '/products/agentpro';

  return (
    <>
      <LiquidDefs />
      <Nav />
      <WhatsAppButton />
      <div className="push-page" data-drawer-inert>
      {isFieldPulse ? (
        <main>
          <FieldPulsePage />
        </main>
      ) : isCyberlinkHR ? (
        <main>
          <CyberlinkHRPage />
        </main>
      ) : isHotelWifi ? (
        <main>
          <HotelWifiPage />
        </main>
      ) : isAgentPro ? (
        <main>
          <AgentProPage />
        </main>
      ) : (
        <main>
          {/* Hero — no InView, it's the first thing visible */}
          <Hero />

          {/* Tech stack strip — subtle fade-in from below */}
          <InView transition={{ duration: 0.5, ease: 'easeOut' }}>
            <Marquee items={TECH_STACK} repeat={6} seconds={40} />
          </InView>

          {/* Who We Are — slide + blur from bottom */}
          <InView
            variants={{
              hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <WhoWeAre />
          </InView>

          {/* What We Do — slide + blur from bottom */}
          <InView
            variants={{
              hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.55, ease: 'easeOut', staggerChildren: 0.08 },
              },
            }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <WhatWeDo />
          </InView>

          {/* Stats Row — scale up from slightly smaller */}
          <InView
            variants={{
              hidden: { opacity: 0, scale: 0.96 },
              visible: { opacity: 1, scale: 1 },
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <StatsRow />
          </InView>

          {/* Softwares — slide + blur from bottom */}
          <InView
            variants={{
              hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <Softwares />
          </InView>

          {/* Contact Form — no additional InView, it already has its own animations internally */}
          <ContactForm />
        </main>
      )}
      <Footer />
      </div>
    </>
  );
}

