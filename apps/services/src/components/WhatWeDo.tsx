import React, { useEffect, useRef, useState } from 'react';
import { Linked } from './ProductLinks';

const icons = {
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <line x1="2" y1="8" x2="22" y2="8"/>
      <path d="M8 21h8M12 17v4"/>
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  saas: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      <line x1="12" y1="4" x2="12" y2="20"/>
    </svg>
  ),
};

interface Card {
  icon: React.ReactNode;
  accent: string;
  accentBg: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  footer: string;
  delay: number;
}

const CARDS: Card[] = [
  {
    icon: icons.web,
    accent: 'var(--blue)',
    accentBg: 'var(--blue-tint)',
    tag: 'Web',
    title: 'Custom web apps',
    body: 'Web apps, internal business tools and SaaS dashboards, built around your workflow.',
    footer: 'React · Node.js · FastAPI',
    delay: 0,
  },
  {
    icon: icons.mobile,
    accent: 'var(--green)',
    accentBg: 'var(--green-bg)',
    tag: 'Mobile',
    title: 'Mobile apps',
    body: 'Android apps that work with your web platform, with background GPS and selfie punch where the job needs them.',
    footer: 'React Native',
    delay: 80,
  },
  {
    icon: icons.saas,
    accent: '#7c3aed',
    accentBg: '#f5f3ff',
    tag: 'SaaS',
    title: 'Multi-tenant SaaS',
    body: 'One platform for many customers, with vendor panels, company admins and role-based access from the start.',
    footer: 'FieldPrime · CyberlinkHR · AgentPro',
    delay: 160,
  },
  {
    icon: icons.code,
    accent: '#7c3aed',
    accentBg: '#f5f3ff',
    tag: 'Automation and AI',
    title: 'Automation and integrations',
    body: 'Workflow automation, API integrations and AI that writes, sorts and alerts. Ongoing maintenance included.',
    footer: 'Gemini AI',
    delay: 240,
  },
];

function CapabilityCard({ card }: { card: Card }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
        className="reveal animated-border"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: 'var(--surface-white)',
          border: `1px solid ${hovered ? card.accent + '40' : 'var(--border)'}`,
          borderRadius: 'var(--r)',
          padding: '28px 24px',
          display: 'flex', flexDirection: 'column', gap: '14px',
          position: 'relative', overflow: 'hidden',
          boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-xs)',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
          transitionDelay: `${card.delay}ms`,
          cursor: 'default',
        }}
      >
        {/* Shimmer on hover */}
        {hovered && (
          <div style={{
            position: 'absolute', top: 0, left: '-100%', right: 0, bottom: 0,
            background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.6) 50%, transparent 70%)',
            animation: 'shimmer-slide 0.8s ease-out',
            pointerEvents: 'none', zIndex: 0,
          }} />
        )}

        {/* Left accent bar */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px',
          background: card.accent,
          borderRadius: '0 2px 2px 0',
          transform: hovered ? 'scaleY(1)' : 'scaleY(0.6)',
          transition: 'transform 0.3s ease',
          transformOrigin: 'center',
        }} />

        {/* Tag */}
        <span style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '3px 10px', borderRadius: 'var(--r-full)',
          fontFamily: 'var(--mono)', fontSize: '14px', fontWeight: 500,
          background: card.accentBg, color: card.accent,
          border: `1px solid ${card.accent}30`,
          alignSelf: 'flex-start', zIndex: 1,
        }}>
          {card.tag}
        </span>

        {/* Icon box */}
        <div style={{
          width: '48px', height: '48px', borderRadius: 'var(--r)',
          background: card.accentBg,
          border: `1px solid ${card.accent}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: card.accent,
          transform: hovered ? 'scale(1.08) rotate(-3deg)' : 'scale(1)',
          transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          zIndex: 1,
        }}>
          <div style={{ width: '22px', height: '22px' }}>{card.icon}</div>
        </div>

        <h3 style={{
          fontFamily: 'var(--font)', fontWeight: 700, fontSize: '18px',
          color: 'var(--text-primary)', letterSpacing: '-0.01em', zIndex: 1,
        }}>
          {card.title}
        </h3>

        <div style={{
          fontFamily: 'var(--font)', fontSize: '14px',
          color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1, zIndex: 1,
        }}>
          {card.body}
        </div>

        <div style={{
          fontFamily: 'var(--mono)', fontSize: '14px',
          color: hovered ? card.accent : 'var(--text-dim)',
          paddingTop: '12px', borderTop: '1px solid var(--border)',
          transition: 'color 0.25s',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          zIndex: 1,
        }}>
          <span><Linked text={card.footer} /></span>
          <span style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateX(0)' : 'translateX(-6px)',
            transition: 'opacity 0.2s, transform 0.2s',
            fontSize: '14px',
          }}>→</span>
        </div>
      </div>
  );
}

export default function WhatWeDo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 90);
            });
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="what-we-do" ref={ref} style={{
      background: 'var(--surface-low)',
      padding: '96px 0',
      borderTop: '1px solid var(--border)',
      position: 'relative',
    }}>
      {/* Subtle dot grid background */}
      <div className="dot-grid" style={{
        position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ marginBottom: '52px' }}>
          <span className="section-eyebrow">// WHAT WE DO</span>
          <h2 className="section-title">What we build.</h2>
          <p className="section-body">
            Web, mobile and automation work for your business, from the team behind our four products.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gridTemplateRows: 'auto auto',
            gap: '16px',
            alignItems: 'stretch',
          }}
          className="what-grid"
        >
          {CARDS.map(card => (
            <CapabilityCard key={card.title} card={card} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #what-we-do {
            padding: 60px 0 !important;
          }
        }
        @media (max-width: 700px) {
          .what-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .what-card {
            padding: 24px 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
