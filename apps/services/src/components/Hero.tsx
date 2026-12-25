import HeroWheel from './HeroWheel';
import { ProductLink } from './ProductLinks';
import { LiquidButton } from './LiquidButton';

const DEMO_URL =
  'https://wa.me/919391440440?text=Hello!%20I%20visited%20your%20Cyberlink%20website%20and%20would%20like%20to%20book%20a%20free%20software%20demo.';

const AREAS = [
  { label: 'Field teams', id: 'fieldprime' },
  { label: 'HR', id: 'cyberlinkhr' },
  { label: 'AI outreach', id: 'agentpro' },
  { label: 'Hotel WiFi', id: 'hotelwifi' },
] as const;

export default function Hero() {
  return (
    <section id="products" className="hero">
      <div className="dot-grid hero-dots" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">Software from Cyberlink Technology, Hyderabad</span>
          <h1>
            Operations, technology, management and sales. <span>One connected flow.</span>
          </h1>
          <p>
            Your business runs on teams that need to move together. We build software for each of them,
            so work flows without handoffs, delays or chasing.
          </p>
          <div className="hero-cta">
            <LiquidButton href={DEMO_URL} target="_blank" rel="noopener noreferrer" variant="primary" dir="up-right">
              Book a free demo
            </LiquidButton>
            <LiquidButton href="#softwares" variant="secondary" dir="down">
              Explore our software
            </LiquidButton>
          </div>
          <ul className="hero-areas">
            {AREAS.map(a => <li key={a.id}><ProductLink id={a.id}>{a.label}</ProductLink></li>)}
          </ul>
        </div>

        <HeroWheel />
      </div>

      <style>{`
        .hero {
          position: relative; overflow: hidden;
          display: flex; align-items: center;
          min-height: 100vh; min-height: 100svh;
          padding: 96px 0 48px;
          background: linear-gradient(180deg, var(--surface-white), var(--bg));
        }
        .hero-dots { position: absolute; inset: 0; opacity: 0.35; pointer-events: none; }
        .hero-grid {
          position: relative; width: 100%;
          display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
          gap: 48px; align-items: center;
        }
        .hero-eyebrow {
          display: inline-block; font-family: var(--mono); font-size: 13px; font-weight: 500;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--blue);
          background: var(--blue-tint); border: 1px solid var(--blue-border);
          border-radius: var(--r-full); padding: 6px 14px; margin-bottom: 24px;
        }
        .hero h1 {
          font-size: clamp(32px, 3.8vw, 52px); font-weight: 800; line-height: 1.08;
          letter-spacing: -0.035em; color: var(--text-primary); margin: 0 0 20px;
          text-wrap: balance;
        }
        .hero h1 span { color: var(--blue); }
        .hero-copy p { font-size: 17px; line-height: 1.65; color: var(--text-secondary); max-width: 500px; margin: 0 0 32px; }
        .hero-cta { display: flex; flex-wrap: wrap; gap: 12px; }
        .hero-areas { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 22px; padding: 0; margin: 32px 0 0; }
        .hero-areas li { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: var(--text-secondary); }
        .hero-areas li::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--blue); }

        @media (max-width: 1023px) {
          .hero { min-height: 0; padding: calc(var(--safe-top) + 100px) 0 56px; }
          .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 44px; text-align: center; }
          .hero-copy { display: flex; flex-direction: column; align-items: center; }
          .hero-cta, .hero-areas { justify-content: center; }
          .hero-copy p { max-width: 560px; }
          .hero .hw-caption { text-align: left; }
        }
        @media (max-width: 600px) {
          .hero-eyebrow { font-size: 11px; margin-bottom: 18px; }
          .hero-copy p { font-size: 15px; margin-bottom: 24px; }
          .hero-cta { flex-direction: column; width: 100%; gap: 10px; }
          .hero-cta .lq { width: 100%; }
          .hero-areas { margin-top: 24px; }
        }
      `}</style>
    </section>
  );
}
