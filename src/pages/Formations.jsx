import { useState, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import { IMG } from '../lib/images';
import { Arrow } from '../components/Arrow';
import { DgImage } from '../components/DgImage';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';
import { CtaBand } from '../components/CtaBand';

const FORMATIONS = [
  { n: '01', t: 'Lumière naturelle — Portrait', l: 'Débutant', d: '6h · 12 vidéos', p: '24 000', img: IMG.team1, format: 'Vidéo', abs: 'Maîtrisez la lumière du soleil pour des portraits qui subliment les peaux noires.', prog: ['Comprendre la lumière dorée', 'La règle des tiers en portrait', 'Pose et direction du modèle', 'Réglages boîtier · 4 exercices pratiques'] },
  { n: '02', t: 'Bootcamp Vidéo Cinéma', l: 'Intermédiaire', d: '4 sem · Live', p: '95 000', img: IMG.studio1, format: 'Live', abs: 'De l\'écriture au cut final. Quatre semaines pour livrer votre premier film professionnel.', prog: ['Écriture & storyboard', 'Tournage cinéma (cadrage, lumière, son)', 'Montage Premiere/Resolve', 'Étalonnage signature DG', 'Distribution & droits'] },
  { n: '03', t: 'DA afro-moderne', l: 'Avancé', d: '8 sem · Live + Mentorat', p: '180 000', img: IMG.team2, format: 'Live', abs: 'Construire une identité visuelle reconnaissable, signature, exportable.', prog: ['Recherche & moodboarding', 'Construire une palette', 'Direction de marque', 'Édition continue', 'Présenter et vendre une DA'] },
  { n: '04', t: 'Retouche peau & color grading', l: 'Intermédiaire', d: '8h', p: '35 000', img: IMG.gear1, format: 'Vidéo', abs: 'Retoucher les peaux noires avec respect, fidélité, beauté. Méthode dodge & burn signature.', prog: ['Lightroom essentiel', 'Photoshop dodge & burn', 'Color grading photo', 'Workflow batch'] },
  { n: '05', t: 'Photo de mode — Studio', l: 'Avancé', d: '3 jours · Présentiel', p: '250 000', img: IMG.mode1, format: 'Présentiel', abs: '3 jours intensifs à Abidjan. Shooting mode complet avec modèle, MUA et styliste.', prog: ['Préparation shooting mode', 'Lumière studio (3 schémas)', 'Direction modèle', 'Retouche couture', 'Présentation portfolio'] },
  { n: '06', t: 'Stratégie réseaux pour créatifs', l: 'Débutant', d: '4h', p: '15 000', img: IMG.p3, format: 'Vidéo', abs: 'Construire une présence Instagram qui convertit, sans s\'épuiser.', prog: ['Positionnement éditorial', 'Planning 30 jours', 'Contenu evergreen', 'CTA & funnels'] },
  { n: '07', t: 'Clip musical — De A à Z', l: 'Avancé', d: '6 sem · Live', p: '220 000', img: IMG.p4, format: 'Live', abs: 'Réaliser un clip musical professionnel, du brief artiste à la promotion.', prog: ['Lecture musicale & écriture', 'Repérages & casting', 'Tournage clip', 'Montage rythmique', 'Étalonnage musical', 'Distribution YouTube/TikTok'] },
  { n: '08', t: 'Ebook — Lumière Africaine', l: 'Tous niveaux', d: '78 pages', p: '6 000', img: IMG.ebook1, format: 'Ebook', abs: 'Manuel pratique de photographie tropicale. PDF haute résolution, sécurisé.', prog: ['Comprendre la lumière équatoriale', 'La peau noire en photo', '12 schémas lumière annotés', 'Studies de cas'] },
];

function FormationDetail({ f, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(5,5,5,0.92)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, backdropFilter: 'blur(10px)', overflow: 'auto' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1100, width: '100%', background: 'var(--noir)', border: '1px solid rgba(255,255,255,0.1)', display: 'grid', gridTemplateColumns: '1fr 1.1fr', overflow: 'hidden', maxHeight: '92vh' }} className="fd-grid">
        <DgImage src={f.img} aspect="3/4" lighten={true} style={{ height: '100%' }} />
        <div style={{ padding: '40px 36px', overflow: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ padding: '4px 10px', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.12em', color: 'var(--or)', border: '1px solid rgba(212,175,55,0.4)' }}>{f.l}</span>
              <span style={{ padding: '4px 10px', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.12em', color: 'var(--blanc)', border: '1px solid rgba(255,255,255,0.15)' }}>{f.format}</span>
            </div>
            <button onClick={onClose} style={{ fontSize: 18, opacity: 0.7 }}>✕</button>
          </div>
          <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Formation /{f.n}</div>
          <h3 className="display-tight" style={{ fontSize: 38, marginBottom: 16, lineHeight: 1.05 }}>{f.t}</h3>
          <p className="serif" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, lineHeight: 1.45, marginBottom: 28 }}>
            "{f.abs}"
          </p>
          <div className="mono" style={{ color: 'var(--or)', marginBottom: 14 }}>◍ Programme</div>
          <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 28 }}>
            {f.prog.map((p, i) => (
              <li key={i} style={{ padding: '14px 18px', background: 'var(--noir)', display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className="mono" style={{ color: 'var(--or)', minWidth: 30 }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontSize: 14, color: 'var(--blanc)' }}>{p}</span>
              </li>
            ))}
          </ol>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20 }}>
            <div>
              <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Prix · accès à vie</div>
              <div><span className="display-tight" style={{ fontSize: 32, color: 'var(--or)' }}>{f.p}</span> <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>FCFA</span></div>
            </div>
            <button className="btn btn-primary">S&apos;inscrire <Arrow className="arrow" /></button>
          </div>
        </div>
      </div>
      <style>{`@media (max-width:760px){.fd-grid{grid-template-columns:1fr !important; max-height:none !important}}`}</style>
    </div>
  );
}

export default function Formations() {
  useReveal();
  const [level, setLevel] = useState('Tous');
  const [format, setFormat] = useState('Tous');
  const [open, setOpen] = useState(null);

  const levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];
  const formats = ['Tous', 'Vidéo', 'Live', 'Présentiel', 'Ebook'];
  const filtered = FORMATIONS.filter((f) =>
    (level === 'Tous' || f.l === level) &&
    (format === 'Tous' || f.format === format)
  );

  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="Formations — 2 300 élèves formés"
        title="L'école"
        kicker="de l'image"
        byline="Photo, vidéo, direction artistique. Une méthode bâtie sur 6 ans de pratique, transmise par les créatifs qui font le studio."
      />

      <section style={{ padding: '40px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', background: '#080808' }}>
        <div className="container stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
          {[
            ['2 300', 'Élèves formés', 'depuis 2020'],
            ['94%', 'Taux de satisfaction', 'sondage 2025'],
            ['18', 'Formations actives', 'catalogue 2026'],
            ['12', 'Pays représentés', 'communauté'],
          ].map(([n, l, sub]) => (
            <div key={l} className="reveal">
              <div className="display-tight" style={{ fontSize: 48, color: 'var(--or)', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 14, color: 'var(--blanc)', marginTop: 8 }}>{l}</div>
              <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{sub}</div>
            </div>
          ))}
        </div>
        <style>{`@media (max-width:760px){.stats-grid{grid-template-columns:1fr 1fr !important}}`}</style>
      </section>

      <section style={{ padding: '40px 0 24px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.5)', marginRight: 8, alignSelf: 'center' }}>Niveau:</div>
            {levels.map((l) => (
              <button key={l} onClick={() => setLevel(l)} style={{
                padding: '8px 14px', borderRadius: 99, fontSize: 12, border: '1px solid',
                borderColor: level === l ? 'var(--or)' : 'rgba(255,255,255,0.15)',
                background: level === l ? 'var(--or)' : 'transparent',
                color: level === l ? 'var(--noir)' : 'var(--blanc)',
              }}>{l}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <div className="mono" style={{ color: 'rgba(255,255,255,0.5)', marginRight: 8, alignSelf: 'center' }}>Format:</div>
            {formats.map((f) => (
              <button key={f} onClick={() => setFormat(f)} style={{
                padding: '8px 14px', borderRadius: 99, fontSize: 12,
                color: format === f ? 'var(--or)' : 'rgba(255,255,255,0.6)',
                background: 'transparent', border: '1px solid',
                borderColor: format === f ? 'var(--or)' : 'rgba(255,255,255,0.08)',
              }}>{f}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '24px 0 80px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }} className="cat-grid">
            {filtered.map((f) => (
              <button key={f.n} onClick={() => setOpen(f)} className="reveal hover-tilt" style={{ textAlign: 'left', padding: 0, border: '1px solid rgba(255,255,255,0.08)', background: '#0c0c0c', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative' }}>
                  <DgImage src={f.img} aspect="16/10" label={f.l} />
                  <div style={{ position: 'absolute', top: 12, right: 12, padding: '6px 10px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.12em', color: 'var(--or)', border: '1px solid rgba(212,175,55,0.4)' }}>{f.format}</div>
                </div>
                <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>/{f.n} · {f.d}</div>
                  <h3 className="display-tight" style={{ fontSize: 22, color: 'var(--blanc)', lineHeight: 1.15, flex: 1 }}>{f.t}</h3>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>{f.abs}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 14, marginTop: 4 }}>
                    <span><span className="display-tight" style={{ fontSize: 22, color: 'var(--or)' }}>{f.p}</span> <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>FCFA</span></span>
                    <span className="mono" style={{ color: 'var(--blanc)' }}>Détails →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <style>{`@media (max-width:900px){.cat-grid{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.cat-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      {open && <FormationDetail f={open} onClose={() => setOpen(null)} />}

      <CtaBand />
      <Footer />
    </>
  );
}
