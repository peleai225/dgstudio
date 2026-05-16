export function Marquee({ items, color = 'var(--blanc)' }) {
  const seq = [...items, ...items];
  return (
    <div style={{
      borderTop: '1px solid rgba(255,255,255,0.08)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '22px 0', overflow: 'hidden', background: '#0c0c0c',
    }}>
      <div className="marquee-track">
        {seq.map((t, i) => (
          <span key={i} style={{
            padding: '0 28px',
            fontFamily: 'Archivo', fontWeight: 800, fontSize: 32, letterSpacing: '-0.02em',
            color: t === '◍' ? 'var(--or)' : color,
            opacity: t === '◍' ? 1 : 0.92,
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
