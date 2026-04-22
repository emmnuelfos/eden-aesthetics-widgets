/* =================================================================
   EDEN AESTHETICS — Safety & Compliance (Velo Custom Element)
   Tag: <eden-safety-compliance>
   ================================================================= */

class EdenSafetyCompliance extends HTMLElement {
  connectedCallback() {
    this.injectFonts();
    this.render();
    this.initAnimations();
  }

  /* =================================================================
     📝 EDIT CONTENT HERE
     ================================================================= */
  getContent() {
    return {
      eyebrow: "Safety & Compliance",
      titlePart1: "Safety, Regulations & ",
      titlePart2: "What Patients Should Know",

      heroIntro:
        "Stem cell therapy is an advanced medical procedure that should always be approached with careful consideration. Understanding both its potential and its limitations is essential to making an informed decision.",

      pillars: [
        {
          title: "Clinical Supervision at All Times",
          description:
            "All procedures at EDEN are conducted under direct medical supervision using carefully selected, clinically validated protocols tailored to each patient.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/></svg>`
        },
        {
          title: "Sterile, Controlled Environment",
          description:
            "Cell processing and administration are performed in a fully controlled clinical setting meeting international standards for safety and hygiene.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6v5l3 7v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6l3-7V2z"/><path d="M9 14h6"/></svg>`
        },
        {
          title: "Comprehensive Pre-Treatment Assessment",
          description:
            "No treatment is initiated without a thorough medical evaluation to confirm suitability, identify contraindications, and minimize risk.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`
        },
        {
          title: "Honest Expectations",
          description:
            "Stem cell therapy is not a cure-all. Results vary by individual. Dr. Sotoudeh will give you a realistic assessment based on your specific condition and biology.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 2.3 17a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>`
        },
        {
          title: "Mild, Temporary Side Effects",
          description:
            "Side effects are generally mild — localized swelling, minor discomfort, or redness at the treatment site. Serious adverse events are rare when performed under qualified supervision.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 2.5a7 7 0 0 0-5.2 11.8l8.4 8.4a3 3 0 0 0 4.2-4.2l-8.4-8.4A7 7 0 0 0 10.5 2.5z"/><path d="M8 8l8 8"/></svg>`
        },
        {
          title: "Continuous Patient Monitoring",
          description:
            "Follow-up assessments and long-term tracking ensure treatment progress is measured, documented, and adjusted as your biology responds.",
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>`
        }
      ],

      regulatoryTitle: "Regulatory Framework in Dubai",
      regulatoryBody: [
        "Stem cell therapy in Dubai is regulated by the <strong>Dubai Health Authority (DHA)</strong> and conducted in accordance with UAE Ministry of Health standards. These regulations exist to protect patients and ensure that only qualified practitioners deliver these advanced treatments.",
        "EDEN AESTHETICS Clinic operates under a valid DHA license. All regenerative protocols are performed using approved clinical methods within a fully compliant medical environment.",
        "Patients seeking stem cell therapy in Dubai can be confident that, at EDEN, treatment is conducted with <strong>full regulatory transparency</strong>."
      ],
      compliance: [
        "DHA-Licensed Medical Facility",
        "UAE Ministry of Health Compliant",
        "Approved Clinical Protocols",
        "Ethical Treatment Standards",
        "Full Patient Confidentiality",
        "Internationally Recognized Methods"
      ]
    };
  }

  /* =================================================================
     Load Google Fonts once
     ================================================================= */
  injectFonts() {
    if (document.getElementById("eden-sc-fonts")) return;
    const link = document.createElement("link");
    link.id = "eden-sc-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
  }

  /* =================================================================
     Render into LIGHT DOM for full SEO indexing
     ================================================================= */
  render() {
    const c = this.getContent();

    const pillarsHtml = c.pillars
      .map(
        (p, i) => `
        <article class="es-pillar" style="transition-delay:${0.08 * i}s">
          <header class="es-pillar-head">
            <div class="es-pillar-number">${String(i + 1).padStart(2, "0")}</div>
            <div class="es-pillar-icon" aria-hidden="true">${p.icon}</div>
          </header>
          <h3 class="es-pillar-title">${p.title}</h3>
          <p class="es-pillar-desc">${p.description}</p>
        </article>`
      )
      .join("");

    const regBodyHtml = c.regulatoryBody.map((p) => `<p>${p}</p>`).join("");

    const complianceHtml = c.compliance
      .map(
        (item, i) => `
        <li class="es-compliance-item" style="transition-delay:${0.15 + i * 0.08}s">
          <span class="es-check-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </span>
          <span>${item}</span>
        </li>`
      )
      .join("");

    this.innerHTML = `
      <style>${this.styles()}</style>
      <section class="es-section" aria-label="Safety and Compliance">

        <header class="es-hero">
          <span class="es-eyebrow">${c.eyebrow}</span>
          <h2 class="es-hero-title">${c.titlePart1}<em>${c.titlePart2}</em></h2>
          <p class="es-hero-intro">${c.heroIntro}</p>
        </header>

        <div class="es-pillars">${pillarsHtml}</div>

        <div class="es-regulatory">
          <aside class="es-seal-pane" aria-label="DHA Licensed">
            <div class="es-dha-seal">
              <div class="es-seal-core">
                <svg class="es-seal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                <div class="es-seal-label-top">Certified</div>
                <div class="es-seal-label-main">DHA</div>
                <div class="es-seal-label-bottom">Licensed</div>
              </div>
            </div>
            <div class="es-seal-caption">Dubai Health Authority</div>
          </aside>

          <div class="es-regulatory-content">
            <h3 class="es-regulatory-title">${c.regulatoryTitle}</h3>
            ${regBodyHtml}
            <ul class="es-compliance-list">${complianceHtml}</ul>
          </div>
        </div>

      </section>
    `;
  }

  /* =================================================================
     Scroll-triggered animations
     ================================================================= */
  initAnimations() {
    const targets = this.querySelectorAll(".es-hero, .es-pillars, .es-regulatory");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("es-in-view");
        });
      },
      { threshold: 0.15 }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* =================================================================
     All styles scoped via .es- prefix to avoid Wix conflicts
     ================================================================= */
  styles() {
    return `
      :host, eden-safety-compliance { display: block; }

      .es-section * { box-sizing: border-box; margin: 0; padding: 0; }
      .es-section {
        --bg-cream:#F5EFE4; --bg-ivory:#FAF6F0;
        --emerald:#0E2B1F; --emerald-mid:#14372B; --emerald-soft:#1E4A3A;
        --gold:#C9A961; --gold-soft:#E3CB94;
        --teal:#5A8A6F; --teal-soft:#7DB5A8;
        --text-dark:#1F2A26; --text-body:#4A524E; --text-muted:#7A807D;
        --font-serif:'Cormorant Garamond', serif;
        --font-sans:'Inter', -apple-system, sans-serif;

        max-width:1240px; margin:0 auto;
        padding:100px 28px 120px;
        position:relative;
        background:var(--bg-cream);
        font-family:var(--font-sans); color:var(--text-dark);
        -webkit-font-smoothing:antialiased;
      }
      .es-section::before{
        content:""; position:absolute; top:200px; left:-100px;
        width:400px; height:400px;
        background:radial-gradient(circle, rgba(125,181,168,0.08), transparent 70%);
        border-radius:50%; pointer-events:none; z-index:0;
      }

      /* HERO */
      .es-hero{
        position:relative; z-index:1;
        max-width:860px; margin:0 auto 72px; text-align:center;
        opacity:0; transform:translateY(20px);
        transition:all 1s cubic-bezier(.2,.8,.2,1);
      }
      .es-hero.es-in-view{ opacity:1; transform:none; }
      .es-eyebrow{
        display:inline-flex; align-items:center;
        font-size:12px; letter-spacing:0.32em; text-transform:uppercase;
        color:var(--teal); font-weight:500; margin-bottom:22px;
      }
      .es-eyebrow::before, .es-eyebrow::after{
        content:""; width:32px; height:1px; background:var(--teal);
      }
      .es-eyebrow::before{ margin-right:16px; }
      .es-eyebrow::after{ margin-left:16px; }
      .es-hero-title{
        font-family:var(--font-serif); font-weight:400;
        font-size:clamp(36px, 5.2vw, 60px);
        color:var(--text-dark); line-height:1.1;
        letter-spacing:-0.01em; margin-bottom:24px;
      }
      .es-hero-title em{ font-style:italic; color:var(--teal); font-weight:500; }
      .es-hero-intro{
        font-size:16px; line-height:1.75; color:var(--text-body);
        max-width:680px; margin:0 auto;
      }

      /* PILLARS */
      .es-pillars{
        position:relative; z-index:1;
        display:grid; grid-template-columns:repeat(3,1fr);
        gap:2px; background:rgba(14,43,31,0.08);
        border:1px solid rgba(14,43,31,0.08);
        border-radius:20px; overflow:hidden; margin-bottom:100px;
      }
      .es-pillar{
        background:var(--bg-ivory); padding:40px 36px 44px; position:relative;
        opacity:0; transform:translateY(30px);
        transition:opacity .8s cubic-bezier(.2,.8,.2,1),
                   transform .8s cubic-bezier(.2,.8,.2,1),
                   background .5s ease;
      }
      .es-pillars.es-in-view .es-pillar{ opacity:1; transform:none; }
      .es-pillar:hover{ background:#FFFFFF; }
      .es-pillar:hover .es-pillar-number{ color:var(--gold); transform:translateY(-4px); }
      .es-pillar:hover .es-pillar-icon{ transform:rotate(-6deg) scale(1.08); }
      .es-pillar-head{
        display:flex; align-items:flex-start; justify-content:space-between;
        margin-bottom:20px;
      }
      .es-pillar-number{
        font-family:var(--font-serif); font-size:38px; font-weight:400;
        color:var(--gold-soft); line-height:1; letter-spacing:-0.02em;
        transition:all .5s ease;
      }
      .es-pillar-icon{
        width:48px; height:48px; border-radius:12px;
        background:linear-gradient(135deg,var(--emerald-mid),var(--emerald));
        display:flex; align-items:center; justify-content:center;
        color:var(--gold-soft); flex-shrink:0;
        transition:transform .5s ease;
        box-shadow:0 4px 14px rgba(14,43,31,0.15);
      }
      .es-pillar-icon svg{ width:22px; height:22px; }
      .es-pillar-title{
        font-family:var(--font-serif); font-size:22px; font-weight:500;
        color:var(--text-dark); line-height:1.25;
        margin-bottom:12px; letter-spacing:0.005em;
      }
      .es-pillar-desc{
        font-size:14.5px; line-height:1.7; color:var(--text-body);
      }

      /* REGULATORY */
      .es-regulatory{
        position:relative; z-index:1;
        display:grid; grid-template-columns:0.8fr 1.2fr; gap:0;
        border-radius:24px; overflow:hidden;
        background:linear-gradient(135deg,var(--emerald-mid) 0%,var(--emerald) 100%);
        box-shadow:0 30px 80px rgba(14,43,31,0.18);
        opacity:0; transform:translateY(40px);
        transition:all 1s cubic-bezier(.2,.8,.2,1);
      }
      .es-regulatory.es-in-view{ opacity:1; transform:none; }
      .es-regulatory::before{
        content:""; position:absolute; top:-40%; left:-10%;
        width:120%; height:180%;
        background:radial-gradient(ellipse at center, rgba(201,169,97,0.12), transparent 55%);
        animation:esDrift 14s ease-in-out infinite alternate;
        pointer-events:none;
      }
      @keyframes esDrift{ 0%{ transform:translate(0,0); } 100%{ transform:translate(3%,4%); } }

      .es-seal-pane{
        position:relative; padding:60px 40px;
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        border-right:1px solid rgba(201,169,97,0.15); z-index:1;
      }
      .es-dha-seal{ position:relative; width:220px; height:220px;
        display:flex; align-items:center; justify-content:center; }
      .es-dha-seal::before{
        content:""; position:absolute; inset:0; border-radius:50%;
        border:1px dashed rgba(201,169,97,0.45);
        animation:esSpin 30s linear infinite;
      }
      .es-dha-seal::after{
        content:""; position:absolute; inset:18px; border-radius:50%;
        border:1px solid rgba(201,169,97,0.3);
      }
      @keyframes esSpin{ to{ transform:rotate(360deg); } }

      .es-seal-core{
        width:160px; height:160px; border-radius:50%;
        background:radial-gradient(circle at 30% 30%,var(--emerald-soft),var(--emerald-mid) 70%,var(--emerald) 100%);
        border:1px solid rgba(201,169,97,0.4);
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        text-align:center;
        box-shadow:inset 0 0 30px rgba(201,169,97,0.08), 0 10px 30px rgba(0,0,0,0.25);
        position:relative; z-index:1;
      }
      .es-seal-icon{ width:30px; height:30px; color:var(--gold); margin-bottom:4px;
        animation:esPulse 2.8s ease-in-out infinite; }
      @keyframes esPulse{ 0%,100%{ transform:scale(1); opacity:1; } 50%{ transform:scale(1.08); opacity:0.9; } }
      .es-seal-label-top{ font-size:9px; letter-spacing:0.28em; color:var(--gold-soft);
        margin-bottom:2px; text-transform:uppercase; }
      .es-seal-label-main{
        font-family:var(--font-serif); font-size:34px; font-weight:500;
        color:#F1E6CB; line-height:1; letter-spacing:0.02em;
      }
      .es-seal-label-bottom{ margin-top:6px; font-size:8.5px; letter-spacing:0.28em;
        color:var(--gold-soft); text-transform:uppercase; }
      .es-seal-caption{
        margin-top:28px; text-align:center; font-size:11px;
        letter-spacing:0.26em; text-transform:uppercase;
        color:var(--gold-soft); font-weight:500;
      }

      .es-regulatory-content{
        padding:56px 48px; color:#E8E2D3; position:relative; z-index:1;
      }
      .es-regulatory-title{
        font-family:var(--font-serif); font-size:clamp(26px, 2.5vw, 32px);
        font-weight:500; color:#F1E6CB; margin-bottom:22px; line-height:1.25;
      }
      .es-regulatory-content p{
        font-size:14.5px; line-height:1.75;
        color:rgba(232,226,211,0.82); margin-bottom:16px;
      }
      .es-regulatory-content p strong{ color:var(--gold-soft); font-weight:500; }

      .es-compliance-list{
        list-style:none; margin-top:30px;
        display:grid; grid-template-columns:repeat(2,1fr); gap:10px;
      }
      .es-compliance-item{
        display:flex; align-items:center; gap:12px;
        padding:14px 16px;
        background:rgba(201,169,97,0.05);
        border:1px solid rgba(201,169,97,0.15);
        border-radius:10px;
        font-size:13px; letter-spacing:0.02em; color:#F1E6CB;
        transition:all .4s ease;
        opacity:0; transform:translateY(10px);
      }
      .es-regulatory.es-in-view .es-compliance-item{ opacity:1; transform:none; }
      .es-compliance-item:hover{
        background:rgba(201,169,97,0.1);
        border-color:rgba(201,169,97,0.35);
        transform:translateY(-2px);
      }
      .es-check-icon{
        width:20px; height:20px; border-radius:50%;
        background:var(--gold);
        display:flex; align-items:center; justify-content:center;
        flex-shrink:0; box-shadow:0 0 10px rgba(201,169,97,0.45);
      }
      .es-check-icon svg{ width:11px; height:11px; color:var(--emerald); stroke-width:3; }

      /* RESPONSIVE */
      @media (max-width: 960px){
        .es-section{ padding:70px 20px 90px; }
        .es-pillars{ grid-template-columns:repeat(2,1fr); }
        .es-regulatory{ grid-template-columns:1fr; }
        .es-seal-pane{ padding:48px 24px; border-right:none;
          border-bottom:1px solid rgba(201,169,97,0.15); }
        .es-regulatory-content{ padding:44px 32px; }
      }
      @media (max-width: 640px){
        .es-pillars{ grid-template-columns:1fr; }
        .es-pillar{ padding:34px 28px 36px; }
        .es-pillar-number{ font-size:32px; }
        .es-pillar-title{ font-size:20px; }
        .es-compliance-list{ grid-template-columns:1fr; }
        .es-dha-seal{ width:180px; height:180px; }
        .es-seal-core{ width:130px; height:130px; }
        .es-seal-label-main{ font-size:28px; }
      }
    `;
  }
}

customElements.define("eden-safety-compliance", EdenSafetyCompliance);