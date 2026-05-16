/* ============================================================
   DG STUDIO — shared.jsx
   Nav, Footer, hooks, image library, common components.
   Exports to window for use in page-specific JSX files.
============================================================ */
const { useState, useEffect, useRef } = React;

/* ============================================================
   IMAGE LIBRARY — curated Unsplash photos
   African creatives, fashion, portraits, studio scenes.
============================================================ */
const u = (id, w=1400) => `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

// Detect whether we're on a sub-page so relative paths to /assets still resolve.
const _inPages = typeof window !== 'undefined' && window.location.pathname.includes('/pages/');
const _assetPrefix = _inPages ? '../' : '';

const IMG = {
  // Founder
  joel:        _assetPrefix + "assets/joel-gue-doua.png",
  joelPath:    _assetPrefix + "assets/joel-gue-doua.png",

  // Hero / editorial portraits
  heroMain:    u("photo-1604881991720-f91add269bed", 1800),  // young creative
  heroAlt:     u("photo-1531123897727-8f129e1688ce", 1800),  // smiling portrait
  heroDark:    u("photo-1492288991661-058aa541ff43", 1800),  // moody portrait

  // Portfolio
  p1: u("photo-1539571696357-5a69c17a67c6", 1000),
  p2: u("photo-1583394838336-acd977736f90", 1000),
  p3: u("photo-1542038784456-1ea8e935640e", 1000),
  p4: u("photo-1488161628813-04466f872be2", 1000),
  p5: u("photo-1620207418302-439b387441b0", 1000),
  p6: u("photo-1517841905240-472988babdf9", 1000),
  p7: u("photo-1496440737103-cd596325d314", 1000),
  p8: u("photo-1521577352947-9bb58764b69a", 1000),
  p9: u("photo-1508214751196-bcfd4ca60f91", 1000),
  p10:u("photo-1607746882042-944635dfe10e", 1000),
  p11:u("photo-1502323777036-f29e3972d82f", 1000),
  p12:u("photo-1559548331-f9cb98280344", 1000),

  // Mode / fashion
  mode1: u("photo-1606863835293-7c4bcf3acc15", 1000),
  mode2: u("photo-1581338834647-b0fb40704e21", 1000),
  mode3: u("photo-1620912189865-1ad2c0cce8b3", 1000),

  // Studio / behind the scenes
  studio1: u("photo-1492691527719-9d1e07e534b4", 1200),
  studio2: u("photo-1554941426-ad13eda3b6f0", 1200),
  studio3: u("photo-1452860606245-08befc0ff44b", 1200),
  studio4: u("photo-1542038784456-1ea8e935640e", 1200),

  // Team / classroom
  team1: u("photo-1573497019418-b400bb3ab074", 1200),
  team2: u("photo-1531545514256-b1400bc00f31", 1200),
  team3: u("photo-1605497788044-5a32c7078486", 1200),

  // Books / reading
  ebook1: u("photo-1544716278-ca5e3f4abd8c", 1000),
  ebook2: u("photo-1456513080510-7bf3a84b82f8", 1000),
  ebook3: u("photo-1481627834876-b7833e8f5570", 1000),

  // Equipment
  gear1: u("photo-1502920917128-1aa500764cbd", 1200),
  gear2: u("photo-1606983340126-99ab4feaa64a", 1200),
};
window.IMG = IMG;

/* ============================================================
   ARROW ICON
============================================================ */
function Arrow({size=14, className="", style={}}){
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 14 14" fill="none" style={style} aria-hidden="true">
      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ============================================================
   IMG COMPONENT with duotone treatment
============================================================ */
function DgImage({src, alt="", label, tag, aspect="3/4", tone=true, lighten=false, style={}}){
  const cls = `dg-img-wrap${!tone ? " no-tone" : ""}${lighten ? " lighten" : ""}`;
  return (
    <div className={cls} style={{aspectRatio:aspect, ...style}}>
      <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer"/>
      {label && <div className="dg-img-label">◍ {label}</div>}
      {tag && <div className="dg-img-tag">{tag}</div>}
    </div>
  );
}

/* ============================================================
   SCROLL REVEAL HOOK
============================================================ */
function useReveal(){
  useEffect(()=>{
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:0.12});
    els.forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);
}

/* ============================================================
   NAV  — links to real pages
============================================================ */
function Nav({active="home", basePath=""}){
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(()=>{
    const onScroll = ()=>setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
    return ()=>window.removeEventListener('scroll', onScroll);
  },[]);
  // Body scroll lock when mobile menu open
  useEffect(()=>{
    document.body.style.overflow = open ? 'hidden' : '';
    return ()=>{ document.body.style.overflow = ''; };
  },[open]);
  // Close on Escape
  useEffect(()=>{
    const onKey = (e)=>{ if(e.key==='Escape') setOpen(false); };
    if(open) document.addEventListener('keydown', onKey);
    return ()=>document.removeEventListener('keydown', onKey);
  },[open]);

  const items = [
    {label:"Accueil",   key:"home",       href:`${basePath}DG Studio.html`},
    {label:"Services",  key:"services",   href:`${basePath}pages/services.html`},
    {label:"Portfolio", key:"portfolio",  href:`${basePath}pages/portfolio.html`},
    {label:"Formations",key:"formations", href:`${basePath}pages/formations.html`},
    {label:"Ebooks",    key:"ebooks",     href:`${basePath}pages/ebooks.html`},
    {label:"À propos",  key:"about",      href:`${basePath}pages/about.html`},
    {label:"Contact",   key:"contact",    href:`${basePath}pages/contact.html`},
  ];

  return (
    <>
    <header className={scrolled || open ? "nav-scrolled" : ""} style={{
      position:"fixed", top:0, left:0, right:0, zIndex:70,
      transition:"all .35s ease",
      padding:"14px 0"
    }}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:24}}>
        <a href={items[0].href} style={{display:"flex",alignItems:"center",gap:10}}>
          <span style={{
            display:"inline-flex",alignItems:"center",justifyContent:"center",
            width:34,height:34,background:"var(--blanc)",color:"var(--noir)",
            fontFamily:"Archivo",fontWeight:900,fontSize:14,letterSpacing:"-0.04em"
          }}>DG</span>
          <span style={{fontFamily:"Archivo",fontWeight:700,letterSpacing:"0.18em",fontSize:12}}>
            DG STUDIO<sup style={{fontSize:8,marginLeft:2}}>™</sup>
          </span>
        </a>

        <nav className="desktop-only" style={{display:"flex",gap:2}}>
          {items.map(it=>(
            <a key={it.key} href={it.href} style={{
              padding:"10px 14px", fontSize:13,
              color: active===it.key ? "var(--or)" : "rgba(255,255,255,0.75)",
              borderRadius:999, transition:"all .25s",
              position:"relative"
            }}
            onMouseEnter={e=>{if(active!==it.key){e.currentTarget.style.color="var(--blanc)";e.currentTarget.style.background="rgba(255,255,255,0.06)"}}}
            onMouseLeave={e=>{if(active!==it.key){e.currentTarget.style.color="rgba(255,255,255,0.75)";e.currentTarget.style.background="transparent"}}}
            >{it.label}
              {active===it.key && <span style={{position:"absolute",bottom:6,left:"50%",transform:"translateX(-50%)",width:4,height:4,borderRadius:99,background:"var(--or)"}}/>}
            </a>
          ))}
        </nav>

        <div className="desktop-only" style={{display:"flex",alignItems:"center",gap:12}}>
          <a href={`${basePath}pages/contact.html`} className="btn btn-primary" style={{padding:"10px 18px",fontSize:13}}>
            Démarrer un projet <Arrow className="arrow"/>
          </a>
        </div>

        <button className="mobile-only" onClick={()=>setOpen(o=>!o)} aria-label="menu" aria-expanded={open} style={{
          width:46,height:46,display:"flex",alignItems:"center",justifyContent:"center",
          border:"1px solid rgba(255,255,255,0.18)",borderRadius:12,
          background: open ? "var(--or)" : "transparent",
          transition:"background .25s"
        }}>
          <span style={{display:"flex",flexDirection:"column",gap:5,position:"relative",width:20,height:14}}>
            <span style={{position:"absolute",top:0,left:0,width:20,height:2,background: open ? "var(--noir)" : "#fff",transition:".3s",transform: open?"translateY(6px) rotate(45deg)":""}}/>
            <span style={{position:"absolute",top:6,left:0,width:20,height:2,background: open ? "var(--noir)" : "#fff",transition:".3s",opacity:open?0:1}}/>
            <span style={{position:"absolute",top:12,left:0,width:20,height:2,background: open ? "var(--noir)" : "#fff",transition:".3s",transform: open?"translateY(-6px) rotate(-45deg)":""}}/>
          </span>
        </button>
      </div>
    </header>

    {/* MOBILE MENU — full screen overlay */}
    <div className="mobile-only" style={{
      position:"fixed", inset:0, zIndex:65,
      background:"var(--noir)",
      transform: open ? "translateY(0)" : "translateY(-100%)",
      transition:"transform .45s cubic-bezier(.6,.05,.2,1)",
      display:"flex", flexDirection:"column",
      paddingTop:74, paddingBottom:24,
      overflow:"auto",
      visibility: open ? "visible" : "hidden",
      transitionProperty:"transform, visibility",
      transitionDuration:".45s, 0s",
      transitionDelay: open ? "0s, 0s" : "0s, .45s"
    }}>
      {/* Pattern background */}
      <div className="pattern" style={{position:"absolute",inset:0,opacity:0.06,pointerEvents:"none"}}/>

      <div style={{padding:"24px 20px",display:"flex",flexDirection:"column",gap:0,position:"relative",flex:1}}>
        {items.map((it,i)=>(
          <a key={it.key} href={it.href} onClick={()=>setOpen(false)} style={{
            fontFamily:"Archivo",fontWeight:800,fontSize:"clamp(28px, 7vw, 40px)",letterSpacing:"-0.02em",
            padding:"16px 0",borderBottom:"1px solid rgba(255,255,255,0.08)",
            display:"flex",justifyContent:"space-between",alignItems:"center",
            color: active===it.key ? "var(--or)" : "var(--blanc)",
            transform: open ? "translateX(0)" : "translateX(20px)",
            opacity: open ? 1 : 0,
            transition: `transform .5s cubic-bezier(.2,.7,.2,1) ${0.1 + i*0.05}s, opacity .5s ease ${0.1 + i*0.05}s`
          }}>
            <span style={{display:"flex",alignItems:"baseline",gap:14}}>
              <span className="mono" style={{color:active===it.key?"var(--or)":"rgba(255,255,255,0.35)",fontSize:11}}>{String(i+1).padStart(2,"0")}</span>
              {it.label}
            </span>
            <Arrow size={20}/>
          </a>
        ))}

        <div style={{
          marginTop:32, paddingTop:24, borderTop:"1px solid rgba(255,255,255,0.08)",
          transform: open ? "translateY(0)" : "translateY(20px)",
          opacity: open ? 1 : 0,
          transition: `transform .5s cubic-bezier(.2,.7,.2,1) ${0.4}s, opacity .5s ease ${0.4}s`
        }}>
          <a href={`${basePath}pages/contact.html`} onClick={()=>setOpen(false)} className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:"18px 24px",marginBottom:16}}>
            Démarrer un projet <Arrow className="arrow"/>
          </a>
          <a href="https://www.tiktok.com/@dgstudio020202" target="_blank" rel="noreferrer" className="btn btn-ghost" style={{width:"100%",justifyContent:"center",padding:"14px 20px",fontSize:13}}>
            Suivre @dgstudio020202
          </a>
        </div>

        {/* Foot */}
        <div style={{
          marginTop:"auto", paddingTop:32,
          display:"flex", justifyContent:"space-between", alignItems:"center",
          opacity: open ? 1 : 0, transition: `opacity .5s ease ${0.5}s`
        }}>
          <div className="mono" style={{color:"rgba(255,255,255,0.4)"}}>DG STUDIO™ · 2026</div>
          <div className="mono" style={{color:"rgba(255,255,255,0.4)"}}>Abidjan, CI</div>
        </div>
      </div>
    </div>
    </>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer({basePath=""}){
  const cols = [
    {h:"Studio", links:[["Services",`${basePath}pages/services.html`],["Portfolio",`${basePath}pages/portfolio.html`],["À propos",`${basePath}pages/about.html`]]},
    {h:"Apprendre", links:[["Formations",`${basePath}pages/formations.html`],["Ebooks",`${basePath}pages/ebooks.html`],["Espace élève","#"]]},
    {h:"Contact", links:[["Brief projet",`${basePath}pages/contact.html`],["WhatsApp","#"],["press@dgstudio.africa","#"]]},
  ];
  return (
    <footer style={{position:"relative", borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:80, paddingBottom:32, overflow:"hidden"}}>
      <div className="pattern" style={{
        position:"absolute", inset:0, opacity:0.04, pointerEvents:"none"
      }}/>
      <div className="container" style={{position:"relative"}}>
        {/* Big logo display */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:32, marginBottom:64}}>
          <h2 className="display" style={{fontSize:"clamp(64px,14vw,220px)", lineHeight:0.85, color:"var(--blanc)"}}>
            DG<br/>STUDIO<sup style={{fontSize:"0.25em",verticalAlign:"super",color:"var(--or)"}}>™</sup>
          </h2>
          <div style={{maxWidth:300}}>
            <p className="serif" style={{fontSize:20,color:"rgba(255,255,255,0.85)",lineHeight:1.4,marginBottom:16}}>
              "Façonner une nouvelle grammaire visuelle pour le continent."
            </p>
            <a href={`${basePath}pages/contact.html`} className="btn btn-primary">Démarrer un projet <Arrow className="arrow"/></a>
          </div>
        </div>

        {/* Columns */}
        <div style={{
          display:"grid", gridTemplateColumns:"1.4fr repeat(3,1fr)", gap:48,
          paddingTop:48, paddingBottom:48,
          borderTop:"1px solid rgba(255,255,255,0.08)",
          borderBottom:"1px solid rgba(255,255,255,0.08)"
        }} className="footer-cols">
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
              <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:34,height:34,background:"var(--blanc)",color:"var(--noir)",fontFamily:"Archivo",fontWeight:900,fontSize:14}}>DG</span>
              <span style={{fontFamily:"Archivo",fontWeight:700,letterSpacing:"0.18em",fontSize:12}}>DG STUDIO™</span>
            </div>
            <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.6,maxWidth:300}}>
              Studio créatif afro-moderne. Photographie, vidéo, formations.
              Basé entre Abidjan & Dakar.
            </p>
            <div style={{display:"flex",gap:8,marginTop:18}}>
              {["IG","TT","BE","YT","LK"].map(s=>(
                <a key={s} href="#" style={{
                  width:34,height:34,borderRadius:99,border:"1px solid rgba(255,255,255,0.12)",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontFamily:"JetBrains Mono", fontSize:10, color:"rgba(255,255,255,0.7)"
                }}>{s}</a>
              ))}
            </div>
          </div>

          {cols.map(c=>(
            <div key={c.h}>
              <div className="mono" style={{color:"var(--or)",marginBottom:18}}>◍ {c.h}</div>
              <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:10}}>
                {c.links.map(([t,h])=>(
                  <li key={t}><a href={h} style={{fontSize:14,color:"rgba(255,255,255,0.75)"}}
                    onMouseEnter={e=>e.currentTarget.style.color="var(--or)"}
                    onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.75)"}
                  >{t}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap",marginTop:24}}>
          <div className="mono" style={{color:"rgba(255,255,255,0.4)"}}>© 2026 DG STUDIO — Tous droits réservés</div>
          <div className="mono" style={{color:"rgba(255,255,255,0.4)"}}>CGU · Mentions légales · Confidentialité</div>
        </div>
      </div>
      <style>{`@media (max-width:900px){.footer-cols{grid-template-columns:1fr 1fr !important}}@media (max-width:560px){.footer-cols{grid-template-columns:1fr !important}}`}</style>
    </footer>
  );
}

/* ============================================================
   MARQUEE
============================================================ */
function Marquee({items, color="var(--blanc)"}){
  const seq = [...items, ...items];
  return (
    <div style={{
      borderTop:"1px solid rgba(255,255,255,0.08)",
      borderBottom:"1px solid rgba(255,255,255,0.08)",
      padding:"22px 0", overflow:"hidden", background:"#0c0c0c"
    }}>
      <div className="marquee-track">
        {seq.map((t,i)=>(
          <span key={i} style={{
            padding:"0 28px",
            fontFamily:"Archivo",fontWeight:800,fontSize:32,letterSpacing:"-0.02em",
            color: t==="◍" ? "var(--or)" : color,
            opacity: t==="◍" ? 1 : 0.92
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PAGE INTRO — used on every internal page
============================================================ */
function PageIntro({eyebrow, title, kicker, byline, accent="var(--or)"}){
  return (
    <section style={{position:"relative", paddingTop:160, paddingBottom:60, overflow:"hidden"}}>
      <div className="pattern" style={{position:"absolute", inset:0, opacity:0.06, pointerEvents:"none"}}/>
      <div className="container" style={{position:"relative"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:48,flexWrap:"wrap",borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:32}}>
          <div>
            <div className="eyebrow" style={{marginBottom:18}}>◍ {eyebrow}</div>
            <h1 className="display" style={{fontSize:"clamp(56px,11vw,180px)",color:"var(--blanc)"}}>
              {title}
              {kicker && <><br/><span className="serif" style={{color:accent}}>{kicker}</span></>}
            </h1>
          </div>
          {byline && <p style={{maxWidth:380,color:"rgba(255,255,255,0.65)",fontSize:15,lineHeight:1.6}}>{byline}</p>}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PRE-FOOTER CTA — used on every internal page
============================================================ */
function CtaBand({basePath=""}){
  return (
    <section style={{padding:"100px 0",position:"relative",overflow:"hidden"}}>
      <div className="pattern" style={{position:"absolute",inset:0,opacity:0.06,pointerEvents:"none"}}/>
      <div className="container" style={{position:"relative",textAlign:"center"}}>
        <div className="eyebrow" style={{marginBottom:22}}>◍ Prêt à commencer ?</div>
        <h2 className="display" style={{fontSize:"clamp(48px,9vw,140px)",color:"var(--blanc)",marginBottom:32}}>
          Faisons votre<br/><span className="serif" style={{color:"var(--or)"}}>plus belle image</span>.
        </h2>
        <p style={{fontSize:17,color:"rgba(255,255,255,0.7)",maxWidth:520,margin:"0 auto 36px",lineHeight:1.5}}>
          Brief en 24h. Premier appel offert. Une équipe créative complète au service de votre vision.
        </p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <a href={`${basePath}pages/contact.html`} className="btn btn-primary">Envoyer un brief <Arrow className="arrow"/></a>
          <a href="#" className="btn btn-ghost">WhatsApp direct</a>
        </div>
      </div>
    </section>
  );
}

/* Export to window */
Object.assign(window, { Arrow, DgImage, useReveal, Nav, Footer, Marquee, PageIntro, CtaBand, IMG });
