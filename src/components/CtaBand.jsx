import { Link } from 'react-router-dom';
import { Arrow } from './Arrow';

export function CtaBand() {
  return (
    <section style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
        <div className="eyebrow" style={{ marginBottom: 22 }}>◍ Prêt à commencer ?</div>
        <h2 className="display" style={{ fontSize: 'clamp(48px,9vw,140px)', color: 'var(--blanc)', marginBottom: 32 }}>
          Faisons votre<br /><span className="serif" style={{ color: 'var(--or)' }}>plus belle image</span>.
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.7)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.5 }}>
          Brief en 24h. Premier appel offert. Une équipe créative complète au service de votre vision.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn btn-primary">Envoyer un brief <Arrow className="arrow" /></Link>
          <a href="https://wa.me/2250700123456" className="btn btn-ghost" target="_blank" rel="noreferrer">WhatsApp direct</a>
        </div>
      </div>
    </section>
  );
}
