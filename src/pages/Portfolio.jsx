import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { IMG } from '../lib/images';
import { Arrow } from '../components/Arrow';
import { DgImage } from '../components/DgImage';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';
import { CtaBand } from '../components/CtaBand';

const PROJECTS = [
  { id: 1, title: 'Mémoire Bleue', client: 'Naïma Diallo', cat: 'Photo', tag: 'Portrait', year: '2025', img: IMG.heroMain, ratio: '3/4', featured: true, story: "Une série en six chapitres sur la mémoire transmise par les tissus bleus d'Afrique de l'Ouest." },
  { id: 2, title: 'Lagos After Dark', client: 'Tribute Records', cat: 'Vidéo', tag: 'Clip musical', year: '2025', img: IMG.p4, ratio: '4/3', story: "Clip réalisé pour Tribute Records — afrobeat × cinéma noir, tourné en 3 nuits à Lagos." },
  { id: 3, title: 'Soleil & Cuivre', client: 'Maison Kéita', cat: 'Photo', tag: 'Mode', year: '2024', img: IMG.mode1, ratio: '3/4', story: "Campagne SS24 pour Maison Kéita — l'or, la peau, la lumière du Sahel." },
  { id: 4, title: 'Wakanda IRL', client: 'Adidas Originals', cat: 'Vidéo', tag: 'Pub', year: '2024', img: IMG.p7, ratio: '4/5', story: "Capsule 90s pour Adidas Originals — l'esthétique afrofuturiste rencontre le streetwear." },
  { id: 5, title: 'Marchés du Plateau', client: 'Vogue Africa', cat: 'Photo', tag: 'Reportage', year: '2024', img: IMG.p5, ratio: '4/5', story: "Reportage éditorial pour Vogue Africa sur les marchés de tissus du Plateau, Abidjan." },
  { id: 6, title: 'Saison Sèche', client: 'Court-métrage indé', cat: 'Vidéo', tag: 'Réalisation', year: '2023', img: IMG.p6, ratio: '3/4', story: "Court-métrage de 17 minutes, sélectionné au FESPACO 2024." },
  { id: 7, title: 'Maison Kéita SS25', client: 'Maison Kéita', cat: 'Photo', tag: 'Mode', year: '2025', img: IMG.mode2, ratio: '4/5', story: "Lookbook collection printemps-été 2025." },
  { id: 8, title: 'Bambara Echoes', client: 'Asa', cat: 'Vidéo', tag: 'Clip musical', year: '2024', img: IMG.p2, ratio: '4/3', story: "Clip pour Asa — voyage entre Bamako et Lomé, hommage à la transmission orale." },
  { id: 9, title: 'Studio Portraits', client: 'Personal work', cat: 'Photo', tag: 'Portrait', year: '2025', img: IMG.heroAlt, ratio: '3/4', story: "Série de portraits studio — exploration de la peau et de la lumière douce." },
  { id: 10, title: 'Akwaba', client: "Office du Tourisme CI", cat: 'Vidéo', tag: 'Pub', year: '2024', img: IMG.studio2, ratio: '4/5', story: "Film institutionnel pour l'Office du Tourisme de Côte d'Ivoire." },
  { id: 11, title: "Cendres d'Or", client: 'Galerie Sika', cat: 'Photo', tag: 'Reportage', year: '2023', img: IMG.p9, ratio: '3/4', story: "Reportage sur les orfèvres traditionnels de Côte d'Ivoire." },
  { id: 12, title: 'Nuit Bleue', client: 'Maître Gims', cat: 'Vidéo', tag: 'Clip musical', year: '2025', img: IMG.p8, ratio: '4/3', story: "Clip cinématographique pour Maître Gims, tourné en 35mm." },
];

function Lightbox({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(5,5,5,0.92)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, backdropFilter: 'blur(10px)' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1100, width: '100%', maxHeight: '90vh', background: 'var(--noir)', border: '1px solid rgba(255,255,255,0.1)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', overflow: 'hidden' }} className="lb-grid">
        <DgImage src={project.img} aspect="4/5" lighten={true} style={{ height: '100%' }} />
        <div style={{ padding: '40px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 32, overflow: 'auto' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <div className="mono" style={{ color: 'var(--or)' }}>{project.cat} · {project.year}</div>
              <button onClick={onClose} style={{ fontSize: 18, opacity: 0.7 }}>✕</button>
            </div>
            <h3 className="display-tight" style={{ fontSize: 42, marginBottom: 18 }}>{project.title}</h3>
            <p className="serif" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, lineHeight: 1.5, marginBottom: 24 }}>
              "{project.story}"
            </p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.6 }}>
              Direction artistique et réalisation pour <strong style={{ color: 'var(--blanc)' }}>{project.client}</strong>. Tournage 5 jours, post-production 3 semaines.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, marginTop: 32, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {[
                ['Client', project.client],
                ['Catégorie', project.tag],
                ['Année', project.year],
                ['Livrables', project.cat === 'Photo' ? '32 visuels' : '2 vidéos / 4 cuts'],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: '14px 16px', background: 'var(--noir)' }}>
                  <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{k}</div>
                  <div style={{ fontSize: 13, color: 'var(--blanc)' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <Link to="/contact" onClick={onClose} className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
            Projet similaire ? <Arrow className="arrow" />
          </Link>
        </div>
      </div>
      <style>{`@media (max-width:760px){.lb-grid{grid-template-columns:1fr !important}}`}</style>
    </div>
  );
}

export default function Portfolio() {
  useReveal();
  const [filter, setFilter] = useState('Tous');
  const [tag, setTag] = useState('Tous');
  const [open, setOpen] = useState(null);

  const tags = ['Tous', 'Portrait', 'Mode', 'Clip musical', 'Pub', 'Reportage', 'Réalisation'];
  const cats = ['Tous', 'Photo', 'Vidéo'];

  const filtered = PROJECTS.filter((p) =>
    (filter === 'Tous' || p.cat === filter) &&
    (tag === 'Tous' || p.tag === tag)
  );

  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="Portfolio — 120+ projets · 14 pays"
        title="Notre"
        kicker="archive"
        byline="Une sélection ouverte de projets réalisés depuis 2019. Photographie, vidéo, direction artistique."
      />

      <section style={{ padding: '40px 0 80px' }}>
        <div className="container-wide">
          <div className="reveal" style={{ position: 'relative' }}>
            <DgImage src={IMG.heroDark} aspect="21/9" lighten={true} />
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: 0, padding: 'clamp(24px,4vw,56px)',
              background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)',
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
            }}>
              <div>
                <div className="mono" style={{ color: 'var(--or)', marginBottom: 12 }}>◍ Projet en vedette · 2025</div>
                <h2 className="display" style={{ fontSize: 'clamp(40px,7vw,100px)', color: 'var(--blanc)' }}>
                  Mémoire<br /><span className="serif" style={{ color: 'var(--or)' }}>Bleue</span>
                </h2>
              </div>
              <button onClick={() => setOpen(PROJECTS[0])} className="btn btn-primary">Lire le projet <Arrow className="arrow" /></button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '32px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', background: '#0a0a0a', position: 'sticky', top: 0, zIndex: 30, backdropFilter: 'blur(12px)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {cats.map((c) => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: '8px 14px', borderRadius: 99, fontSize: 12, fontWeight: 500, border: '1px solid',
                borderColor: filter === c ? 'var(--or)' : 'rgba(255,255,255,0.15)',
                background: filter === c ? 'var(--or)' : 'transparent',
                color: filter === c ? 'var(--noir)' : 'var(--blanc)',
              }}>
                {c} <span style={{ opacity: 0.5, marginLeft: 6 }}>{c === 'Tous' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {tags.map((t) => (
              <button key={t} onClick={() => setTag(t)} style={{
                padding: '8px 14px', borderRadius: 99, fontSize: 12,
                color: tag === t ? 'var(--or)' : 'rgba(255,255,255,0.6)',
                background: 'transparent', border: '1px solid',
                borderColor: tag === t ? 'var(--or)' : 'rgba(255,255,255,0.08)',
              }}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0 80px' }}>
        <div className="container">
          <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>
            ◍ {filtered.length} projet{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
          </div>
          <div style={{ columnCount: 3, columnGap: 20 }} className="pf-masonry">
            {filtered.map((p) => (
              <button key={p.id} onClick={() => setOpen(p)} className="hover-tilt reveal" style={{ breakInside: 'avoid', marginBottom: 20, width: '100%', display: 'block', textAlign: 'left', padding: 0 }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <DgImage src={p.img} aspect={p.ratio} label={p.tag} />
                  <div style={{
                    position: 'absolute', left: 0, right: 0, bottom: 0,
                    padding: '60px 16px 16px',
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                  }}>
                    <div>
                      <div className="mono" style={{ color: 'var(--or)', marginBottom: 6 }}>{p.cat} · {p.year}</div>
                      <div className="display-tight" style={{ fontSize: 22, color: 'var(--blanc)' }}>{p.title}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{p.client}</div>
                    </div>
                    <span style={{ width: 38, height: 38, borderRadius: 99, background: 'var(--blanc)', color: 'var(--noir)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Arrow size={14} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <style>{`@media (max-width:900px){.pf-masonry{column-count:2 !important}}@media (max-width:560px){.pf-masonry{column-count:1 !important}}`}</style>
      </section>

      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}

      <CtaBand />
      <Footer />
    </>
  );
}
