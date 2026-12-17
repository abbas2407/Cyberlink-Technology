import { useEffect, useRef } from 'react';
import ProjectIndex from './ProjectIndex';
import { LiquidButton } from './LiquidButton';
import { CAPABILITIES } from '../data/software';

export default function Softwares() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Reveal effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="softwares" ref={sectionRef} style={{
      background: 'var(--surface-low)',
      padding: '96px 0',
      borderTop: '1px solid var(--border)',
      position: 'relative'
    }}>
      {/* Dot Grid Background */}
      <div className="dot-grid" style={{
        position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        {/* Section Header */}
        <div className="reveal" style={{ marginBottom: '52px' }}>
          <span className="section-eyebrow">// SOFTWARE</span>
          <h2 className="section-title">Our Software.</h2>
          <p className="section-body" style={{ maxWidth: '580px', marginBottom: '20px' }}>
            Products we design and build in Hyderabad, for field teams, HR, sales outreach and hotel WiFi.
          </p>
          <div className="sw-chip-row sw-card-chips">
            {CAPABILITIES.map(c => <span key={c} className="sw-chip">{c}</span>)}
          </div>
        </div>
      </div>

      {/* Scroll project index: full width, pinned while the products scroll past */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <ProjectIndex />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Closing CTA */}
        <div className="reveal sw-closing">
          <p className="section-body" style={{ margin: '0 auto 16px' }}>Need custom software? Talk to us.</p>
          <LiquidButton href="#contact" variant="primary" dir="down">Talk to us about custom software</LiquidButton>
        </div>
      </div>

      <style>{`
        .sw-chip-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
        .sw-card-chips { justify-content: flex-start; }
        .sw-chip {
          font-family: var(--mono);
          font-size: 14px;
          color: var(--text-secondary);
          background: var(--surface-white);
          border: 1px solid var(--border);
          border-radius: var(--r-full);
          padding: 6px 14px;
        }
        .sw-closing { text-align: center; margin-top: 48px; }
        @media (max-width: 768px) {
          #softwares { padding: 60px 0 !important; }
        }
      `}</style>
    </section>
  );
}
