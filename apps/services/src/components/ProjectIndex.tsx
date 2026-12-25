import { BASE } from '../data/links';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PRODUCTS, type SoftwareProduct } from '../data/software';
import { LiquidButton } from './LiquidButton';
import { Linked } from './ProductLinks';

/* ─────────────────────────────────────────────────────────
   Scroll project index
   A pinned stage. Product names start stacked in the centre, all black.
   Scrolling sends them to the right edge, shrinking and turning grey,
   while the product visual rises in from the left. The name that reaches
   the middle goes black again and its caption fades in beside the visual.
   Everything is driven by one number (scroll progress), written straight
   to element styles, so React never re-renders while scrolling.
   ───────────────────────────────────────────────────────── */

const N = PRODUCTS.length;
const NAV_H = 62;
/** Scroll distance of one step, in viewport heights. */
const STEP = 0.85;
/** Extra steps the last product is held before the page moves on. */
const HOLD = 0.5;

const IMAGES: Record<string, string> = {
  fieldprime: `${BASE}/images/sw-fieldprime.jpg`,
  hotelwifi: `${BASE}/images/sw-hotelwifi.jpg`,
  cyberlinkhr: `${BASE}/images/sw-cyberlinkhr.jpg`,
  agentpro: `${BASE}/images/sw-agentpro.jpg`,
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const BLACK = [25, 28, 30];
const GREY = [159, 160, 176];
const mix = (g: number) => `rgb(${BLACK.map((c, i) => Math.round(lerp(c, GREY[i], g))).join(',')})`;

const demoUrl = (p: SoftwareProduct) =>
  `https://wa.me/919391440440?text=${encodeURIComponent(
    `Hello! I visited your Cyberlink website and would like to request a live demo of ${p.name}.`,
  )}`;

function Visual({ p }: { p: SoftwareProduct }) {
  return (
    <a className="pi-frame" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.name} website`}>
      <img src={IMAGES[p.id]} alt={`${p.name} product preview`} loading="lazy" decoding="async" draggable={false} />
    </a>
  );
}

function Caption({ p, i }: { p: SoftwareProduct; i: number }) {
  return (
    <>
      <span className="pi-eyebrow">{String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')} · {p.builtFor}</span>
      <h3 className="pi-tagline"><Linked text={p.tagline} /></h3>
      <p className="pi-desc"><Linked text={p.description} /></p>
      <a className="pi-site" href={p.href} target="_blank" rel="noopener noreferrer">
        Visit {new URL(p.href).host} <span aria-hidden="true">↗</span>
      </a>
      <div className="pi-cta">
        <LiquidButton href={demoUrl(p)} target="_blank" rel="noopener noreferrer" variant="primary" size="sm" dir="up-right">Request a demo</LiquidButton>
        <LiquidButton href={BASE + p.showcasePath} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm">View showcase</LiquidButton>
      </div>
    </>
  );
}

/** Plain stacked list: used when the visitor prefers reduced motion. */
function StaticIndex() {
  return (
    <div className="pi-static">
      {PRODUCTS.map((p, i) => (
        <article key={p.id} className="pi-static-item">
          <h3 className="pi-static-name"><a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
          <Visual p={p} />
          <div className="pi-static-cap"><Caption p={p} i={i} /></div>
        </article>
      ))}
    </div>
  );
}

function ScrollIndex() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const nameEls = useRef<(HTMLAnchorElement | null)[]>([]);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const capEls = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(-1);

  const g = useRef({ W: 0, H: 0, unit: 0, F: 0, nameW: [] as number[], nameH: 0, mobile: false, mw: 0, mh: 0, capTop: 0, ready: false });
  const run = useRef({ target: 0, cur: 0, raf: 0, active: -1 });

  /** Write one frame for scroll progress `p` (in steps, 0 … N + HOLD). */
  const paint = useCallback((p: number) => {
    const { W, H, F, nameW, nameH, mobile, mw, mh } = g.current;
    if (!W) return;
    const u = clamp(p, 0, N + HOLD);
    const e = ease(clamp(u));
    const f = clamp(u - 1, 0, N - 1);
    const introShow = smooth(0.2, 0.95, u);

    const padR = mobile ? 20 : Math.max(32, W * 0.05);
    const anchorY = mobile ? NAV_H + 70 : NAV_H + (H - NAV_H) / 2;
    const rowH = F * (mobile ? 0.66 : 0.46);
    const extra = F * (mobile ? 0.16 : 0.12);
    const sA = mobile ? 0.62 : 0.44;
    const sI = mobile ? 0.4 : 0.27;
    const introRow = F * 0.98;
    const introAnchor = mobile ? NAV_H + (H - NAV_H) / 2 : NAV_H + (H - NAV_H) / 2;

    for (let i = 0; i < N; i++) {
      const dist = i - f;
      const ad = Math.abs(dist);
      const w = 1 - smooth(0, 1, ad);

      const cyIntro = introAnchor + (i - (N - 1) / 2) * introRow;
      const dy = Math.sign(dist) * (ad * rowH + Math.min(ad, 1) * extra);
      const cyIdx = anchorY + dy;
      const sIdx = lerp(sI, sA, w);
      const s = lerp(1, sIdx, e);
      const cy = lerp(cyIntro, cyIdx, e);
      const cx = lerp(W / 2, W - padR - (nameW[i] * s) / 2, e);
      // grey dips in on the way out, the name at the middle comes back to black
      const grey = clamp(smooth(0, 0.55, e) - smooth(0.55, 1, e) * w);
      const op = lerp(1, clamp(1.2 - ad * 0.3), e);

      const el = nameEls.current[i];
      if (el) {
        el.style.transform = `translate3d(${(cx - nameW[i] / 2).toFixed(1)}px, ${(cy - nameH / 2).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
        el.style.color = mix(grey);
        el.style.opacity = op.toFixed(3);
      }

      // visual rises from the left, then leaves upward
      const r = smooth(0, 1, 1 - clamp(ad)) * introShow;
      const card = cardEls.current[i];
      if (card) {
        const x = -(1 - r) * mw * 0.38;
        const y = (dist >= 0 ? 1 : -1) * (1 - r) * mh * (dist >= 0 ? 0.6 : 0.45);
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(0.9 + 0.1 * r).toFixed(4)})`;
        card.style.opacity = r.toFixed(3);
        // an unseen card must not catch clicks meant for the caption under it
        card.style.visibility = r > 0.01 ? 'visible' : 'hidden';
        card.style.pointerEvents = r > 0.9 ? 'auto' : 'none';
      }
      const cap = capEls.current[i];
      if (cap) {
        const c = smooth(0.62, 1, r);
        cap.style.opacity = c.toFixed(3);
        cap.style.transform = `translate3d(0, ${((1 - c) * 22).toFixed(1)}px, 0)`;
        cap.style.pointerEvents = c > 0.9 ? 'auto' : 'none';
        cap.style.visibility = c > 0.01 ? 'visible' : 'hidden';
      }
    }

    const a = u > 0.75 ? Math.round(f) : -1;
    if (a !== run.current.active) {
      run.current.active = a;
      setActive(a);
    }
  }, []);

  /** Measure the stage and size the scroll track. */
  const measure = useCallback(() => {
    const stage = stageRef.current, wrap = wrapRef.current, left = leftRef.current, names = namesRef.current;
    if (!stage || !wrap || !left || !names) return;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const mobile = W < 700;
    const F = mobile ? Math.min(W * 0.125, 60) : Math.min(W * 0.092, (H - NAV_H) * 0.16, 150);
    names.style.fontSize = `${F}px`;
    const nameW = nameEls.current.map(el => (el ? el.offsetWidth : 0));
    const nameH = nameEls.current[0]?.offsetHeight ?? F;

    const padL = mobile ? 20 : Math.max(32, W * 0.05);
    const mw = mobile ? W - 40 : Math.min(W * 0.44, 600);
    const mh = mw * (mobile ? 0.56 : 0.6);
    const capH = Math.max(...capEls.current.map(el => (el ? el.offsetHeight : 0)), 120);
    let top: number;
    if (mobile) {
      top = NAV_H + 70 + F * (0.66 * 1.5 + 0.16) + 30;
    } else {
      const group = mh + 22 + capH;
      top = NAV_H + Math.max(8, (H - NAV_H - group) / 2);
    }
    left.style.left = `${padL}px`;
    left.style.top = `${top}px`;
    left.style.width = `${mw}px`;
    left.style.height = `${mh}px`;
    cardEls.current.forEach(el => { if (el) el.style.height = `${mh}px`; });
    capEls.current.forEach(el => { if (el) el.style.top = `${mh + (mobile ? 14 : 22)}px`; });

    const unit = H * STEP;
    wrap.style.height = `${H + (N - 1 + 1 + HOLD) * unit}px`;
    g.current = { W, H, unit, F, nameW, nameH, mobile, mw, mh, capTop: top, ready: true };
  }, []);

  const progress = useCallback(() => {
    const wrap = wrapRef.current;
    const { unit } = g.current;
    if (!wrap || !unit) return 0;
    return (-wrap.getBoundingClientRect().top) / unit;
  }, []);

  /** Ease towards the scroll position for a softer feel. */
  const tick = useCallback(() => {
    const r = run.current;
    r.target = progress();
    const d = r.target - r.cur;
    r.cur = Math.abs(d) < 0.0006 ? r.target : r.cur + d * 0.2;
    paint(r.cur);
    r.raf = r.cur === r.target ? 0 : requestAnimationFrame(tick);
  }, [paint, progress]);

  const kick = useCallback(() => {
    if (!run.current.raf) run.current.raf = requestAnimationFrame(tick);
  }, [tick]);

  useLayoutEffect(() => {
    measure();
    run.current.cur = run.current.target = progress();
    paint(run.current.cur);
    const stage = stageRef.current;
    const ro = new ResizeObserver(() => { measure(); run.current.cur = run.current.target = progress(); paint(run.current.cur); });
    if (stage) ro.observe(stage);
    document.fonts?.ready.then(() => { measure(); paint(run.current.cur); });
    return () => ro.disconnect();
  }, [measure, paint, progress]);

  useEffect(() => {
    // only listen while the track is anywhere near the screen
    const wrap = wrapRef.current;
    if (!wrap) return;
    let near = false;
    const onScroll = () => kick();
    const io = new IntersectionObserver(([en]) => {
      const now = en.isIntersecting;
      if (now && !near) { window.addEventListener('scroll', onScroll, { passive: true }); kick(); }
      if (!now && near) { window.removeEventListener('scroll', onScroll); kick(); }
      near = now;
    }, { rootMargin: '200px 0px 200px 0px' });
    io.observe(wrap);
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(run.current.raf); run.current.raf = 0; };
  }, [kick]);

  // keep hidden captions out of the tab order
  useEffect(() => {
    capEls.current.forEach((el, i) => { if (el) el.inert = i !== active; });
  }, [active]);

  return (
    <div className="pi-wrap" ref={wrapRef}>
      <div className="pi-stage" ref={stageRef} aria-label="Our software products">
        <div className="pi-names" ref={namesRef}>
          {PRODUCTS.map((p, i) => (
            <a
              key={p.id}
              ref={el => { nameEls.current[i] = el; }}
              className="pi-name"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.name}<sup>{String(i + 1).padStart(2, '0')}</sup>
            </a>
          ))}
        </div>

        <div className="pi-left" ref={leftRef}>
          {PRODUCTS.map((p, i) => (
            <div key={p.id}>
              <div className="pi-card" ref={el => { cardEls.current[i] = el; }}><Visual p={p} /></div>
              <div className="pi-cap" ref={el => { capEls.current[i] = el; }} aria-hidden={active !== i}>
                <Caption p={p} i={i} />
              </div>
            </div>
          ))}
        </div>

        <div className="pi-hint" aria-hidden="true">Scroll</div>
      </div>
    </div>
  );
}

export default function ProjectIndex() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <>
      {reduced ? <StaticIndex /> : <ScrollIndex />}
      <style>{`
        .pi-wrap { position: relative; }
        .pi-stage {
          position: sticky; top: 0; height: 100vh; height: 100svh;
          overflow: hidden; contain: layout paint;
        }
        .pi-names { position: absolute; inset: 0; font-family: var(--font); pointer-events: none; }
        .pi-name {
          position: absolute; left: 0; top: 0;
          margin: 0; padding: 0; border: 0; background: none;
          font: inherit; font-weight: 700; line-height: 1; letter-spacing: -0.045em;
          white-space: nowrap; color: var(--text-primary); text-decoration: none;
          cursor: pointer; pointer-events: auto;
          transform-origin: 50% 50%; will-change: transform, opacity, color;
        }
        .pi-name sup {
          font-family: var(--mono); font-size: 0.13em; font-weight: 600; letter-spacing: 0.06em;
          vertical-align: top; position: relative; top: 0.2em; margin-left: 0.5em; opacity: 0.7;
        }
        .pi-name:focus-visible { outline: 3px solid var(--blue); outline-offset: 6px; border-radius: 8px; }

        .pi-left { position: absolute; }
        .pi-card { position: absolute; left: 0; top: 0; width: 100%; will-change: transform, opacity; }
        .pi-frame {
          width: 100%; height: 100%; display: flex; flex-direction: column;
          background: var(--surface-white); border: 1px solid var(--border);
          border-radius: 18px; overflow: hidden; box-shadow: var(--shadow-lg);
        }
        a.pi-frame { cursor: pointer; }
        .pi-static-name a { color: inherit; text-decoration: none; }
        .pi-frame img { flex: 1; min-height: 0; width: 100%; object-fit: cover; object-position: top left; display: block; }

        .pi-cap {
          position: absolute; left: 0; width: 100%; will-change: transform, opacity; visibility: hidden; opacity: 0;
        }
        .pi-eyebrow { display: block; font-family: var(--mono); font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }
        .pi-tagline { font-family: var(--font); font-size: 20px; font-weight: 700; letter-spacing: -0.02em; color: var(--text-primary); margin: 0 0 8px; }
        .pi-desc { font-size: 14px; line-height: 1.6; color: var(--text-secondary); margin: 0 0 12px; max-width: 56ch; }
        .pi-site { display: inline-block; font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--blue); text-decoration: none; padding: 4px 0; margin-bottom: 10px; }
        .pi-site:hover { text-decoration: underline; text-underline-offset: 3px; }
        .pi-cta { display: flex; flex-wrap: wrap; gap: 10px; }

        .pi-hint {
          position: absolute; left: 50%; bottom: 18px; translate: -50% 0;
          font-family: var(--mono); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-dim);
        }

        @media (max-width: 699px) {
          .pi-tagline { font-size: 16px; margin-bottom: 6px; }
          .pi-desc {
            font-size: 13px; line-height: 1.5; margin-bottom: 10px;
            display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
          }
          .pi-eyebrow { font-size: 11px; margin-bottom: 6px; }
          .pi-frame { border-radius: 14px; }
          .pi-hint { display: none; }
          .pi-site { font-size: 12px; margin-bottom: 6px; }
        }

        /* reduced motion: a plain list */
        .pi-static { display: grid; gap: 56px; padding: 0 var(--gutter); max-width: var(--container); margin: 0 auto; }
        .pi-static-item { display: grid; gap: 20px; grid-template-columns: 1fr; }
        .pi-static-name { font-size: clamp(32px, 7vw, 56px); font-weight: 700; letter-spacing: -0.04em; color: var(--text-primary); margin: 0; }
        .pi-static .pi-frame { aspect-ratio: 16 / 10; height: auto; }
        @media (min-width: 900px) {
          .pi-static-item { grid-template-columns: 1.1fr 1fr; align-items: center; }
          .pi-static-name { grid-column: 1 / -1; }
        }
      `}</style>
    </>
  );
}
