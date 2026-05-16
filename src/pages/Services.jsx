import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { IMG } from '../lib/images';
import { Arrow } from '../components/Arrow';
import { DgImage } from '../components/DgImage';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';
import { CtaBand } from '../components/CtaBand';

function ServiceFull({ id, num, title, subtitle, accent, story, offers, gallery, reverseHero }) {
  return (
    <section id={id} style={{ padding: 'min(14vw,120px) 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="container">
        <div className="reveal sf-head" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', marginBottom: 64 }}>
          <div style={{ order: reverseHero ? 2 : 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
              <span className="display-tight" style={{ fontSize: 90, color: accent, lineHeight: 1 }}>{num}</span>
              <div>
                <div className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>Service</div>
                <h2 className="display" style={{ fontSize: 'clamp(40px,6vw,72px)' }}>{title}</h2>
              </div>
            </div>
            <div className="mono" style={{ color: 'var(--or)', marginBottom: 24 }}>{subtitle}</div>
            <p className="serif" style={{ fontSize: 'clamp(18px,2vw,26px)', lineHeight: 1.4, color: 'rgba(255,255,255,0.85)', maxWidth: 500 }}>
              {story}
            </p>
          </div>
          <div style={{ order: reverseHero ? 1 : 2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <DgImage src={gallery[0]} aspect="3/4" />
            <DgImage src={gallery[1]} aspect="3/4" style={{ marginTop: 48 }} />
          </div>
        </div>

        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 48 }}>
          {offers.map((o, i) => (
            <div key={i} style={{ padding: '28px 24px 32px', background: 'var(--noir)', minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="mono" style={{ color: accent, marginBottom: 14 }}>◍ {String(i + 1).padStart(2, '0')}</div>
                <h3 className="display-tight" style={{ fontSize: 22, color: 'var(--blanc)', marginBottom: 12 }}>{o.t}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 }}>{o.d}</p>
              </div>
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="mono" style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Tarif</div>
                <div style={{ fontSize: 14, color: accent, fontWeight: 600 }}>{o.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal sf-gal" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {gallery.map((src, i) => (<DgImage key={i} src={src} aspect="4/5" />))}
        </div>

        <div className="reveal" style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <Link to="/contact" className="btn btn-primary">Briefer ce service <Arrow className="arrow" /></Link>
        </div>
      </div>
      <style>{`@media (max-width:900px){.sf-head{grid-template-columns:1fr !important; gap:24px !important} .sf-head>div:nth-child(1),.sf-head>div:nth-child(2){order:unset !important}}@media (max-width:560px){.sf-gal{grid-template-columns:1fr 1fr !important}}`}</style>
    </section>
  );
}

export default function Services() {
  useReveal();
  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="Services — 04 disciplines"
        title="Notre"
        kicker="savoir-faire"
        byline="De l'image fixe au film de marque, en passant par la formation des prochaines générations — voici comment nous travaillons."
      />

      <ServiceFull
        id="photo"
        num="01"
        title="Photographie"
        subtitle="Portrait · Mode · Événementiel · Produit"
        accent="var(--or)"
        story="La photographie est notre langue maternelle. Nous l'avons apprise dans les rues d'Abidjan et de Dakar, perfectionnée à Paris, Milan, Lagos. Aujourd'hui, nous l'écrivons pour des marques, des magazines et des familles qui veulent une image qui leur ressemble."
        offers={[
          { t: 'Portrait éditorial', d: "Séance signature en studio ou en extérieur. 1 à 4 looks, 25 à 60 visuels retouchés.", price: 'À partir de 180 000 FCFA' },
          { t: 'Mode & lookbook', d: "Production complète : équipe, stylisme, MUA. Pour collections et e-shops.", price: 'Sur devis' },
          { t: 'Événementiel', d: "Mariages, lancements, cérémonies. Reportage discret, livraison sous 7 jours.", price: 'À partir de 350 000 FCFA' },
          { t: 'Produit & still-life', d: "Catalogue, e-commerce, packshots. Studio + retouche.", price: 'À partir de 12 000 FCFA / visuel' },
        ]}
        gallery={[IMG.p1, IMG.mode1, IMG.p5, IMG.mode3]}
      />

      <ServiceFull
        id="video"
        num="02"
        title="Vidéo & Clips"
        subtitle="Réalisation · Tournage · Montage · Étalonnage"
        accent="var(--terre)"
        story="Le film est notre obsession depuis 2021. Clips musicaux pour la nouvelle vague afrobeat, courts-métrages pour festivals, films de marque cinématographiques. Notre approche : moins d'effets, plus de sens. Chaque plan composé comme une photo."
        offers={[
          { t: 'Clip musical', d: "De l'écriture au master. Équipe complète, locations, coloration signature.", price: 'À partir de 1 500 000 FCFA' },
          { t: 'Film de marque', d: "Capsule 60–90s pour campagne. Tournage 1–3 jours, livraison 3 semaines.", price: 'Sur devis' },
          { t: 'Réalisation publicitaire', d: "Spots TV / digital. De la pré-prod au DCP.", price: 'Sur devis' },
          { t: 'Étalonnage / Color grading', d: "Étalonnage signature DG Studio sur vos rushes existants.", price: 'À partir de 250 000 FCFA' },
        ]}
        gallery={[IMG.p2, IMG.p4, IMG.p6, IMG.studio2]}
        reverseHero
      />

      <ServiceFull
        id="content"
        num="03"
        title="Création de contenu"
        subtitle="Stratégie · Branding · Social · CM"
        accent="var(--or)"
        story="Les marques que nous aimons ont une voix. Pas seulement un logo. Pas seulement un feed. Nous construisons des univers visuels capables de durer 5 ans, et nous les alimentons mois après mois avec la même précision qu'un grand magazine."
        offers={[
          { t: 'Stratégie éditoriale', d: "Audit, positionnement, calendrier 6–12 mois. Workshop 2 jours.", price: 'À partir de 800 000 FCFA' },
          { t: 'Identité visuelle', d: "Logo, typo, palette, charte complète. 3 directions proposées.", price: 'À partir de 1 200 000 FCFA' },
          { t: 'Production continue', d: "15 à 30 contenus/mois. Photo, vidéo, motion. Engagement 6 mois min.", price: 'À partir de 600 000 FCFA / mois' },
          { t: 'Community management', d: "Édition, programmation, modération. Reporting mensuel.", price: 'À partir de 350 000 FCFA / mois' },
        ]}
        gallery={[IMG.p3, IMG.mode2, IMG.p9, IMG.p7]}
      />

      <section style={{ padding: 'min(14vw,120px) 0', borderTop: '1px solid rgba(255,255,255,0.08)', background: '#080808' }}>
        <div className="container">
          <div className="reveal srv-x" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 18 }}>◍ Volet 04</div>
              <h3 className="display" style={{ fontSize: 'clamp(40px,6vw,80px)', marginBottom: 24 }}>Formations<br /><span className="serif" style={{ color: 'var(--or)' }}>& Ebooks</span></h3>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 28, maxWidth: 480 }}>
                Bootcamps en ligne, masterclasses live, mentorat individuel. Et une bibliothèque d'ebooks pratiques pour aller plus loin, à votre rythme.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/formations" className="btn btn-primary">Catalogue formations <Arrow className="arrow" /></Link>
                <Link to="/ebooks" className="btn btn-ghost">Lire les ebooks</Link>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <DgImage src={IMG.team1} aspect="3/4" label="formation" />
              <DgImage src={IMG.team3} aspect="3/4" label="masterclass" style={{ marginTop: 40 }} />
            </div>
          </div>
        </div>
        <style>{`@media (max-width:900px){.srv-x{grid-template-columns:1fr !important; gap:32px !important}}`}</style>
      </section>

      <CtaBand />
      <Footer />
    </>
  );
}
