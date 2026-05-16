import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { IMG } from '../lib/images';
import { Arrow } from '../components/Arrow';
import { DgImage } from '../components/DgImage';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';
import { CtaBand } from '../components/CtaBand';

const TIMELINE = [
  { y: '2019', t: 'Naissance', d: 'Joel Gue Doua fonde DG Studio à Abidjan — premières séances photo, premier site, premiers clients.' },
  { y: '2020', t: 'Première école', d: "Lancement des premières masterclasses photo pour entrepreneurs." },
  { y: '2022', t: 'TikTok', d: "Ouverture du compte @dgstudio020202 — premières capsules de formation gratuite." },
  { y: '2024', t: 'Studio Cocody', d: "Installation du studio dans un espace dédié à Abidjan, Cocody." },
  { y: '2026', t: "Aujourd'hui", d: "Une communauté qui grandit, un catalogue de formations qui s'étoffe, des projets clients récurrents." },
];

const VALUES = [
  { n: '01', t: 'Respect du sujet', d: "Aucune image n'est volée. Chaque personne photographiée sait pourquoi, comment, et pour qui." },
  { n: '02', t: 'Excellence du métier', d: "Une seule équipe, du brief à la livraison. Pas de sous-traitance cachée." },
  { n: '03', t: 'Ancrage local', d: "Studio basé en Afrique de l'Ouest, équipe 100% locale. La grammaire est continentale." },
  { n: '04', t: 'Transmission', d: "15% de notre temps est consacré à former la génération suivante." },
];

export default function About() {
  useReveal();

  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="À propos — Studio · Équipe · Valeurs"
        title="Qui"
        kicker="nous sommes"
        byline="Un studio créatif basé entre Abidjan et Dakar, fondé en 2019. Photographes, réalisateurs, directeurs artistiques."
      />

      <section style={{ padding: '60px 0 100px' }}>
        <div className="container">
          <div className="reveal abt-story" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, alignItems: 'start' }}>
            <div>
              <div className="mono" style={{ color: 'var(--or)', marginBottom: 20 }}>◍ L&apos;histoire</div>
              <h2 className="display" style={{ fontSize: 'clamp(40px,5.5vw,72px)', marginBottom: 32, lineHeight: 0.92 }}>
                Né d&apos;une<br /><span className="serif" style={{ color: 'var(--or)' }}>évidence</span>.
              </h2>
              <p className="serif" style={{ fontSize: 'clamp(20px,2vw,28px)', lineHeight: 1.4, color: 'rgba(255,255,255,0.85)', marginBottom: 24 }}>
                "On manquait d&apos;images qui nous ressemblaient. Alors on les a faites."
              </p>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 18 }}>
                DG Studio est né d&apos;une frustration partagée — celle de voir le continent africain photographié, filmé, raconté toujours par d&apos;autres. Joel Gue Doua a décidé de prendre la caméra. D&apos;écrire sa propre grammaire visuelle, avec sa peau, sa lumière, son rythme.
              </p>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                Sept ans plus tard, le studio existe à Abidjan, ancré dans la pratique quotidienne. Une communauté qui grandit chaque jour sur TikTok. Des entrepreneurs, des marques, des élèves qui font confiance à la méthode DG.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <DgImage src={IMG.studio1} aspect="3/4" label="studio · Abidjan" />
                <DgImage src={IMG.studio4} aspect="4/3" label="tournage" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 60 }}>
                <DgImage src={IMG.team3} aspect="4/3" label="équipe" />
                <DgImage src={IMG.gear2} aspect="3/4" label="gear" />
              </div>
            </div>
          </div>
        </div>
        <style>{`@media (max-width:900px){.abt-story{grid-template-columns:1fr !important; gap:48px !important}}`}</style>
      </section>

      <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', background: '#080808' }}>
        <div className="container abt-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
          {[
            ['2019', 'Fondation'],
            ['Abidjan', 'Studio principal'],
            ['TikTok', 'Communauté'],
            ['100%', 'Local · indépendant'],
          ].map(([n, l], i) => (
            <div key={i} className="reveal" style={{ position: 'relative', paddingLeft: i > 0 ? 24 : 0, borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
              <div className="display-tight" style={{ fontSize: 'clamp(28px,4vw,52px)', color: 'var(--or)', lineHeight: 1 }}>{n}</div>
              <div className="mono" style={{ color: 'rgba(255,255,255,0.5)', marginTop: 10 }}>{l}</div>
            </div>
          ))}
        </div>
        <style>{`@media (max-width:760px){.abt-stats{grid-template-columns:1fr 1fr !important}}`}</style>
      </section>

      <section style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-head reveal">
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Chronologie · 2019 → 2026</div>
              <h2 className="display">Sept ans,<br /><span className="serif" style={{ color: 'var(--or)' }}>quelques bornes</span></h2>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 'calc(96px + 16px)', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.1)' }} className="tl-line" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
              {TIMELINE.map((t, i) => (
                <div key={i} className="reveal tl-row" style={{ display: 'grid', gridTemplateColumns: '96px 32px 1fr', alignItems: 'baseline', gap: 32 }}>
                  <div className="display-tight" style={{ fontSize: 32, color: 'var(--or)' }}>{t.y}</div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: 'var(--noir)', border: '2px solid var(--or)', boxShadow: '0 0 0 4px var(--noir)' }} />
                  </div>
                  <div>
                    <h3 className="display-tight" style={{ fontSize: 24, color: 'var(--blanc)', marginBottom: 8 }}>{t.t}</h3>
                    <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, maxWidth: 580 }}>{t.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media (max-width:760px){.tl-line{display:none} .tl-row{grid-template-columns:64px 1fr !important; gap:16px !important}}`}</style>
      </section>

      <section style={{ padding: '100px 0', background: '#080808', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Le fondateur</div>
              <h2 className="display">Le visage<br /><span className="serif" style={{ color: 'var(--terre)' }}>du studio</span></h2>
            </div>
            <p className="sub">Joel Gue Doua pilote l&apos;ensemble du studio — direction créative, formations et communauté. L&apos;équipe s&apos;agrandit progressivement.</p>
          </div>

          <div className="reveal founder-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60, alignItems: 'center' }}>
            <div style={{ position: 'relative', maxWidth: 480 }}>
              <DgImage src={IMG.joel} aspect="3/4" tone={false} />
              <div style={{
                position: 'absolute', bottom: -20, right: -20, width: 110, height: 110,
                backgroundImage: "url('/assets/pattern-african.jpg')",
                backgroundSize: 'cover', borderRadius: '50%',
                border: '4px solid #080808', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              }} />
            </div>
            <div>
              <div className="mono" style={{ color: 'var(--or)', marginBottom: 14 }}>◍ Fondateur · Direction créative</div>
              <h3 className="display" style={{ fontSize: 'clamp(40px,5vw,72px)', marginBottom: 20, lineHeight: 0.95 }}>
                Joel<br /><span className="serif" style={{ color: 'var(--or)' }}>Gue Doua</span>
              </h3>
              <p className="serif" style={{ fontSize: 'clamp(18px,1.8vw,24px)', lineHeight: 1.45, color: 'var(--blanc)', marginBottom: 22 }}>
                "Mon obsession : que chaque entrepreneur africain ait accès à une image qui ouvre les portes."
              </p>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 28, maxWidth: 520 }}>
                Photographe, formateur et créateur de contenu, Joel a fondé DG Studio en 2019. Il pilote chaque projet de bout en bout — direction artistique, shooting, post-production, formation. Sur TikTok (@dgstudio020202), il partage chaque jour les coulisses de cette pratique.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18, marginBottom: 28 }} className="founder-cred">
                {[
                  ['Photographe', 'Portrait · Branding'],
                  ['Formateur', 'Image · Personal brand'],
                  ['Créateur', 'TikTok · 24/7'],
                ].map(([k, v]) => (
                  <div key={k} style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                    <div className="display-tight" style={{ fontSize: 16, color: 'var(--blanc)' }}>{k}</div>
                    <div className="mono" style={{ color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary">Travailler avec Joel <Arrow className="arrow" /></Link>
                <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" className="btn btn-ghost">Suivre sur TikTok</a>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media (max-width:900px){.founder-grid{grid-template-columns:1fr !important; gap:40px !important} .founder-cred{grid-template-columns:1fr 1fr !important}}`}</style>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Valeurs · La méthode DG</div>
              <h2 className="display">Quatre<br /><span className="serif" style={{ color: 'var(--or)' }}>boussoles</span></h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)' }} className="val-grid">
            {VALUES.map((v) => (
              <div key={v.n} className="reveal" style={{ padding: '36px 32px', background: 'var(--noir)', minHeight: 200 }}>
                <div className="display-tight" style={{ fontSize: 48, color: 'var(--or)', opacity: 0.85, marginBottom: 14, lineHeight: 1 }}>{v.n}</div>
                <h3 className="display-tight" style={{ fontSize: 24, color: 'var(--blanc)', marginBottom: 12 }}>{v.t}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, maxWidth: 380 }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media (max-width:760px){.val-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      <CtaBand />
      <Footer />
    </>
  );
}
