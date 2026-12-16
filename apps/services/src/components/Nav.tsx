import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import cyberlinkLogo from '../images/cyberlink-logo.png';
import { GATEWAY_URL, HARDWARE_URL } from '../data/links';
import { usePushDrawer } from './usePushDrawer';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Who We Are',          href: '#about' },
  { label: 'Software',            href: '#softwares' },
  { label: 'Contact',    href: '#contact' },
  { label: 'Hardware & Services', href: HARDWARE_URL },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('Who We Are');
  const [hovered, setHovered]   = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const drawerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const below = usePushDrawer(mobileOpen, drawerRef);

  const closeDrawer = () => {
    setMobileOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const t = setTimeout(() => drawerRef.current?.querySelector('a')?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileOpen(false);
      toggleRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [mobileOpen]);

  useEffect(() => {
    const SECTION_MAP: Record<string, string> = {
      'about':             'Who We Are',
      'softwares':         'Software',
      'contact':       'Contact',
    };

    const observers: IntersectionObserver[] = [];

    Object.entries(SECTION_MAP).forEach(([id, label]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(label);
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <>
      {/* ── Push-down drawer: sits under the page and is revealed as the page slides down ── */}
      <nav
        id="site-drawer"
        ref={drawerRef}
        aria-label="Menu"
        className={mobileOpen ? 'push-drawer' : 'push-drawer push-drawer-closed'}
      >
        <div className="container drawer-grid">
              {/* Navigation Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600,
                  color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase',
                  marginBottom: '6px', paddingLeft: '6px',
                }}>
                  Navigation
                </span>
                {NAV_LINKS.map((link, i) => {
                  const isActive = active === link.label;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={false}
                      animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
                      transition={{ delay: mobileOpen ? 0.12 + 0.05 * i : 0, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => {
                        if (link.href.startsWith('#')) setActive(link.label);
                        setMobileOpen(false);
                      }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '12px 14px', borderRadius: '12px',
                        background: isActive ? 'var(--blue-tint)' : 'var(--surface-white)',
                        border: `1px solid ${isActive ? 'var(--blue-border)' : 'var(--border)'}`,
                        textDecoration: 'none',
                        color: isActive ? 'var(--blue)' : 'var(--text-primary)',
                        fontFamily: 'var(--font)', fontWeight: isActive ? 600 : 500, fontSize: '15px',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <span>{link.label}</span>
                      <span style={{ color: isActive ? 'var(--blue)' : 'var(--text-muted)', fontSize: '14px' }}>
                        {isActive ? '●' : '→'}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              {/* Quick Products Shortcuts */}
              <div>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 600,
                  color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase',
                  marginBottom: '8px', display: 'block', paddingLeft: '6px',
                }}>
                  Software Platforms
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {[
                    { name: 'FieldPulse', path: '/products/fieldpulse', cat: 'Fleet GPS' },
                    { name: 'CyberlinkHR', path: '/products/cyberlinkhr', cat: 'Payroll' },
                    { name: 'HotelWifi', path: '/products/hotelwifi', cat: 'Hotspot' },
                    { name: 'AgentPro', path: '/products/agentpro', cat: 'CRM Desk' },
                  ].map(p => (
                    <a
                      key={p.name}
                      href={p.path}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        padding: '10px 12px', borderRadius: '10px',
                        background: 'var(--surface-low)', border: '1px solid var(--border)',
                        textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '2px',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', color: 'var(--text-primary)' }}>
                        {p.name}
                      </span>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                        {p.cat}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom Quick-Action CTAs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
                <motion.a
                  href="https://wa.me/919391440440?text=Hello!%20I%20visited%20your%20Cyberlink%20website%20and%20want%20to%20know%20more%20about%20your%20software."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    height: '46px', borderRadius: '12px',
                    background: '#22c55e', color: '#ffffff',
                    fontFamily: 'var(--font)', fontWeight: 600, fontSize: '14px',
                    textDecoration: 'none', boxShadow: '0 4px 14px rgba(34,197,94,0.3)',
                  }}
                >
                  <span>Chat on WhatsApp</span>
                  <span>↗</span>
                </motion.a>

                <a
                  href="tel:+919391440440"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    height: '42px', borderRadius: '12px',
                    background: 'var(--surface-low)', border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font)', fontWeight: 500, fontSize: '13.5px',
                    textDecoration: 'none',
                  }}
                >
                  <span>📞 Call: +91 93914 40440</span>
                </a>
              </div>
        </div>
      </nav>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={closeDrawer}
          style={{ position: 'fixed', left: 0, right: 0, bottom: 0, top: below, zIndex: 160, background: 'transparent', border: 0, cursor: 'pointer', touchAction: 'none' }}
        />
      )}

      <motion.nav
        data-drawer-header
        className="push-fixed"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: scrolled ? '54px' : '62px',
          background: scrolled ? 'rgba(255, 255, 255, 0.85)' : '#ffffff',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border)',
          boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
          transition: 'translate 0.6s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <div className="container" style={{
          height: '100%', display: 'flex', alignItems: 'center', gap: 0,
        }}>

          <a
            href={GATEWAY_URL}
            aria-label="Cyberlink Technology, choose a division"
            style={{ textDecoration: 'none', marginRight: '40px', flexShrink: 0 }}
          >
            <img
              src={cyberlinkLogo}
              alt="Cyberlink"
              style={{
                height: scrolled ? '34px' : '40px',
                width: 'auto',
                display: 'block',
                mixBlendMode: 'multiply',
                transition: 'height 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </a>

          {/* ── Nav links with AnimatedBackground-style hover ── */}
          <div
            style={{ display: 'flex', flex: 1, height: '100%', position: 'relative' }}
            className="nav-links"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = active === link.label;
              const isHovered = hovered === link.label;
              return (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => { if (link.href.startsWith('#')) setActive(link.label); setMobileOpen(false); }}
                  onMouseEnter={() => setHovered(link.label)}
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: '14px',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive || isHovered ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textDecoration: 'none',
                    padding: '0 14px',
                    height: '100%',
                    display: 'flex', alignItems: 'center',
                    position: 'relative',
                    zIndex: 1,
                    transition: 'color 0.2s ease',
                  }}
                >
                  {/* Sliding hover pill */}
                  {isHovered && (
                    <motion.span
                      layoutId="navHoverPill"
                      style={{
                        position: 'absolute',
                        inset: '10px 4px',
                        borderRadius: '8px',
                        background: 'var(--surface-mid)',
                        zIndex: -1,
                      }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                    />
                  )}
                  {link.label}
                  {/* Active underline */}
                  {isActive && (
                    <motion.span
                      layoutId="activeUnderline"
                      style={{
                        position: 'absolute', bottom: 0, left: '14px', right: '14px',
                        height: '2px', background: 'var(--blue)',
                        borderRadius: '2px 2px 0 0',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* ── Right side — replaced phone + quote ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="nav-right">

            {/* Phone number display */}
            <span style={{
              fontFamily: 'var(--font)',
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}>
              +91 93914 40440
            </span>

            {/* Connect CTA */}
            <motion.a
              href="https://wa.me/919391440440?text=Hello!%20I%20visited%20your%20Cyberlink%20website%20and%20want%20to%20know%20more%20about%20your%20software."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              style={{
                background: 'var(--text-primary)',
                boxShadow: 'var(--shadow-xs)',
                letterSpacing: '-0.01em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>Connect</span>
              <motion.span
                variants={{
                  hover: { x: 5 }
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                →
              </motion.span>
            </motion.a>
          </div>

          {/* ── Menu toggle (all screen sizes) ── */}
          <motion.button
            ref={toggleRef}
            onClick={() => setMobileOpen(prev => !prev)}
            className="nav-hamburger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="site-drawer"
            whileTap={{ scale: 0.92 }}
            style={{
              background: mobileOpen ? 'var(--surface-high)' : 'var(--surface-low)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              cursor: 'pointer',
              padding: '10px 12px',
              display: 'flex',
              flexShrink: 0,
              marginLeft: '16px',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              width: '42px',
              height: '42px',
              transition: 'background-color 0.2s',
            }}
          >
            <div style={{ width: '18px', height: '14px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                style={{ width: '18px', height: '2px', background: 'var(--text-primary)', borderRadius: '2px', transformOrigin: 'center' }}
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                style={{ width: '18px', height: '2px', background: 'var(--text-primary)', borderRadius: '2px' }}
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                style={{ width: '18px', height: '2px', background: 'var(--text-primary)', borderRadius: '2px', transformOrigin: 'center' }}
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      <style>{`
        /* Narrow desktop: tighten links so the sixth one fits on one line. */
        @media (min-width: 961px) and (max-width: 1060px) {
          .nav-links > a { padding: 0 10px !important; }
        }
        @media (max-width: 960px) {
          .nav-links   { display: none !important; }
          .nav-right   { display: none !important; }
          .nav-hamburger { margin-left: auto !important; }
        }
      `}</style>
    </>
  );
}

