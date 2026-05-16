/* ============================================================
   DG STUDIO — Home (home.jsx) — v2
   Joel Gue Doua, founder-forward, conversion-driven.
============================================================ */
const { useState: hUseState, useEffect: hUseEffect } = React;

/* ============================================================
   HERO — Joel front and center
============================================================ */
function Hero(){
  return (
    <section id="top" style={{
      position:"relative", minHeight:"100vh", overflow:"hidden",
      paddingTop:120, paddingBottom:40,
      display:"flex", flexDirection:"column", justifyContent:"space-between"
    }}>
      {/* Background */}
      <div style={{
        position:"absolute", inset:0,
        background:"linear-gradient(180deg, #050505 0%, #0A0A0A 60%, #121212 100%)"
      }}/>
      {/* Pattern strip on far right */}
      <div className="pattern" style={{
        position:"absolute", top:0, right:0, bottom:0, width:"22%",
        opacity:0.08,
        maskImage:"linear-gradient(90deg, transparent 0%, black 100%)",
        WebkitMaskImage:"linear-gradient(90deg, transparent 0%, black 100%)"
      }}/>
      {/* Terracotta glow (from Joel's wall) */}
      <div style={{
        position:"absolute", left:"40%", top:"20%", width:"50vw", height:"60vw",
        background:"radial-gradient(circle, rgba(226,114,91,0.16) 0%, rgba(212,175,55,0.06) 30%, transparent 60%)",
        pointerEvents:"none"
      }}/>

      <div className="container" style={{position:"relative", flex:1, display:"flex", flexDirection:"column"}}>
        {/* Eyebrow */}
        <div style={{display:"flex",justifyContent:"space-between",gap:24,marginTop:20,marginBottom:60,flexWrap:"wrap"}}>
          <div className="eyebrow" style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{width:6,height:6,borderRadius:99,background:"var(--terre)",boxShadow:"0 0 12px var(--terre)",animation:"pulse 2s ease-in-out infinite"}}/>
            Studio · École · Communauté — Abidjan, Côte d&apos;Ivoire
          </div>
          <div className="eyebrow hide-sm">[ Fondé en 2019 — N° 014 ]</div>
        </div>

        {/* Main: split */}
        <div style={{
          display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:48,
          flex:1, alignItems:"center"
        }} className="hero-grid">
          {/* Left — title + CTAs */}
          <div>
            <h1 className="display" style={{fontSize:"clamp(56px, 10vw, 180px)", color:"var(--blanc)"}}>
              <span className="reveal-line"><span style={{animationDelay:"0.05s"}}>Votre</span></span>{" "}
              <span className="reveal-line"><span style={{animationDelay:"0.15s"}}>image,</span></span><br/>
              <span className="reveal-line"><span style={{animationDelay:"0.25s", color:"var(--or)", fontFamily:"'Playfair Display', serif", fontStyle:"italic", fontWeight:500, letterSpacing:"-0.02em"}}>son meilleur</span></span><br/>
              <span className="reveal-line"><span style={{animationDelay:"0.35s"}}>jour.</span></span>
            </h1>
            <p style={{
              fontSize:"clamp(15px,1.4vw,18px)", lineHeight:1.6, color:"rgba(255,255,255,0.7)",
              maxWidth:480, marginTop:36, marginBottom:36
            }}>
              Studio créatif, école d&apos;image et communauté. Photographie, production vidéo, branding et formations digitales — fondé à Abidjan par <strong style={{color:"var(--blanc)",fontWeight:600}}>Joel Gue Doua</strong>.
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="pages/services.html" className="btn btn-primary">Découvrir la méthode <Arrow className="arrow"/></a>
              <a href="pages/contact.html" className="btn btn-ghost">Travaillons ensemble</a>
            </div>
            {/* TikTok badge */}
            <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" style={{
              display:"inline-flex",alignItems:"center",gap:12,marginTop:28,
              padding:"10px 14px", border:"1px solid rgba(255,255,255,0.12)",
              borderRadius:99, transition:"all .25s"
            }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--or)"; e.currentTarget.style.background="rgba(212,175,55,0.05)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.12)"; e.currentTarget.style.background="transparent"}}
            >
              <TikTokIcon/>
              <span style={{fontSize:13,color:"var(--blanc)"}}>@dgstudio020202</span>
              <span className="mono" style={{color:"rgba(255,255,255,0.4)"}}>Suivre</span>
            </a>
          </div>
          {/* Right — Joel photo */}
          <div className="reveal hero-img" style={{position:"relative"}}>
            <DgImage src={IMG.joel} tone={false} aspect="3/4"/>
            {/* Floating signature card */}
            <div style={{
              position:"absolute", bottom:-18, left:-18,
              padding:"14px 18px", background:"var(--noir)",
              border:"1px solid rgba(255,255,255,0.12)",
              display:"flex", alignItems:"center", gap:14,
              boxShadow:"0 20px 40px rgba(0,0,0,0.5)"
            }}>
              <div style={{
                width:34,height:34,borderRadius:99,background:"var(--or)",color:"var(--noir)",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontFamily:"Archivo",fontWeight:900,fontSize:13
              }}>JG</div>
              <div>
                <div style={{fontSize:13,color:"var(--blanc)",fontWeight:600}}>Joel Gue Doua</div>
                <div className="mono" style={{color:"rgba(255,255,255,0.5)",marginTop:2}}>Fondateur · DG Studio</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{
          marginTop:60,
          borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:20,
          display:"grid", gridTemplateColumns:"auto 1fr auto auto auto", gap:24,
          alignItems:"center"
        }} className="hero-foot">
          <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:12}}>
            <span style={{
              width:54,height:54,borderRadius:99,border:"1px solid rgba(255,255,255,0.3)",
              display:"flex",alignItems:"center",justifyContent:"center",position:"relative"
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--or)"><path d="M3 1.5v11l9-5.5z"/></svg>
            </span>
            <span style={{display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
              <span className="mono" style={{color:"rgba(255,255,255,0.5)"}}>Showreel TikTok</span>
              <span style={{fontSize:14,fontWeight:600}}>Voir la dernière vidéo →</span>
            </span>
          </a>
          <div className="hide-sm"/>
          <Stat n="6 ans" l="D&apos;activité"/>
          <Stat n="100%" l="Local"/>
          <Stat n="Abidjan" l="Studio principal"/>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @media (max-width:900px){
          .hero-grid{grid-template-columns:1fr !important; gap:32px !important}
          .hero-img{max-width:380px;margin:0 auto}
          .hero-foot{grid-template-columns:1fr 1fr !important; gap:18px !important}
        }
      `}</style>
    </section>
  );
}

function Stat({n,l}){
  return (
    <div>
      <div className="display-tight" style={{fontSize:24}} dangerouslySetInnerHTML={{__html:n}}/>
      <div className="mono" style={{color:"rgba(255,255,255,0.5)",marginTop:4}} dangerouslySetInnerHTML={{__html:l}}/>
    </div>
  );
}

function TikTokIcon(){
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M21 8.5a8.5 8.5 0 0 1-5.4-1.9V16a5.5 5.5 0 1 1-5.5-5.5v3.1a2.5 2.5 0 1 0 2.5 2.5V2h2.8c0 .6.1 1.2.3 1.7A5.5 5.5 0 0 0 21 5.7v2.8Z" stroke="currentColor" strokeWidth="1.6" fill="none"/>
    </svg>
  );
}

/* ============================================================
   FOUNDER SPOT — Joel speaks
============================================================ */
function FounderSpot(){
  return (
    <section style={{padding:"min(14vw,140px) 0",position:"relative",overflow:"hidden",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
      <div className="pattern" style={{position:"absolute",inset:0,opacity:0.05,pointerEvents:"none"}}/>
      <div className="container" style={{position:"relative"}}>
        <div className="reveal" style={{
          display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:80, alignItems:"center"
        }} className="fs-grid">

          {/* Left — Joel cropped portrait */}
          <div style={{position:"relative"}}>
            <DgImage src={IMG.joel} aspect="4/5" tone={false}/>
            {/* Decorative pattern badge */}
            <div style={{
              position:"absolute", top:-20, right:-20, width:110, height:110,
              backgroundImage:"url('assets/pattern-african.jpg')",
              backgroundSize:"cover", borderRadius:"50%",
              border:"4px solid var(--noir)",
              boxShadow:"0 10px 30px rgba(0,0,0,0.5)"
            }}/>
          </div>

          {/* Right — text */}
          <div>
            <div className="mono" style={{color:"var(--or)",marginBottom:20}}>◍ Le fondateur · Joel Gue Doua</div>
            <h2 className="display" style={{fontSize:"clamp(40px,6vw,84px)",marginBottom:32,lineHeight:0.95}}>
              Bonjour,<br/><span className="serif" style={{color:"var(--or)"}}>moi c&apos;est Joel.</span>
            </h2>
            <p className="serif" style={{fontSize:"clamp(20px,2vw,26px)",lineHeight:1.45,color:"var(--blanc)",marginBottom:24}}>
              "J&apos;ai fondé DG Studio en 2019 avec une obsession : que chaque entrepreneur africain ait accès à une image qui ouvre les portes."
            </p>
            <p style={{fontSize:15,color:"rgba(255,255,255,0.65)",lineHeight:1.7,marginBottom:32,maxWidth:520}}>
              Photographe, formateur et créateur de contenu, j&apos;accompagne entrepreneurs, marques et créatifs à construire une image qui se voit, qui se vend, et qui dure. Côté studio, on tourne et on photographie. Côté école, on transmet. Côté TikTok, on partage chaque jour ce qu&apos;on apprend.
            </p>

            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18,marginBottom:32}} className="fs-cred">
              {[
                ["Photographe","Portrait · Branding"],
                ["Formateur","Image · Personal brand"],
                ["Créateur","TikTok · 24/7"],
              ].map(([k,v])=>(
                <div key={k} style={{paddingTop:14,borderTop:"1px solid rgba(255,255,255,0.15)"}}>
                  <div className="display-tight" style={{fontSize:16,color:"var(--blanc)"}}>{k}</div>
                  <div className="mono" style={{color:"rgba(255,255,255,0.5)",marginTop:6}}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="pages/about.html" className="btn btn-ghost">L&apos;histoire complète <Arrow className="arrow"/></a>
              <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" className="btn btn-dark" style={{border:"1px solid rgba(255,255,255,0.15)"}}>
                <TikTokIcon/> Suivre sur TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width:900px){.fs-grid{grid-template-columns:1fr !important; gap:40px !important} .fs-cred{grid-template-columns:1fr 1fr !important}}`}</style>
    </section>
  );
}

/* ============================================================
   SERVICES — editorial alternating layout
============================================================ */
function ServicesEditorial(){
  const services = [
    {
      n:"01", t:"Photographie", img:IMG.p1, accent:"var(--or)",
      tag:"Portrait · Mode · Événementiel · Produit",
      desc:"De la séance portrait pour entrepreneur aux campagnes mode haut de gamme. La lumière comme outil, jamais comme décor.",
      cta:"Réserver une séance", href:"pages/services.html#photo"
    },
    {
      n:"02", t:"Vidéo & Clips", img:IMG.p2, accent:"var(--terre)",
      tag:"Réalisation · Tournage · Montage · Étalonnage",
      desc:"Films de marque, clips, capsules sociales. Une approche cinématographique du brief à la livraison multi-formats.",
      cta:"Demander un devis", href:"pages/services.html#video"
    },
    {
      n:"03", t:"Création de contenu", img:IMG.p3, accent:"var(--or)",
      tag:"Branding · Social · Community management",
      desc:"Construire une voix qui se reconnaît à 50 mètres. Stratégie, production continue, animation de communauté.",
      cta:"Construire ma marque", href:"pages/services.html#content"
    },
    {
      n:"04", t:"Formations", img:IMG.team3, accent:"var(--terre)",
      tag:"Photo · Vidéo · Image personnelle",
      desc:"Bootcamps en ligne, masterclasses live, mentorat. La méthode Joel Gue Doua transmise pas à pas.",
      cta:"Voir le catalogue", href:"pages/formations.html"
    },
  ];

  return (
    <section id="services" style={{padding:"min(14vw,120px) 0"}}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{marginBottom:18}}>◍ Chapitre 02 / Ce qu&apos;on fait</div>
            <h2 className="display">Quatre<br/><span className="serif" style={{color:"var(--or)"}}>métiers</span></h2>
          </div>
          <p className="sub">Une seule équipe, une seule grammaire. Du brief du dimanche à la livraison signée DG.</p>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:80}}>
          {services.map((s,i)=>(
            <ServiceRow key={s.n} {...s} reverse={i%2===1}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({n,t,img,tag,desc,cta,href,accent,reverse}){
  const [hover,setHover] = hUseState(false);
  return (
    <div className="reveal" style={{
      display:"grid", gridTemplateColumns:"1fr 1fr", gap:48,
      alignItems:"center"
    }}>
      <div style={{order:reverse?2:1}} className="srv-img-wrap"
        onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
        <div style={{position:"relative"}}>
          <DgImage src={img} label={`/${n}`} tag={tag.split(" · ")[0]} aspect="4/3" lighten={hover}/>
          <div style={{
            position:"absolute", bottom:-12, right:-12,
            background:accent, color:"var(--noir)",
            padding:"10px 16px", display:"flex", alignItems:"center", gap:10,
            transform:hover?"translate(-4px,-4px)":"", transition:"transform .35s ease"
          }}>
            <span className="mono">View →</span>
          </div>
        </div>
      </div>

      <div style={{order:reverse?1:2}} className="srv-text">
        <div style={{display:"flex",alignItems:"baseline",gap:18,marginBottom:24}}>
          <span className="display-tight" style={{fontSize:64,color:accent,lineHeight:1}}>{n}</span>
          <span className="mono" style={{color:"rgba(255,255,255,0.5)"}}>{tag}</span>
        </div>
        <h3 className="display" style={{fontSize:"clamp(40px,6vw,72px)",color:"var(--blanc)",marginBottom:22}}>{t}</h3>
        <p style={{fontSize:16,color:"rgba(255,255,255,0.7)",lineHeight:1.6,marginBottom:28,maxWidth:480}}>
          {desc}
        </p>
        <a href={href} className="btn btn-ghost">{cta} <Arrow className="arrow"/></a>
      </div>

      <style>{`@media (max-width:900px){.srv-img-wrap,.srv-text{order:unset !important} .reveal{grid-template-columns:1fr !important; gap:24px !important}}`}</style>
    </div>
  );
}

/* ============================================================
   PORTFOLIO STRIP — 6 curated projects
============================================================ */
function PortfolioStrip(){
  const items = [
    {img:IMG.p4, t:"Lagos After Dark", c:"Clip musical · 2025", h:"pages/portfolio.html"},
    {img:IMG.mode1, t:"Soleil & Cuivre", c:"Mode · 2024", h:"pages/portfolio.html"},
    {img:IMG.p7, t:"Wakanda IRL", c:"Pub · 2024", h:"pages/portfolio.html"},
    {img:IMG.p5, t:"Marchés du Plateau", c:"Reportage · 2024", h:"pages/portfolio.html"},
    {img:IMG.p6, t:"Saison Sèche", c:"Court-métrage · 2023", h:"pages/portfolio.html"},
    {img:IMG.mode2, t:"Maison Kéita SS25", c:"Mode · 2025", h:"pages/portfolio.html"},
  ];
  return (
    <section style={{padding:"min(14vw,120px) 0",background:"#080808",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{marginBottom:18}}>◍ Chapitre 03 / Les travaux</div>
            <h2 className="display">Ce qu&apos;on a<br/><span className="serif" style={{color:"var(--terre)"}}>déjà livré</span></h2>
          </div>
          <p className="sub">Un échantillon. Le reste vit dans le portfolio complet.</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}} className="pf-grid">
          {items.map((p,i)=>(
            <a key={i} href={p.h} className="reveal hover-tilt" style={{display:"block"}}>
              <DgImage src={p.img} aspect={i%3===1?"3/4":"4/5"} label={p.c.split(" · ")[0]}/>
              <div style={{marginTop:14,display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
                <div>
                  <div className="display-tight" style={{fontSize:18,color:"var(--blanc)"}}>{p.t}</div>
                  <div className="mono" style={{color:"rgba(255,255,255,0.45)",marginTop:4}}>{p.c}</div>
                </div>
                <span style={{
                  width:34,height:34,borderRadius:99,border:"1px solid rgba(255,255,255,0.15)",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  color:"var(--blanc)"
                }}><Arrow size={12}/></span>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal" style={{display:"flex",justifyContent:"center",marginTop:56}}>
          <a href="pages/portfolio.html" className="btn btn-ghost">Voir tous les projets <Arrow className="arrow"/></a>
        </div>
      </div>
      <style>{`@media (max-width:900px){.pf-grid{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.pf-grid{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}

/* ============================================================
   TIKTOK COMMUNITY — Phone mockups
============================================================ */
function TikTokSection(){
  const clips = [
    {img:IMG.p4, t:"Comment éclairer un portrait", views:"127K"},
    {img:IMG.studio2, t:"3 erreurs à éviter en branding", views:"89K"},
    {img:IMG.mode1, t:"Le secret d'une bonne photo de profil", views:"212K"},
    {img:IMG.team1, t:"Masterclass : ta première campagne", views:"54K"},
  ];
  return (
    <section style={{padding:"min(14vw,140px) 0",position:"relative",overflow:"hidden",background:"linear-gradient(180deg, #070707 0%, #0c0a08 100%)"}}>
      {/* Pattern band */}
      <div className="pattern" style={{
        position:"absolute", inset:0, opacity:0.06, pointerEvents:"none"
      }}/>
      {/* Terracotta glow */}
      <div style={{
        position:"absolute", right:"-15%", top:"30%", width:"60vw", height:"60vw",
        background:"radial-gradient(circle, rgba(226,114,91,0.12) 0%, transparent 60%)",
        pointerEvents:"none"
      }}/>

      <div className="container" style={{position:"relative"}}>
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{marginBottom:18,display:"flex",alignItems:"center",gap:10}}>
              <TikTokIcon/> Chapitre 04 / La communauté
            </div>
            <h2 className="display">Tous les jours sur<br/><span className="serif" style={{color:"var(--or)"}}>@dgstudio020202</span></h2>
          </div>
          <div style={{maxWidth:380}}>
            <p style={{color:"rgba(255,255,255,0.7)",fontSize:15,lineHeight:1.6,marginBottom:18}}>
              Conseils image, coulisses des shootings, masterclass gratuites. La communauté DG grandit chaque jour sur TikTok — rejoignez-la.
            </p>
            <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" className="btn btn-primary">
              <TikTokIcon/> Suivre @dgstudio020202
            </a>
          </div>
        </div>

        {/* Featured TikTok embed */}
        <div className="reveal tt-featured" style={{
          display:"grid", gridTemplateColumns:"minmax(260px,340px) 1fr", gap:48, alignItems:"center",
          marginBottom:48, padding:"32px",
          border:"1px solid rgba(255,255,255,0.1)",
          background:"linear-gradient(135deg, rgba(212,175,55,0.04) 0%, rgba(226,114,91,0.04) 100%)"
        }}>
          <div style={{
            position:"relative", aspectRatio:"9/16", maxWidth:340, margin:"0 auto",
            borderRadius:14, overflow:"hidden", background:"#000",
            border:"2px solid rgba(255,255,255,0.08)"
          }}>
            <iframe
              src="https://www.tiktok.com/embed/v2/7593838012128103703?lang=fr"
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}}
              allow="encrypted-media; fullscreen"
              allowFullScreen
              scrolling="no"
              title="DG Studio TikTok"
            />
          </div>
          <div>
            <div className="mono" style={{color:"var(--terre)",marginBottom:14}}>◍ En direct du compte</div>
            <h3 className="display" style={{fontSize:"clamp(28px,3.6vw,48px)",marginBottom:16,lineHeight:1}}>Dernière<br/><span className="serif" style={{color:"var(--or)"}}>capsule</span></h3>
            <p style={{fontSize:15,color:"rgba(255,255,255,0.7)",lineHeight:1.6,marginBottom:24,maxWidth:420}}>
              Une masterclass courte, un conseil pratique, un avant/après — c&apos;est le rythme du compte. Et c&apos;est gratuit.
            </p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <a href="https://www.tiktok.com/@dgstudio020202/video/7593838012128103703" target="_blank" rel="noreferrer" className="btn btn-ghost">
                Voir sur TikTok <Arrow className="arrow"/>
              </a>
            </div>
          </div>
        </div>

        {/* Phone mockups row */}
        <div className="mono reveal" style={{color:"rgba(255,255,255,0.5)",marginBottom:20}}>◍ Autres capsules récentes</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20}} className="tt-grid">
          {clips.map((c,i)=>(
            <a key={i} href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer"
               className="reveal hover-tilt" style={{display:"block"}}>
              <div style={{
                position:"relative", aspectRatio:"9/16", overflow:"hidden",
                borderRadius:18, border:"2px solid rgba(255,255,255,0.1)",
                background:"var(--noir)"
              }}>
                <img src={c.img} alt="" loading="lazy" referrerPolicy="no-referrer" style={{
                  width:"100%",height:"100%",objectFit:"cover",
                  filter:"grayscale(0.3) contrast(1.05)"
                }}/>
                {/* TikTok overlay UI */}
                <div style={{
                  position:"absolute", inset:0, background:"linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.9) 100%)"
                }}/>
                {/* Top: @handle */}
                <div style={{position:"absolute",top:14,left:14,right:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:24,height:24,borderRadius:99,background:"var(--or)",color:"var(--noir)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Archivo",fontWeight:900,fontSize:10}}>DG</div>
                    <span style={{fontSize:11,color:"#fff",fontWeight:600}}>@dgstudio020202</span>
                  </div>
                  <TikTokIcon/>
                </div>
                {/* Bottom: caption + views */}
                <div style={{position:"absolute",bottom:14,left:14,right:14}}>
                  <div style={{fontSize:12,color:"#fff",lineHeight:1.35,marginBottom:10,fontWeight:600}}>{c.t}</div>
                  <div className="mono" style={{color:"var(--or)"}}>▶ {c.views} vues</div>
                </div>
                {/* Right rail */}
                <div style={{position:"absolute",right:10,bottom:60,display:"flex",flexDirection:"column",gap:14}}>
                  {["♥","💬","↗"].map((s,k)=>(
                    <span key={k} style={{width:30,height:30,borderRadius:99,background:"rgba(0,0,0,0.4)",border:"1px solid rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>{s}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`@media (max-width:900px){.tt-grid{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.tt-grid{grid-template-columns:1fr 1fr !important}} @media (max-width:760px){.tt-featured{grid-template-columns:1fr !important; padding:24px !important; gap:24px !important}}`}</style>
    </section>
  );
}

/* ============================================================
   PROCESS — 4 steps
============================================================ */
function Process(){
  const steps = [
    {n:"01", t:"Brief & écoute", d:"Premier appel offert. On comprend votre marque, votre cible, votre intention."},
    {n:"02", t:"Direction artistique", d:"Moodboard, références, palette. Tout est validé avant production."},
    {n:"03", t:"Production", d:"Tournage / shooting. Équipe complète sur place : DA, assistants, MUA, logistique."},
    {n:"04", t:"Livraison", d:"Retouche, montage, étalonnage. Livraisons multi-formats, droits cédés, archivage à vie."},
  ];
  return (
    <section style={{padding:"min(14vw,140px) 0",borderTop:"1px solid rgba(255,255,255,0.06)",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{marginBottom:18}}>◍ Chapitre 05 / La méthode</div>
            <h2 className="display">Comment<br/><span className="serif" style={{color:"var(--or)"}}>on travaille</span></h2>
          </div>
          <p className="sub">Quatre étapes, transparentes, signées à chaque jalon. Pas de surprise.</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.08)"}} className="proc-grid">
          {steps.map(s=>(
            <div key={s.n} className="reveal" style={{
              padding:"36px 28px 40px",background:"#080808",
              minHeight:280,display:"flex",flexDirection:"column",justifyContent:"space-between"
            }}>
              <div className="display-tight" style={{fontSize:80,color:"var(--or)",opacity:0.9,lineHeight:1}}>{s.n}</div>
              <div>
                <h3 className="display-tight" style={{fontSize:22,color:"var(--blanc)",marginBottom:12}}>{s.t}</h3>
                <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.55}}>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width:900px){.proc-grid{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.proc-grid{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}

/* ============================================================
   FORMATIONS HIGHLIGHT
============================================================ */
function FormationsHL(){
  const f = [
    {n:"01", t:"Lumière naturelle — Portrait", l:"Débutant", d:"6h", p:"24 000", img:IMG.team1},
    {n:"02", t:"Bootcamp Vidéo Cinéma", l:"Intermédiaire", d:"4 sem.", p:"95 000", img:IMG.studio1},
    {n:"03", t:"Image personnelle pour entrepreneur", l:"Avancé", d:"8 sem.", p:"180 000", img:IMG.team2},
  ];
  return (
    <section style={{padding:"min(14vw,120px) 0",position:"relative",overflow:"hidden"}}>
      <div className="pattern" style={{position:"absolute",inset:0,opacity:0.04,pointerEvents:"none"}}/>
      <div className="container" style={{position:"relative"}}>
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{marginBottom:18}}>◍ Chapitre 06 / L&apos;école</div>
            <h2 className="display">Apprendre<br/><span className="serif" style={{color:"var(--or)"}}>avec Joel</span></h2>
          </div>
          <p className="sub">Trois programmes phares — du premier portrait à la direction artistique de votre marque personnelle.</p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}} className="fh-grid">
          {f.map(it=>(
            <a key={it.n} href="pages/formations.html" className="reveal hover-tilt" style={{display:"block"}}>
              <div style={{position:"relative"}}>
                <DgImage src={it.img} aspect="4/5" label={it.l}/>
                <div style={{
                  position:"absolute",bottom:14,right:14,
                  padding:"6px 10px",background:"rgba(0,0,0,0.6)",backdropFilter:"blur(8px)",
                  fontFamily:"JetBrains Mono",fontSize:10,letterSpacing:"0.12em",color:"var(--or)"
                }}>{it.d}</div>
              </div>
              <div style={{marginTop:16}}>
                <div className="mono" style={{color:"rgba(255,255,255,0.4)",marginBottom:8}}>/{it.n} · Formation</div>
                <h3 className="display-tight" style={{fontSize:22,color:"var(--blanc)",marginBottom:14}}>{it.t}</h3>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:14}}>
                  <span><span className="display-tight" style={{fontSize:22,color:"var(--or)"}}>{it.p}</span> <span style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>FCFA</span></span>
                  <span className="mono" style={{color:"rgba(255,255,255,0.5)"}}>S&apos;inscrire →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`@media (max-width:900px){.fh-grid{grid-template-columns:1fr !important; max-width:480px; margin:0 auto}}`}</style>
    </section>
  );
}

/* ============================================================
   APP
============================================================ */
function HomeApp(){
  useReveal();
  return (
    <>
      <Nav active="home"/>
      <Hero/>
      <FounderSpot/>
      <Marquee items={["Photographie","◍","Réalisation","◍","Image personnelle","◍","Branding","◍","Production","◍","Formations","◍","TikTok","◍","Communauté","◍","Mode","◍","Portrait"]}/>
      <ServicesEditorial/>
      <PortfolioStrip/>
      <TikTokSection/>
      <Process/>
      <FormationsHL/>
      <CtaBand/>
      <Footer/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<HomeApp/>);
