export function PageIntro({ eyebrow, title, kicker, byline, accent = 'var(--or)' }) {
  return (
    <section style={{ position: 'relative', paddingTop: 160, paddingBottom: 60, overflow: 'hidden' }}>
      <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          gap: 48, flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 32,
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 18 }}>◍ {eyebrow}</div>
            <h1 className="display" style={{ fontSize: 'clamp(56px,11vw,180px)', color: 'var(--blanc)' }}>
              {title}
              {kicker && (
                <><br /><span className="serif" style={{ color: accent }}>{kicker}</span></>
              )}
            </h1>
          </div>
          {byline && (
            <p style={{ maxWidth: 380, color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.6 }}>{byline}</p>
          )}
        </div>
      </div>
    </section>
  );
}
