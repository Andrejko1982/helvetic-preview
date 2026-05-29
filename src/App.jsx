import React, { useEffect } from "react";
import logo from "../assets/logo/vitalwork_logo.png";
import heroStill from "../hero-keyframes-v1/refined/refined-hero-02-industrial-corporate-lead-1920x1080.png";

const languages = [
  ["🇩🇪", "Deutsch"],
  ["🇬🇧", "English"],
  ["🇫🇷", "Français"],
  ["🇮🇹", "Italiano"],
  ["🇸🇰", "Slovensky"],
  ["🇨🇿", "Čeština"],
  ["🇹🇷", "Türkçe"],
  ["🇭🇷", "Hrvatski"],
];

const trustItems = ["Seit 2010", "8 Sprachen", "Persönliche Betreuung", "Schnelle Reaktion", "Schweizer Marktkenntnis"];

const professions = [
  { label: "Bau" },
  { label: "Elektro" },
  { label: "Logistik" },
  { label: "Office" },
  { label: "Payroll" },
];

const branchenCards = [
  { label: "Bau", copy: "Fachkräfte für Baustelle, Montage und Gewerbe.", image: "/assets/branchen/bau.png" },
  { label: "Elektro", copy: "Technische Profile mit praktischer Erfahrung.", image: "/assets/branchen/elektro.png" },
  { label: "Logistik", copy: "Personal für Lager, Transport und Schichtbetrieb.", image: "/assets/branchen/logistik.png" },
  { label: "Office", copy: "Administrative Unterstützung für klare Prozesse.", image: "/assets/branchen/office.png" },
  { label: "Payroll", copy: "Saubere Abwicklung, wenn Personal flexibel bleiben muss.", image: "/assets/branchen/payroll.png" },
  { label: "Industrie", copy: "Produktionsnahe Profile für planbare Abläufe.", image: "/assets/branchen/industrie.png" },
  { label: "Küche", copy: "Personal für Gastronomie, Küche und Betrieb.", image: "/assets/branchen/kueche.png" },
];

// Mosaic panels confined to RIGHT HALF of the hero (in % relative to the mosaic container)
// x/y are % within the container, z is depth offset in px
// md = Ken Burns duration (s), mx/my = max drift (%), dir = animation-direction
const mosaicPanels = [
  // Bau — slow vertical drift, like a crane ascending
  { label: "Bau",       image: "/assets/branchen/bau.png",       video: "/assets/branchen/videos/bau.mp4",       x: 8,  y: 8,  w: 42, h: 27, z: -80,  px: 0.55, py: 0.45, md: 18, mx: 1.2, my: 2.8, dir: "alternate"         },
  // Elektro — tight technical precision, minimal movement
  { label: "Elektro",   image: "/assets/branchen/elektro.png",   video: "/assets/branchen/videos/elektro.mp4",   x: 54, y: 4,  w: 27, h: 24, z: 60,   px: 0.80, py: 0.35, md: 12, mx: 0.7, my: 1.0, dir: "alternate-reverse" },
  // Logistik — strong horizontal sweep, forklift energy
  { label: "Logistik",  image: "/assets/branchen/logistik.png",  video: "/assets/branchen/videos/logistic.mp4",  x: 4,  y: 44, w: 30, h: 22, z: -40,  px: 0.50, py: 0.60, md: 14, mx: 3.2, my: 0.6, dir: "alternate"         },
  // Office — very gentle diagonal, almost imperceptible
  { label: "Office",    image: "/assets/branchen/office.png",    video: "/assets/branchen/videos/office.mp4",    x: 52, y: 38, w: 40, h: 26, z: 100,  px: 0.75, py: 0.55, md: 20, mx: 1.0, my: 1.4, dir: "alternate-reverse" },
  // Payroll — diagonal drift, laptop/screen feel
  { label: "Payroll",   image: "/assets/branchen/payroll.png",   video: "/assets/branchen/videos/payroll.mp4",   x: 10, y: 74, w: 33, h: 21, z: -60,  px: 0.55, py: 0.80, md: 16, mx: 1.5, my: 1.8, dir: "alternate"         },
  // Industrie — scale pulse, machinery rhythm
  { label: "Industrie", image: "/assets/branchen/industrie.png", video: "/assets/branchen/videos/industrie.mp4", x: 60, y: 70, w: 33, h: 22, z: 40,   px: 0.78, py: 0.82, md: 11, mx: 0.8, my: 0.8, dir: "alternate-reverse" },
  // Küche — warm organic drift
  { label: "Küche",     image: "/assets/branchen/kueche.png",    video: "/assets/branchen/videos/kuche.mp4",    x: 35, y: 56, w: 21, h: 14, z: -120, px: 0.62, py: 0.68, md: 17, mx: 1.6, my: 2.2, dir: "alternate"         },
];

const VideoPanel = ({ panel }) => {
  const [hasVideoError, setVideoError] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 480);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const motionListener = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", motionListener);

    return () => {
      window.removeEventListener("resize", checkMobile);
      mediaQuery.removeEventListener("change", motionListener);
    };
  }, []);

  if (panel.video && !hasVideoError && !isMobile && !prefersReducedMotion) {
    return (
      <video
        src={panel.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setVideoError(true)}
        className="panel-video"
      />
    );
  }

  return <img src={panel.image} alt={panel.label} loading="lazy" />;
};

const services = [
  { title: "Temporär",    what: "Flexible Einsätze für kurzfristigen Personalbedarf.",                why: "Unternehmen bleiben handlungsfähig, Bewerber kommen schneller in Arbeit.",   action: "Einsatz klären"    },
  { title: "Dauerstellen", what: "Direktvermittlung für langfristige Positionen.",                    why: "Passende Menschen werden nicht nur gesucht, sondern sauber vorqualifiziert.", action: "Profil besprechen"  },
  { title: "Try & Hire",  what: "Erst im Einsatz kennenlernen, dann fest übernehmen.",               why: "Reduziert Risiko für beide Seiten und schafft echte Passung.",               action: "Modell prüfen"      },
  { title: "Payroll",     what: "Lohn- und Vertragsabwicklung über Vital Work.",                     why: "Administrative Entlastung mit klarer, professioneller Struktur.",           action: "Abwicklung planen"  },
  { title: "Outsourcing", what: "Ausgelagerte Personallösungen für operative Bereiche.",             why: "Mehr Fokus auf das Kerngeschäft, weniger Reibung im Personalprozess.",      action: "Lösung anfragen"   },
];

const proof = [
  ["2010",    "Seit 2010 im Schweizer Arbeitsmarkt aktiv."],
  ["8",       "Sprachen für persönliche Betreuung ohne Barrieren."],
  ["Direkt",  "Kurze Wege, klare Ansprechpartner, schnelle Reaktion."],
  ["Regional","Erfahrung rund um St. Gallen und praktische Branchenkenntnis."],
];

/* ──────────────────────────────────────────────
   HERO COMPONENT
─────────────────────────────────────────────── */
function Hero() {
  // Phase: "idle" → "flying" → "landing" → "landed"
  const [phase, setPhase] = React.useState("idle");
  const [coords, setCoords] = React.useState({ x: 0, y: 0, scale: 1 });
  const logoPlateRef = React.useRef(null);
  const flyingRef    = React.useRef(null);

  React.useEffect(() => {
    console.log("LIVING_PHOTO_FIXED_ACTIVE");
    console.log(
      "%c LIVING_PHOTO_SYSTEM_ACTIVE ",
      "background:#e5262e;color:#fff;font-weight:900;font-size:13px;padding:4px 10px;border-radius:4px;",
      {
        panels:    mosaicPanels.length,
        animations: ["kenBurns","imgFade","grainShift","bauDust","electricBlink",
                     "logistikSweep","monitorPulse","screenBreath","heatPulse","kitchenWarm","panelFloat"],
        kenBurnsScale: "1.00 → 1.10",
        grainLoop: "0.46s steps(1)",
        driftMultiplier: "1.8× applied",
        hoverLift: "-9px scale(1.04)",
        hoverOpacity: 0.95,
      }
    );
    // Compute where the header logo-plate sits relative to the flying logo start point
    const recalc = () => {
      if (!logoPlateRef.current) return;
      const r  = logoPlateRef.current.getBoundingClientRect();
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      // Flying card is 160×56 centred at (cx, cy)
      // Logo-plate centre:
      const tx = r.left + r.width  / 2;
      const ty = r.top  + r.height / 2;
      // Scale to match actual plate size vs flying card size
      const scaleX = r.width  / 160;
      const scaleY = r.height / 56;
      setCoords({ x: tx - cx, y: ty - cy, scale: Math.min(scaleX, scaleY) });
    };

    recalc();
    window.addEventListener("resize", recalc);

    // Choreography timings
    const t1 = setTimeout(() => setPhase("flying"),  80);   // unmask + spin
    const t2 = setTimeout(() => setPhase("landing"), 1600); // glide to header
    const t3 = setTimeout(() => setPhase("landed"),  2700); // swap to real plate
    const t4 = setTimeout(() => setPhase("interactive"), 2700);

    return () => {
      window.removeEventListener("resize", recalc);
      [t1, t2, t3, t4].forEach(clearTimeout);
    };
  }, []);

  const isLanded      = phase === "landed" || phase === "interactive";
  const isInteractive = phase === "interactive";

  return (
    <section className="hero-shell">
      {/* ── BACKGROUND LAYERS ── */}
      <img src={heroStill} alt="" className="hero-backdrop" />
      <div className="hero-overlay" />
      <div className="hero-depth" />
      <div className="atmosphere-layer" />
      <div className="light-streaks" />
      <div className="red-reflection-layer" />
      <div className="cursor-hero-glow" />
      <div className="hero-vignette" />

      {/* ── MOSAIC (right column, z-index 6) ── */}
      <div className={`hero-mosaic${isInteractive ? " interactive" : ""}`}>
        {mosaicPanels.map((panel, idx) => (
          <div
            key={panel.label}
            className="mosaic-panel"
            style={{
              "--pi":   idx,
              "--dz":   `${panel.z}px`,
              "--px":   panel.px,
              "--py":   panel.py,
              "--md":   `${panel.md}s`,
              "--mx":   `${panel.mx}%`,
              "--my":   `${panel.my}%`,
              "--dir":  panel.dir,
              left:     `${panel.x}%`,
              top:      `${panel.y}%`,
              width:    `${panel.w}%`,
              height:   `${panel.h}%`,
            }}
          >
            <div className="panel-inner">
              <VideoPanel panel={panel} />
              <div className="panel-grade" />
              <div className="panel-sheen" />
              <div className="panel-atmosphere" />
              <div className="panel-grain" />
            </div>
          </div>
        ))}
        {/* Depth fog overlay on mosaic */}
        <div className="mosaic-fog" />
      </div>

      {/* ── FLYING LOGO CARD (z-index 500) ── */}
      {!isLanded && (
        <div
          ref={flyingRef}
          className={`cinematic-logo-wrap phase-${phase}`}
          style={{
            "--tx": `${coords.x}px`,
            "--ty": `${coords.y}px`,
            "--ts": coords.scale,
          }}
        >
          <div className="cinematic-logo-card">
            <div className="card-gloss" />
            <div className="card-edge-top" />
            <div className="card-edge-left" />
            <img src={logo} alt="Vital Work AG" draggable="false" />
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <header className="site-header">
        <div
          ref={logoPlateRef}
          className={`logo-plate${isLanded ? " plate-landed" : ""}`}
        >
          <img src={logo} alt="Vital Work AG" />
        </div>
        <nav className={isLanded ? "nav-revealed" : ""}>
          <a href="#bewerber">Bewerber</a>
          <a href="#unternehmen">Unternehmen</a>
          <a href="#leistungen">Leistungen</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      {/* ── HERO COPY (left column, z-index 20) ── */}
      <div className={`hero-content${isLanded ? " copy-revealed" : ""}`}>
        <div className="hero-copy">
          <div className="eyebrow">Schweizer Personalagentur seit 2010</div>
          <h1>Die richtigen<br />Fachkräfte.<br />Zur richtigen Zeit.</h1>
          <p className="hero-subline">
            Temporär · Dauerstellen · Try&nbsp;&amp;&nbsp;Hire · Payroll · Outsourcing
          </p>

          <div className="hero-proof-row">
            <div className="proof-stat">
              <strong>48h</strong>
              <span>Ø Besetzungszeit</span>
            </div>
            <div className="proof-stat">
              <strong>500+</strong>
              <span>Unternehmen</span>
            </div>
            <div className="proof-stat">
              <strong>15 J.</strong>
              <span>Erfahrung</span>
            </div>
          </div>

          <div className="hero-answer-grid">
            <div>
              <strong>Für Bewerber</strong>
              <span>Schneller zur passenden Stelle — mit persönlicher Betreuung in 8 Sprachen.</span>
            </div>
            <div>
              <strong>Für Unternehmen</strong>
              <span>Schneller zu passenden Fachkräften — mit klaren Prozessen und direktem Kontakt.</span>
            </div>
          </div>

          <div className="hero-actions">
            <a className="primary-action" href="#bewerber">Ich suche Arbeit</a>
            <a className="secondary-action" href="#unternehmen">Ich suche Personal</a>
          </div>

          <div className="trust-row">
            {trustItems.map((t) => <span key={t}>{t}</span>)}
          </div>

          {/* Language pills */}
          <div className="language-system">
            <p>Persönliche Betreuung in 8 Sprachen</p>
            <div>
              {languages.map(([flag, label]) => (
                <span key={label}><span>{flag}</span>{label}</span>
              ))}
            </div>
          </div>

          {/* Mobile sector rail */}
          <div className="mobile-professions">
            {professions.map((p) => <span key={p.label}>{p.label}</span>)}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className={`scroll-cue${isLanded ? " cue-visible" : ""}`}>
        <div className="scroll-cue-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   REST OF PAGE
─────────────────────────────────────────────── */
function AudiencePanel() {
  return (
    <section className="premium-section audience-section reveal-block" id="bewerber">
      <div className="section-intro">
        <span>Direkter Einstieg</span>
        <h2>Zwei Zielgruppen. Ein klares System.</h2>
        <p>Vital Work führt Bewerber und Unternehmen sofort in den passenden Prozess.</p>
      </div>
      <div className="audience-panel">
        <article>
          <span className="panel-kicker">Für Bewerber</span>
          <h3>Arbeit finden, ohne Umwege.</h3>
          <p>Wir klären Erfahrung, Sprache, Verfügbarkeit und Ziel. Danach geht es schnell zur passenden Stelle oder zum passenden Einsatz.</p>
          <a href="#kontakt">Bewerbung starten</a>
        </article>
        <article id="unternehmen">
          <span className="panel-kicker">Für Unternehmen</span>
          <h3>Personal finden, wenn es zählt.</h3>
          <p>Sie nennen Bedarf, Profil und Zeitraum. Vital Work strukturiert die Suche und liefert passende Fachkräfte mit direktem Kontakt.</p>
          <a href="#kontakt">Personal anfragen</a>
        </article>
      </div>
    </section>
  );
}

function ServicesSystem() {
  return (
    <section className="premium-section reveal-block" id="leistungen">
      <div className="section-intro">
        <span>Was wir tun</span>
        <h2>Personallösungen für reale Arbeitssituationen.</h2>
        <p>Keine abstrakte HR-Sprache. Klare Modelle für kurzfristige Einsätze, langfristige Stellen und administrative Entlastung.</p>
      </div>
      <div className="service-system">
        {services.map((s, i) => (
          <article
            key={s.title}
            className={`service-module motion-item ${i % 2 === 0 ? "from-right" : "from-left"}`}
            style={{ "--item-index": i }}
          >
            <div className="module-number">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <h3>{s.title}</h3>
              <p><strong>Was:</strong> {s.what}</p>
              <p><strong>Warum:</strong> {s.why}</p>
            </div>
            <a href="#kontakt">{s.action}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function BranchenExperience() {
  return (
    <section className="premium-section reveal-block" id="branchen">
      <div className="section-intro">
        <span>Branchen</span>
        <h2>Arbeitsmarktkenntnis, die man spürt.</h2>
        <p>Die visuelle Logik bleibt industriell, präzise und menschlich. Jede Branche ist ein konkreter Einstieg, kein leeres Label.</p>
      </div>
      <div className="branche-panels">
        {branchenCards.map((item) => (
          <article
            key={item.label}
            className={`${item.label === "Bau" ? "is-active " : ""}branche-card-${item.label.toLowerCase()}`}
            data-branch={item.label}
          >
            <img className="branche-visual" src={item.image} alt="" aria-hidden="true" />
            <h3>{item.label}</h3>
            <p>{item.copy}</p>
            <span>Bedarf besprechen</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyVitalWork() {
  return (
    <section className="premium-section proof-section reveal-block">
      <div className="section-intro">
        <span>Warum Vital Work</span>
        <h2>Vertrauen entsteht durch Tempo, Nähe und klare Abwicklung.</h2>
      </div>
      <div className="proof-grid">
        {proof.map(([metric, text], i) => (
          <div key={metric} className="why-card proof-card motion-item" tabIndex="0" style={{ "--item-index": i }}>
            <strong>{metric}</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="premium-section process-section reveal-block">
      <div className="section-intro">
        <span>Prozess</span>
        <h2>Einfach genug für schnelle Entscheidungen. Präzise genug für gute Passung.</h2>
      </div>
      <div className="flow-columns">
        <article>
          <h3>Bewerber Journey</h3>
          <ol>
            <li className="process-step motion-item" style={{ "--item-index": 0 }}><strong>1. Kontakt</strong><span>Stelle, Erfahrung und Sprache klären.</span></li>
            <li className="process-step motion-item" style={{ "--item-index": 1 }}><strong>2. Matching</strong><span>Passende Einsätze oder Dauerstellen prüfen.</span></li>
            <li className="process-step motion-item" style={{ "--item-index": 2 }}><strong>3. Start</strong><span>Mit persönlicher Betreuung in den Einsatz gehen.</span></li>
          </ol>
        </article>
        <article>
          <h3>Unternehmen Journey</h3>
          <ol>
            <li className="process-step motion-item" style={{ "--item-index": 0 }}><strong>1. Bedarf</strong><span>Profil, Zeitraum und Einsatzort definieren.</span></li>
            <li className="process-step motion-item" style={{ "--item-index": 1 }}><strong>2. Auswahl</strong><span>Kandidaten mit klarer Vorqualifikation erhalten.</span></li>
            <li className="process-step motion-item" style={{ "--item-index": 2 }}><strong>3. Einsatz</strong><span>Temporär, Try & Hire, Payroll oder Direktlösung starten.</span></li>
          </ol>
        </article>
      </div>
    </section>
  );
}

function DigitalServices() {
  return (
    <section className="premium-section digital-section reveal-block">
      <div className="digital-panel">
        <div>
          <span>Optional · sekundär</span>
          <h2>Digitale Business Lösungen</h2>
          <p>Zusatzkompetenzen für Unternehmen, die Kommunikation, Inhalte und Prozesse modernisieren wollen. Die Hauptidentität bleibt Personal und Workforce.</p>
        </div>
        <div className="digital-list">
          {["Webdesign", "AI Studio", "Video Produktion", "Digitales Marketing"].map((item) =>
            <span key={item} tabIndex="0">{item}</span>
          )}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta reveal-block" id="kontakt">
      <div>
        <span>Nächster Schritt</span>
        <h2>Bereit für den nächsten Schritt?</h2>
        <p>Ob Bewerbung oder Personalbedarf: Vital Work macht den Einstieg klar, schnell und persönlich.</p>
      </div>
      <div className="hero-actions">
        <a className="primary-action" href="mailto:info@vitalwork.ch">Bewerben</a>
        <a className="secondary-action" href="mailto:info@vitalwork.ch">Personal anfragen</a>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   APP ROOT — global listeners
─────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    const root = document.documentElement;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth  - 0.5);
      const ny = (e.clientY / window.innerHeight - 0.5);
      root.style.setProperty("--cursor-x",  `${(e.clientX / window.innerWidth)  * 100}%`);
      root.style.setProperty("--cursor-y",  `${(e.clientY / window.innerHeight) * 100}%`);
      root.style.setProperty("--mouse-x",   nx.toFixed(4));
      root.style.setProperty("--mouse-y",   ny.toFixed(4));
    };

    const onScroll = () => {
      root.style.setProperty("--scroll-y", window.scrollY.toFixed(1));
    };

    const blocks = Array.from(document.querySelectorAll(".reveal-block, .motion-item"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); }),
      { threshold: 0.14 }
    );
    blocks.forEach((b) => io.observe(b));

    window.addEventListener("pointermove", onMove,   { passive: true });
    window.addEventListener("scroll",      onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll",      onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <main>
      <div className="global-ambient" aria-hidden="true" />
      <Hero />
      <AudiencePanel />
      <ServicesSystem />
      <BranchenExperience />
      <WhyVitalWork />
      <Process />
      <DigitalServices />
      <FinalCta />
    </main>
  );
}
