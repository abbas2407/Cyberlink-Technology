import { useEffect, useRef, useState } from 'react';
import cyberlinkLogo from '../images/cyberlink-logo.png';
import { LiquidButton } from './LiquidButton';
import { Linked, siteOf } from './ProductLinks';

/* ─────────────────────────────────────────────────────────
   Hero wheel
   A slowly turning ring of our products and solutions.
   The segment at the top is highlighted and described below.
   Hovering (or tapping, or tabbing to) a segment holds the
   wheel and shows that one instead.
   ───────────────────────────────────────────────────────── */

interface Segment {
  /** Short label drawn on the ring. */
  label: string;
  title: string;
  kind: 'Product' | 'Solution';
  text: string;
  href: string;
}

// products and solutions alternate, so the two tints alternate round the ring
const SEGMENTS: Segment[] = [
  { label: 'FieldPrime', title: 'FieldPrime', kind: 'Product', text: 'GPS attendance, live route tracking, task dispatch and payroll.', href: siteOf('fieldprime') },
  { label: 'Web apps', title: 'Custom web apps', kind: 'Solution', text: 'Web apps, internal tools and dashboards built around your workflow.', href: '#what-we-do' },
  { label: 'CyberlinkHR', title: 'CyberlinkHR', kind: 'Product', text: 'Multi-tenant HRMS with attendance, payroll and statutory forms.', href: siteOf('cyberlinkhr') },
  { label: 'Mobile apps', title: 'Mobile apps', kind: 'Solution', text: 'Android apps that work with your web platform.', href: '#what-we-do' },
  { label: 'AgentPro', title: 'AgentPro', kind: 'Product', text: 'Finds leads, writes emails, follows up and sorts the replies.', href: siteOf('agentpro') },
  { label: 'SaaS', title: 'Multi-tenant SaaS', kind: 'Solution', text: 'One platform for many customers, with role-based access.', href: '#what-we-do' },
  { label: 'HotelWifi', title: 'HotelWifi', kind: 'Product', text: 'Guest WiFi platform for hotels.', href: siteOf('hotelwifi') },
  { label: 'Automation', title: 'Automation and AI', kind: 'Solution', text: 'Workflow automation, API integrations and AI that sorts and alerts.', href: '#what-we-do' },
];

const N = SEGMENTS.length;
const STEP = 360 / N;
const C = 300;
const R_IN = 138;
const R_OUT = 270;
const R_TEXT = 205;
/** Degrees per second. */
const SPEED = 9;

const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};

function sector(a0: number, a1: number) {
  const [x0, y0] = point(R_OUT, a0);
  const [x1, y1] = point(R_OUT, a1);
  const [x2, y2] = point(R_IN, a1);
  const [x3, y3] = point(R_IN, a0);
  return `M${x0} ${y0}A${R_OUT} ${R_OUT} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${R_IN} ${R_IN} 0 0 0 ${x3} ${y3}Z`;
}

/** Keep a label readable: turn it over while it is in the lower half. */
function labelTransform(i: number, rot: number) {
  const mid = -90 + i * STEP;
  const [x, y] = point(R_TEXT, mid);
  const below = Math.sin(((mid + rot) * Math.PI) / 180) > 0.05;
  return `translate(${x} ${y}) rotate(${mid + 90 + (below ? 180 : 0)})`;
}

export default function HeroWheel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<SVGGElement>(null);
  const labelRefs = useRef<(SVGTextElement | null)[]>([]);
  const rot = useRef(0);
  const holdUntil = useRef(0);

  const [atTop, setAtTop] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const pickedRef = useRef<number | null>(null);
  pickedRef.current = picked;

  const active = picked ?? atTop;
  const current = SEGMENTS[active];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    let last = 0;
    let top = 0;
    const frame = (ts: number) => {
      const dt = last ? Math.min((ts - last) / 1000, 0.05) : 0;
      last = ts;
      if (pickedRef.current === null && ts > holdUntil.current) {
        rot.current = (rot.current + dt * SPEED) % 360;
        spinRef.current?.setAttribute('transform', `rotate(${rot.current} ${C} ${C})`);
        labelRefs.current.forEach((el, i) => el?.setAttribute('transform', labelTransform(i, rot.current)));
        const next = (N - Math.round(rot.current / STEP)) % N;
        if (next !== top) {
          top = next;
          setAtTop(next);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    // no work while the wheel is off screen
    const io = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (en.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // a tap keeps its segment for a few seconds, then the wheel carries on
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  /** A product already on show opens its website on the next click. */
  const wasShown = useRef(false);
  const openSite = (s: Segment) => {
    if (s.kind === 'Product') window.open(s.href, '_blank', 'noopener,noreferrer');
  };
  const tap = (i: number) => {
    setPicked(i);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPicked(null), 7000);
  };

  return (
    <div className="hw" ref={rootRef}>
      <div
        className="hw-wheel"
        onPointerLeave={e => { if (e.pointerType === 'mouse') setPicked(null); }}
      >
        <svg viewBox="0 0 600 600" className="hw-svg" role="group" aria-label="Our software products and solutions">
          <circle className="hw-orbit" cx={C} cy={C} r={292} />
          <g ref={spinRef}>
            {SEGMENTS.map((s, i) => {
              const mid = -90 + i * STEP;
              const [dx, dy] = point(R_OUT + 22, mid - STEP / 2);
              return (
                <g key={s.label}>
                  <g
                    className={`hw-seg hw-${s.kind.toLowerCase()}${active === i ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${s.title}. ${s.text}`}
                    aria-pressed={active === i}
                    onPointerEnter={e => { if (e.pointerType === 'mouse') { window.clearTimeout(timer.current); setPicked(i); } }}
                    onPointerDown={() => { wasShown.current = pickedRef.current === i; }}
                    onClick={() => { if (wasShown.current) openSite(s); tap(i); }}
                    onFocus={() => { window.clearTimeout(timer.current); setPicked(i); }}
                    onBlur={() => setPicked(null)}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (picked === i) openSite(s); setPicked(i); } }}
                  >
                    <path d={sector(mid - STEP / 2 + 1.2, mid + STEP / 2 - 1.2)} />
                    <text
                      ref={el => { labelRefs.current[i] = el; }}
                      transform={labelTransform(i, rot.current)}
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {s.label}
                    </text>
                  </g>
                  <circle className="hw-dot" cx={dx} cy={dy} r={4} />
                </g>
              );
            })}
          </g>
          <circle className="hw-ring" cx={C} cy={C} r={126} />
        </svg>

        <div className="hw-core" aria-hidden="true">
          <img src={cyberlinkLogo} alt="" />
          <span className="hw-core-sub">Software</span>
          <span className="hw-core-active" key={active}>{current.title}</span>
        </div>
      </div>

      <div className="hw-caption">
        <div className="hw-caption-body" key={active}>
          <span className="hw-kind">{current.kind}</span>
          <p><strong><Linked text={current.title} />.</strong> <Linked text={current.text} /></p>
        </div>
        <LiquidButton
          href={current.href}
          {...(current.kind === 'Product' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          variant="secondary"
          size="sm"
          dir={current.kind === 'Product' ? 'up-right' : 'down'}
        >
          {current.kind === 'Product' ? 'Visit website' : 'What we do'}
        </LiquidButton>
      </div>

      <style>{`
        .hw { display: flex; flex-direction: column; align-items: center; gap: 18px; width: 100%; }
        .hw-wheel { position: relative; width: min(100%, 540px, max(360px, 100svh - 260px)); aspect-ratio: 1; }
        .hw-svg { display: block; width: 100%; height: 100%; overflow: visible; }
        .hw-orbit { fill: none; stroke: var(--blue-border); stroke-width: 1; stroke-dasharray: 3 7; }
        .hw-ring { fill: none; stroke: var(--blue-border); stroke-width: 1; }
        .hw-dot { fill: var(--blue); opacity: 0.45; }

        .hw-seg { cursor: pointer; outline: none; transform-origin: 300px 300px; transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1); }
        .hw-seg path { fill: var(--surface-white); stroke: var(--blue-border); stroke-width: 1.5; transition: fill 0.35s ease, stroke 0.35s ease; }
        .hw-seg.hw-product path { fill: var(--blue-tint); }
        .hw-seg text { fill: var(--text-primary); font-family: var(--font); font-size: 18px; font-weight: 600; letter-spacing: -0.01em; transition: fill 0.35s ease; pointer-events: none; }
        .hw-seg.is-active { transform: scale(1.045); }
        .hw-seg.is-active path { fill: var(--blue); stroke: var(--blue); }
        .hw-seg.is-active text { fill: #fff; }
        .hw-seg:focus-visible path { stroke: var(--text-primary); stroke-width: 3; }

        .hw-core {
          position: absolute; left: 50%; top: 50%; translate: -50% -50%;
          width: 39%; aspect-ratio: 1; border-radius: 50%;
          display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
          background: var(--surface-white); border: 1px solid var(--border); box-shadow: var(--shadow-lg);
          pointer-events: none; padding: 10px;
        }
        .hw-core img { width: 68%; height: auto; }
        .hw-core-sub { font-family: var(--mono); font-size: 11px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: var(--text-muted); margin-top: 4px; }
        .hw-core-active { font-size: 15px; font-weight: 700; line-height: 1.2; color: var(--blue); margin-top: 12px; animation: hw-in 0.4s ease; }

        .hw-caption {
          display: flex; align-items: center; gap: 16px; width: 100%; max-width: 520px; min-height: 86px;
          background: var(--surface-white); border: 1px solid var(--border); border-radius: var(--r);
          box-shadow: var(--shadow-sm); padding: 14px 16px;
        }
        .hw-caption-body { flex: 1; min-width: 0; animation: hw-in 0.4s ease; }
        .hw-kind { display: block; font-family: var(--mono); font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 2px; }
        .hw-caption p { font-size: 14px; line-height: 1.5; color: var(--text-secondary); margin: 0; }
        .hw-caption strong { color: var(--text-primary); }
        .hw-caption .lq { flex-shrink: 0; }

        @keyframes hw-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

        @media (max-width: 1023px) {
          .hw-wheel { width: min(100%, 500px); }
        }
        @media (max-width: 600px) {
          .hw-wheel { width: min(94%, 400px); }
          .hw-seg text { font-size: 23px; }
          .hw-core img { width: 74%; }
          .hw-core-sub { font-size: 9px; letter-spacing: 0.16em; }
          .hw-core-active { font-size: 12px; margin-top: 6px; }
          .hw-caption { flex-direction: column; align-items: flex-start; gap: 10px; min-height: 148px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hw-seg { transition: none; }
          .hw-core-active, .hw-caption-body { animation: none; }
        }
      `}</style>
    </div>
  );
}
