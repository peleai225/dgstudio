import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { IMG } from '../lib/images';
import { Arrow } from '../components/Arrow';
import { DgImage } from '../components/DgImage';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';
import { CtaBand } from '../components/CtaBand';

const BOOKS = [
  { n: '01', t: 'Lumière Africaine', st: 'Manuel de photographie tropicale', p: '6 000', pages: 78, img: IMG.ebook1, abs: 'Comprendre, dompter et sublimer la lumière équatoriale. 12 schémas annotés, 30 visuels de référence.', chap: ['Lire la lumière du soleil', 'La peau noire en photo', 'Studio low-cost en plein soleil', 'Heures dorées et bleues', 'Études de cas'] },
  { n: '02', t: 'Couleurs & Peau', st: 'Étalonnage et carnations', p: '9 000', pages: 64, img: IMG.ebook2, abs: 'Étalonner avec respect, fidélité et beauté. Méthode signature DG Studio en 14 LUTs personnalisées.', chap: ['Théorie des carnations', 'Workflow Lightroom', 'Color grading Resolve', '14 LUTs DG Studio', 'Avant / après'] },
  { n: '03', t: 'Composer un clip', st: "De l'idée au cut final", p: '12 000', pages: 120, img: IMG.ebook3, abs: "Tout ce qu'il faut pour réaliser un clip musical professionnel — écriture, tournage, montage, distribution.", chap: ['Lecture musicale', 'Pré-production', 'Tournage cinéma', 'Montage rythmique', 'Étalonnage musical', 'Distribution'] },
  { n: '04', t: 'Brand Building', st: 'Construire une marque visuelle', p: '8 000', pages: 92, img: IMG.p9, abs: 'Méthodologie pour bâtir une identité visuelle exportable, durable, signée.' },
  { n: '05', t: 'Studio Setup', st: 'Monter son premier studio', p: '4 500', pages: 48, img: IMG.gear2, abs: 'Équipement, espace, workflow. Le guide pratique pour démarrer sans gaspiller.' },
  { n: '06', t: 'Le portrait éditorial', st: 'Méthode signature', p: '7 000', pages: 84, img: IMG.heroAlt, abs: 'Approche complète du portrait éditorial : lumière, direction, retouche, narration.' },
];

export default function Ebooks() {
  useReveal();
  const [active, setActive] = useState(BOOKS[0]);

  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="Ebooks — Téléchargement immédiat"
        title="Livres"
        kicker="numériques"
        byline="6 manuels pratiques pour photographes, vidéastes et directeurs artistiques. Paiement mobile, livraison instantanée, mises à jour à vie."
        accent="var(--terre)"
      />

      <section style={{ padding: '40px 0 80px' }}>
        <div className="container">
          <div className="reveal ft-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ boxShadow: '30px 30px 0 0 var(--or), 60px 60px 80px rgba(0,0,0,0.5)' }}>
                <DgImage src={active.img} aspect="3/4" label={`PDF · ${active.pages}p`} />
              </div>
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.1)', transform: 'translate(8px,8px)', pointerEvents: 'none' }} />
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--or)', marginBottom: 14 }}>◍ En vedette · Ebook /{active.n}</div>
              <h2 className="display" style={{ fontSize: 'clamp(40px,6vw,80px)', marginBottom: 16, lineHeight: 0.95 }}>{active.t}</h2>
              <div className="serif" style={{ fontSize: 22, color: 'rgba(255,255,255,0.7)', marginBottom: 28 }}>{active.st}</div>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 28, maxWidth: 480 }}>{active.abs}</p>
              {active.chap && (
                <>
                  <div className="mono" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 14 }}>Sommaire</div>
                  <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 32 }}>
                    {active.chap.map((c, i) => (
                      <li key={i} style={{ display: 'flex', gap: 14, fontSize: 14, color: 'rgba(255,255,255,0.75)', paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        <span className="mono" style={{ color: 'var(--or)', minWidth: 30 }}>{String(i + 1).padStart(2, '0')}</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                <span><span className="display-tight" style={{ fontSize: 42, color: 'var(--or)' }}>{active.p}</span> <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>FCFA</span></span>
                <button className="btn btn-primary">Acheter & télécharger <Arrow className="arrow" /></button>
                <span className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>Accès à vie · MAJ gratuites</span>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media (max-width:900px){.ft-grid{grid-template-columns:1fr !important; gap:32px !important}}`}</style>
      </section>

      <section style={{ padding: '40px 0 80px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Bibliothèque · 06 titres</div>
              <h2 className="display">La<br /><span className="serif" style={{ color: 'var(--terre)' }}>collection</span></h2>
            </div>
            <p className="sub">Cliquez sur un titre pour voir l&apos;aperçu en haut de page.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }} className="lib-grid">
            {BOOKS.map((b) => (
              <button key={b.n} onClick={() => { setActive(b); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`reveal hover-tilt${active.n === b.n ? ' active' : ''}`} style={{
                  textAlign: 'left', padding: 0, border: '1px solid',
                  borderColor: active.n === b.n ? 'var(--or)' : 'rgba(255,255,255,0.08)',
                  background: '#0c0c0c', display: 'flex', flexDirection: 'column',
                }}>
                <div style={{ padding: 14 }}>
                  <DgImage src={b.img} aspect="3/4" tag={`PDF · ${b.pages}p`} />
                </div>
                <div style={{ padding: '0 18px 20px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>/{b.n} · Ebook</div>
                  <h3 className="display-tight" style={{ fontSize: 20, color: 'var(--blanc)', lineHeight: 1.15 }}>{b.t}</h3>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', flex: 1 }}>{b.st}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 12, marginTop: 4 }}>
                    <span><span className="display-tight" style={{ fontSize: 18, color: 'var(--or)' }}>{b.p}</span> <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>FCFA</span></span>
                    <span className="mono" style={{ color: active.n === b.n ? 'var(--or)' : 'rgba(255,255,255,0.5)' }}>{active.n === b.n ? 'Affiché ◍' : 'Voir →'}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <style>{`@media (max-width:900px){.lib-grid{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.lib-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      <section style={{ padding: '80px 0', background: '#080808', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container">
          <div className="reveal pay-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Paiement & sécurité</div>
              <h3 className="display" style={{ fontSize: 'clamp(36px,5vw,64px)', marginBottom: 24 }}>Tous les<br /><span className="serif" style={{ color: 'var(--or)' }}>moyens locaux</span></h3>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, maxWidth: 440 }}>
                Paiement mobile money, carte bancaire ou virement. Téléchargement immédiat. Chaque PDF est filigrané à votre nom — sécurisé, propre, légal.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
              {[
                { n: 'Orange Money', c: 'OM' },
                { n: 'MTN Money', c: 'MTN' },
                { n: 'Wave', c: 'WV' },
                { n: 'CinetPay', c: 'CP' },
                { n: 'Visa / MC', c: 'V/M' },
                { n: 'Virement', c: 'VIR' },
              ].map((p) => (
                <div key={p.n} style={{ padding: '24px 16px', border: '1px solid rgba(255,255,255,0.08)', background: 'var(--noir)', textAlign: 'center' }}>
                  <div className="display-tight" style={{ fontSize: 24, color: 'var(--or)' }}>{p.c}</div>
                  <div className="mono" style={{ color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>{p.n}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media (max-width:760px){.pay-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      <CtaBand />
      <Footer />
    </>
  );
}
