import { Link } from 'react-router-dom';
import { Arrow } from './Arrow';

export function Footer() {
  const cols = [
    { h: 'Studio',    links: [['Services', '/services'], ['Portfolio', '/portfolio'], ['À propos', '/about']] },
    { h: 'Apprendre', links: [['Formations', '/formations'], ['Ebooks', '/ebooks'], ['Espace élève', '#']] },
    { h: 'Contact',   links: [['Brief projet', '/contact'], ['WhatsApp', '#'], ['press@dgstudio.africa', '#']] },
  ];

  return (
    <footer style={{ position: 'relative', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 80, paddingBottom: 32, overflow: 'hidden' }}>
      <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 32, marginBottom: 64 }}>
          <h2 className="display" style={{ fontSize: 'clamp(64px,14vw,220px)', lineHeight: 0.85, color: 'var(--blanc)' }}>
            DG<br />STUDIO<sup style={{ fontSize: '0.25em', verticalAlign: 'super', color: 'var(--or)' }}>™</sup>
          </h2>
          <div style={{ maxWidth: 300 }}>
            <p className="serif" style={{ fontSize: 20, color: 'rgba(255,255,255,0.85)', lineHeight: 1.4, marginBottom: 16 }}>
              "Façonner une nouvelle grammaire visuelle pour le continent."
            </p>
            <Link to="/contact" className="btn btn-primary">Démarrer un projet <Arrow className="arrow" /></Link>
          </div>
        </div>

        <div
          className="footer-cols"
          style={{
            display: 'grid', gridTemplateColumns: '1.4fr repeat(3,1fr)', gap: 48,
            paddingTop: 48, paddingBottom: 48,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34, background: 'var(--blanc)', color: 'var(--noir)', fontFamily: 'Archivo', fontWeight: 900, fontSize: 14 }}>DG</span>
              <span style={{ fontFamily: 'Archivo', fontWeight: 700, letterSpacing: '0.18em', fontSize: 12 }}>DG STUDIO™</span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, maxWidth: 300 }}>
              Studio créatif afro-moderne. Photographie, vidéo, formations. Basé entre Abidjan & Dakar.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              {['IG', 'TT', 'BE', 'YT', 'LK'].map((s) => (
                <a key={s} href="#" style={{
                  width: 34, height: 34, borderRadius: 99, border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'JetBrains Mono', fontSize: 10, color: 'rgba(255,255,255,0.7)',
                }}>{s}</a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.h}>
              <div className="mono" style={{ color: 'var(--or)', marginBottom: 18 }}>◍ {c.h}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {c.links.map(([t, h]) => (
                  <li key={t}>
                    {h.startsWith('/') ? (
                      <Link to={h} style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--or)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
                      >{t}</Link>
                    ) : (
                      <a href={h} style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--or)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
                      >{t}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginTop: 24 }}>
          <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>© 2026 DG STUDIO — Tous droits réservés</div>
          <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>CGU · Mentions légales · Confidentialité</div>
        </div>
      </div>
    </footer>
  );
}
