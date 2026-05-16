import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Arrow } from './Arrow';

const NAV_ITEMS = [
  { label: 'Accueil',    key: 'home',       path: '/' },
  { label: 'Services',   key: 'services',   path: '/services' },
  { label: 'Portfolio',  key: 'portfolio',  path: '/portfolio' },
  { label: 'Formations', key: 'formations', path: '/formations' },
  { label: 'Ebooks',     key: 'ebooks',     path: '/ebooks' },
  { label: 'À propos',   key: 'about',      path: '/about' },
  { label: 'Contact',    key: 'contact',    path: '/contact' },
];

export function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const active = NAV_ITEMS.find((it) =>
    it.path === '/' ? pathname === '/' : pathname.startsWith(it.path)
  )?.key || 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Close menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={scrolled || open ? 'nav-scrolled' : ''}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 70,
          transition: 'all .35s ease', padding: '14px 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 34, height: 34, background: 'var(--blanc)', color: 'var(--noir)',
              fontFamily: 'Archivo', fontWeight: 900, fontSize: 14, letterSpacing: '-0.04em',
            }}>DG</span>
            <span style={{ fontFamily: 'Archivo', fontWeight: 700, letterSpacing: '0.18em', fontSize: 12 }}>
              DG STUDIO<sup style={{ fontSize: 8, marginLeft: 2 }}>™</sup>
            </span>
          </Link>

          <nav className="desktop-only" style={{ display: 'flex', gap: 2 }}>
            {NAV_ITEMS.map((it) => (
              <Link
                key={it.key}
                to={it.path}
                style={{
                  padding: '10px 14px', fontSize: 13,
                  color: active === it.key ? 'var(--or)' : 'rgba(255,255,255,0.75)',
                  borderRadius: 999, transition: 'all .25s', position: 'relative',
                }}
                onMouseEnter={(e) => {
                  if (active !== it.key) {
                    e.currentTarget.style.color = 'var(--blanc)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== it.key) {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {it.label}
                {active === it.key && (
                  <span style={{
                    position: 'absolute', bottom: 6, left: '50%',
                    transform: 'translateX(-50%)', width: 4, height: 4,
                    borderRadius: 99, background: 'var(--or)',
                  }} />
                )}
              </Link>
            ))}
          </nav>

          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
              Démarrer un projet <Arrow className="arrow" />
            </Link>
          </div>

          <button
            className="mobile-only"
            onClick={() => setOpen((o) => !o)}
            aria-label="menu"
            aria-expanded={open}
            style={{
              width: 46, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12,
              background: open ? 'var(--or)' : 'transparent', transition: 'background .25s',
            }}
          >
            <span style={{ display: 'flex', flexDirection: 'column', gap: 5, position: 'relative', width: 20, height: 14 }}>
              <span style={{ position: 'absolute', top: 0, left: 0, width: 20, height: 2, background: open ? 'var(--noir)' : '#fff', transition: '.3s', transform: open ? 'translateY(6px) rotate(45deg)' : '' }} />
              <span style={{ position: 'absolute', top: 6, left: 0, width: 20, height: 2, background: open ? 'var(--noir)' : '#fff', transition: '.3s', opacity: open ? 0 : 1 }} />
              <span style={{ position: 'absolute', top: 12, left: 0, width: 20, height: 2, background: open ? 'var(--noir)' : '#fff', transition: '.3s', transform: open ? 'translateY(-6px) rotate(-45deg)' : '' }} />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className="mobile-only"
        style={{
          position: 'fixed', inset: 0, zIndex: 65,
          background: 'var(--noir)',
          transform: open ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform .45s cubic-bezier(.6,.05,.2,1)',
          display: 'flex', flexDirection: 'column',
          paddingTop: 74, paddingBottom: 24,
          overflow: 'auto',
          visibility: open ? 'visible' : 'hidden',
          transitionProperty: 'transform, visibility',
          transitionDuration: '.45s, 0s',
          transitionDelay: open ? '0s, 0s' : '0s, .45s',
        }}
      >
        <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none' }} />
        <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 0, position: 'relative', flex: 1 }}>
          {NAV_ITEMS.map((it, i) => (
            <Link
              key={it.key}
              to={it.path}
              style={{
                fontFamily: 'Archivo', fontWeight: 800, fontSize: 'clamp(28px, 7vw, 40px)', letterSpacing: '-0.02em',
                padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.08)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                color: active === it.key ? 'var(--or)' : 'var(--blanc)',
                transform: open ? 'translateX(0)' : 'translateX(20px)',
                opacity: open ? 1 : 0,
                transition: `transform .5s cubic-bezier(.2,.7,.2,1) ${0.1 + i * 0.05}s, opacity .5s ease ${0.1 + i * 0.05}s`,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span className="mono" style={{ color: active === it.key ? 'var(--or)' : 'rgba(255,255,255,0.35)', fontSize: 11 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {it.label}
              </span>
              <Arrow size={20} />
            </Link>
          ))}

          <div style={{
            marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.08)',
            transform: open ? 'translateY(0)' : 'translateY(20px)',
            opacity: open ? 1 : 0,
            transition: `transform .5s cubic-bezier(.2,.7,.2,1) .4s, opacity .5s ease .4s`,
          }}>
            <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '18px 24px', marginBottom: 16, display: 'flex' }}>
              Démarrer un projet <Arrow className="arrow" />
            </Link>
            <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', padding: '14px 20px', fontSize: 13, display: 'flex' }}>
              Suivre @dgstudio020202
            </a>
          </div>

          <div style={{
            marginTop: 'auto', paddingTop: 32,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            opacity: open ? 1 : 0, transition: `opacity .5s ease .5s`,
          }}>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>DG STUDIO™ · 2026</div>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>Abidjan, CI</div>
          </div>
        </div>
      </div>
    </>
  );
}
