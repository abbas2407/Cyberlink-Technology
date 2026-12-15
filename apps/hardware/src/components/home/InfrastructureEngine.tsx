import { useEffect, useRef } from 'react'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { openQuote } from '../../lib/ui'
import { asset } from '../../lib/asset'

/** Quote form category + product name each card pre-fills. */
const PRODUCTS = [
  { category: 'PROCESSORS', title: 'Intel Xeon Scalable', desc: 'Platinum and Gold series optimized for heavy computational workloads.', image: '/images/prod-cpu.jpg', quote: 'Processors and Motherboards' },
  { category: 'STORAGE SOLUTIONS', title: 'Enterprise SSDs', desc: 'High-endurance SAS and NVMe drives from Samsung, Dell, and HP.', image: '/images/prod-ssd.jpg', quote: 'Hard Drives and SSDs' },
  { category: 'NETWORKING', title: '100Gb Switches', desc: 'Ultra-low latency networking gear for high-bandwidth data centers.', image: '/images/prod-switch.png', quote: 'Other' },
  { category: 'MEMORY', title: 'DDR4/DDR5 ECC', desc: 'Error-correcting memory modules for mission-critical reliability.', image: '/images/prod-memory.jpg', quote: 'Server Memory (RAM)' },
]

function ProductCard({ p, idx }: { p: (typeof PRODUCTS)[number]; idx: number }) {
  return (
    <div className="reveal infra-card" style={{ transitionDelay: `${idx * 70}ms` }}>
      {/* Photo */}
      <div className="infra-card-image">
        <img
          src={asset(p.image)}
          alt={p.title}
          loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
        />
        {/* Subtle gradient overlay at bottom */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)', pointerEvents: 'none' }} />
      </div>

      {/* Content */}
      <div className="infra-card-content">
        <span className="infra-card-category">{p.category}</span>
        <h3 className="infra-card-title">{p.title}</h3>
        <p className="infra-card-desc">{p.desc}</p>
        <button type="button" className="infra-card-btn" onClick={() => openQuote({ category: p.quote, productName: p.title })}>
          Check Availability
        </button>
      </div>
    </div>
  )
}

export function InfrastructureEngine() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="infrastructure" aria-label="The Infrastructure Engine" className="infra-block section-y bg-soft">
      <div ref={sectionRef} className="container-x">
        <div className="mb-12">
          <SplitText as="h2" text="The Infrastructure Engine." className="h2" />
          <Reveal delay={0.1}>
            <p className="mt-3 text-ink2">Critical components for enterprise stability and scaling performance.</p>
          </Reveal>
        </div>

        <div className="product-grid grid grid-cols-4 gap-5">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.title} p={p} idx={i} />
          ))}
        </div>
      </div>

      <style>{`
        /* The card animation below is the original, unchanged. These aliases map its colours and radii to this site. */
        .infra-block {
          --surface-white: #ffffff;
          --blue: var(--brand);
          --text-primary: var(--ink);
          --text-secondary: var(--ink-2);
          --r: 16px;
          --r-xl: 24px;
          --shadow-sm: 0 2px 8px rgba(25,28,30,0.06), 0 1px 3px rgba(25,28,30,0.02);
          --mono: var(--font-mono);
          --font: var(--font-sans);
        }
        /* :where keeps these at the same specificity as the original global .reveal rules, so the card hover/transition still wins. */
        :where(.infra-block) .reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.55s cubic-bezier(0.4, 0, 0.2, 1), transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
        }
        :where(.infra-block) .reveal.visible { opacity: 1; transform: translateY(0); }
        @media (max-width: 768px) { .infra-block { --r-xl: 18px; } }

        .infra-card {
          position: relative;
          display: flex;
          flex-direction: column;
          border-radius: var(--r-xl, 16px);
          background: var(--surface-white);
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.64s cubic-bezier(0.23, 1, 0.32, 1);
          cursor: pointer;
        }

        .infra-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--blue) 0%, #1e18a0 100%);
          border-radius: inherit;
          opacity: 0;
          transform: skew(-24deg);
          clip-path: circle(0% at 50% 50%);
          transition: all 0.64s cubic-bezier(0.23, 1, 0.32, 1);
          z-index: 0;
        }

        .infra-card:hover::before {
          opacity: 1;
          transform: skew(0deg);
          clip-path: circle(140.9% at 0 0);
        }

        .infra-card:hover {
          border-color: var(--blue);
          box-shadow: 0 12px 32px rgba(56, 48, 231, 0.22);
          transform: translateY(-4px);
        }

        .infra-card-image {
          position: relative;
          height: 190px;
          overflow: hidden;
          z-index: 1;
        }

        .infra-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card:hover .infra-card-image img {
          transform: scale(1.06);
        }

        .infra-card-content {
          position: relative;
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 20px 20px 22px;
          z-index: 1;
          transition: color 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card-category {
          font-family: var(--mono);
          font-size: 14px;
          font-weight: 600;
          color: var(--blue);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 8px;
          display: block;
          transition: color 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card-title {
          font-family: var(--font);
          font-weight: 700;
          font-size: 18px;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin-bottom: 8px;
          transition: color 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card-desc {
          font-family: var(--font);
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 18px;
          transition: color 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card-btn {
          width: 100%;
          min-height: 44px;
          background: var(--surface-white);
          border: 1px solid var(--border);
          border-radius: var(--r);
          font-family: var(--font);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.64s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .infra-card:hover .infra-card-category {
          color: #c7d2fe;
        }

        .infra-card:hover .infra-card-title {
          color: #ffffff;
        }

        .infra-card:hover .infra-card-desc {
          color: rgba(255, 255, 255, 0.88);
        }

        .infra-card:hover .infra-card-btn {
          background: #ffffff;
          color: var(--blue);
          border-color: #ffffff;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
        }

        @media (max-width: 900px) {
          .product-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; }
        }
        @media (max-width: 520px) {
          .product-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
          .infra-card-image { height: 160px !important; }
          .infra-card-content { padding: 16px 16px 18px !important; }
          .infra-card-btn { min-height: 44px !important; }
        }
            `}</style>
    </section>
  )
}
