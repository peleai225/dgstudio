import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { Arrow } from '../components/Arrow';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { PageIntro } from '../components/PageIntro';

function ContactRow({ icon, label, value, cta }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <span style={{ width: 42, height: 42, borderRadius: 99, border: '1px solid var(--or)', color: 'var(--or)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div className="mono" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</div>
        <div style={{ fontSize: 15, color: 'var(--blanc)', marginTop: 2 }}>{value}</div>
      </div>
      {cta && <button className="btn btn-primary" style={{ padding: '8px 14px', fontSize: 12 }}>{cta}</button>}
    </div>
  );
}

function LocationCard({ city, addr, hours }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', padding: '24px', background: '#0a0a0a' }}>
      <div className="pattern" style={{ position: 'absolute', inset: 0, opacity: 0.06 }} />
      <div style={{ position: 'relative' }}>
        <div className="mono" style={{ color: 'var(--or)', marginBottom: 10 }}>◍ Studio</div>
        <h4 className="display-tight" style={{ fontSize: 28, color: 'var(--blanc)', marginBottom: 8 }}>{city}</h4>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{addr}</div>
        <div className="mono" style={{ color: 'rgba(255,255,255,0.45)', marginTop: 10 }}>{hours}</div>
      </div>
    </div>
  );
}

function Field({ label, v, on, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="mono" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 10 }}>{label}</label>
      <input type={type} value={v} onChange={(e) => on(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', padding: '14px', color: 'var(--blanc)', fontFamily: 'inherit', fontSize: 14 }} />
    </div>
  );
}

function Choice({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mono" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 12 }}>{label}</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onChange(o)} style={{
            padding: '10px 16px', borderRadius: 99, fontSize: 13, border: '1px solid',
            borderColor: value === o ? 'var(--or)' : 'rgba(255,255,255,0.15)',
            background: value === o ? 'var(--or)' : 'transparent',
            color: value === o ? 'var(--noir)' : 'var(--blanc)',
          }}>{o}</button>
        ))}
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const qs = [
    { q: 'Quels sont vos délais moyens ?', a: "Un shooting photo se livre en 2 à 4 semaines. Un film de marque demande 6 à 10 semaines. Une identité visuelle complète : 6 à 12 semaines." },
    { q: 'Comment se déroule un projet ?', a: "Premier appel offert. Brief écrit. Devis. Direction artistique. Production. Post-production. Livraison multi-formats avec droits cédés. Archivage à vie." },
    { q: "Travaillez-vous hors d'Afrique de l'Ouest ?", a: "Oui — déjà 14 pays clients dont Paris, Londres, Berlin, Atlanta. Nous nous déplaçons, les frais sont inclus au devis." },
    { q: 'Acceptez-vous le paiement échelonné ?', a: "Oui. 30% à la signature, 40% à mi-production, 30% à la livraison. Pour les formations & ebooks : paiement en 2 ou 3 fois sans frais." },
    { q: "Les images m'appartiennent-elles ?", a: "Oui. Les droits sont cédés à 100% à la livraison, pour tous supports et toute durée. Aucune surprise." },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)' }}>
      {qs.map((it, i) => (
        <div key={i} style={{ background: 'var(--noir)' }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: '100%', padding: '22px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, textAlign: 'left' }}>
            <span style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
              <span className="mono" style={{ color: 'var(--or)' }}>{String(i + 1).padStart(2, '0')}</span>
              <span className="display-tight" style={{ fontSize: 18, color: 'var(--blanc)' }}>{it.q}</span>
            </span>
            <span style={{ fontSize: 18, color: 'var(--or)', transition: 'transform .3s', transform: open === i ? 'rotate(45deg)' : '' }}>+</span>
          </button>
          {open === i && (
            <div style={{ padding: '0 24px 22px 64px' }}>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: 680 }}>{it.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Contact() {
  useReveal();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    subject: 'Photographie',
    budget: '5–15M',
    deadline: '4–8 semaines',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <>
      <Nav />
      <PageIntro
        eyebrow="Contact — Réponse sous 24h"
        title="Parlons de"
        kicker="votre projet"
        byline="Brief express en trois étapes. Premier appel offert. Une réponse personnalisée sous 24h ouvrées."
      />

      <section style={{ padding: '40px 0 100px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60 }} className="cnt-grid">
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              <div>
                <div className="mono" style={{ color: 'var(--or)', marginBottom: 18 }}>◍ Canaux directs</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <ContactRow icon="✉" label="Email" value="hello@dgstudio.africa" />
                  <ContactRow icon="●" label="WhatsApp" value="+225 07 00 12 34 56" cta="Chat" />
                  <ContactRow icon="◍" label="Téléphone" value="+221 78 123 45 67" />
                  <ContactRow icon="◎" label="Horaires" value="Lun–Ven · 9h–19h GMT" />
                </div>
              </div>

              <div>
                <div className="mono" style={{ color: 'var(--or)', marginBottom: 18 }}>◍ Studios</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <LocationCard city="Abidjan" addr="Cocody · 2 Plateaux" hours="Lun–Sam" />
                  <LocationCard city="Dakar" addr="Plateau · Av. Hassan II" hours="Lun–Ven" />
                </div>
              </div>

              <div>
                <div className="mono" style={{ color: 'var(--or)', marginBottom: 18 }}>◍ Suivez-nous</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    ['Instagram', '@dgstudio'],
                    ['TikTok', '@dgstudio'],
                    ['Behance', '/dgstudio'],
                    ['YouTube', '/dgstudio'],
                    ['LinkedIn', '/dgstudio'],
                  ].map(([s, h]) => (
                    <a key={s} href="#" style={{ padding: '10px 14px', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', flexDirection: 'column', gap: 2, transition: 'all .25s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--or)'; e.currentTarget.style.background = 'rgba(212,175,55,0.05)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'transparent'; }}
                    >
                      <span className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>{s}</span>
                      <span style={{ fontSize: 13, color: 'var(--blanc)' }}>{h}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={submit} className="reveal" style={{ border: '1px solid rgba(255,255,255,0.1)', background: '#0c0c0c', padding: '36px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
                <div className="mono" style={{ color: 'var(--or)' }}>◍ Brief express</div>
                <div className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>Étape {step} / 3</div>
              </div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
                {[1, 2, 3].map((n) => (
                  <div key={n} style={{ flex: 1, height: 3, background: step >= n ? 'var(--or)' : 'rgba(255,255,255,0.1)', transition: 'background .3s' }} />
                ))}
              </div>

              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 80, height: 80, borderRadius: 99, background: 'var(--or)', color: 'var(--noir)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 24px' }}>✓</div>
                  <h3 className="display-tight" style={{ fontSize: 32, marginBottom: 14 }}>Brief reçu</h3>
                  <p className="serif" style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', maxWidth: 380, margin: '0 auto' }}>
                    Merci {form.name || 'à vous'}. Nous revenons sous 24h ouvrées avec une première proposition.
                  </p>
                </div>
              ) : (
                <>
                  {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      <h3 className="display-tight" style={{ fontSize: 28, marginBottom: 8 }}>Vous êtes…</h3>
                      <Field label="Nom & prénom" v={form.name} on={(v) => setForm({ ...form, name: v })} placeholder="Jean-Pierre K." />
                      <Field label="Email" v={form.email} on={(v) => setForm({ ...form, email: v })} placeholder="vous@email.com" type="email" />
                      <Field label="Téléphone (optionnel)" v={form.phone} on={(v) => setForm({ ...form, phone: v })} placeholder="+225 …" />
                    </div>
                  )}
                  {step === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                      <h3 className="display-tight" style={{ fontSize: 28, marginBottom: 8 }}>Votre projet</h3>
                      <Choice label="Type de projet" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} options={['Photographie', 'Vidéo', 'Formation', 'Branding', 'Autre']} />
                      <Choice label="Budget (FCFA)" value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} options={['< 5M', '5–15M', '15–50M', '50M+', 'À définir']} />
                      <Choice label="Délai souhaité" value={form.deadline} onChange={(v) => setForm({ ...form, deadline: v })} options={['Urgent', '2–4 semaines', '4–8 semaines', '2–6 mois', 'Flexible']} />
                    </div>
                  )}
                  {step === 3 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      <h3 className="display-tight" style={{ fontSize: 28, marginBottom: 8 }}>Racontez-nous</h3>
                      <div>
                        <label className="mono" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 10 }}>Décrivez votre projet</label>
                        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={8}
                          placeholder="Ce que vous voulez raconter, votre cible, références visuelles, contraintes…"
                          style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', padding: '14px', color: 'var(--blanc)', fontFamily: 'inherit', fontSize: 14, resize: 'vertical' }} />
                      </div>
                      <div style={{ padding: '16px', border: '1px dashed rgba(255,255,255,0.15)' }}>
                        <div className="mono" style={{ color: 'var(--or)', marginBottom: 8 }}>◍ Récapitulatif</div>
                        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                          {form.name || '—'} · {form.subject} · Budget {form.budget} · Délai {form.deadline}
                        </div>
                      </div>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, gap: 12 }}>
                    {step > 1 ? (
                      <button type="button" onClick={() => setStep(step - 1)} className="btn btn-ghost" style={{ padding: '12px 20px', fontSize: 13 }}>← Retour</button>
                    ) : <span />}
                    {step < 3 ? (
                      <button type="button" onClick={() => setStep(step + 1)} className="btn btn-primary">Continuer <Arrow className="arrow" /></button>
                    ) : (
                      <button type="submit" className="btn btn-primary">Envoyer le brief <Arrow className="arrow" /></button>
                    )}
                  </div>
                  <p className="mono" style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, textAlign: 'center', marginTop: 24 }}>
                    Réponse sous 24h ouvrées · Vos données restent confidentielles
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
        <style>{`@media (max-width:900px){.cnt-grid{grid-template-columns:1fr !important; gap:32px !important}}`}</style>
      </section>

      <section style={{ padding: '80px 0', background: '#080808', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container-narrow">
          <div className="reveal" style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 32 }}>
            <span className="mono" style={{ color: 'var(--or)' }}>◍ Questions fréquentes</span>
            <span style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
          </div>
          <FAQ />
        </div>
      </section>

      <Footer />
    </>
  );
}
