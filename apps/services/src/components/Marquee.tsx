/** `repeat` must be even; the loop scrolls half of the track, so one half has to be wider than the screen. `seconds` is the time for one full pass. */
export default function Marquee({ items, repeat = 2, seconds = 28 }: { items: string[]; repeat?: number; seconds?: number }) {
  const doubled = Array.from({ length: repeat }, () => items).flat();
  return (
    <section style={{
      background: 'var(--surface-white)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '14px 0',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Fade edges */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '80px', background: 'linear-gradient(90deg, var(--surface-white), transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '80px', background: 'linear-gradient(270deg, var(--surface-white), transparent)', zIndex: 2, pointerEvents: 'none' }} />

      <div style={{ display: 'flex', animation: `marquee ${seconds}s linear infinite`, width: 'max-content' }}>
        {doubled.map((brand, idx) => (
          <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', padding: '0 24px', whiteSpace: 'nowrap' }}>
            <span style={{
              fontFamily: 'var(--font)',
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-muted)',
            }}>
              {brand}
            </span>
            <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--border-strong)', flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </section>
  );
}
