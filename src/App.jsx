import React, { useEffect } from "react";
import logo from "../assets/logo/helvetic_logo_better_crop.png";
import heroStill from "../hero-keyframes-v1/refined/refined-hero-02-industrial-corporate-lead-1920x1080.png";
import enginImg from "../assets/team/engin-oezcelebi.jpg";
import manuelImg from "../assets/team/manuel-angehrn.jpg";
import berkanImg from "../assets/team/berkan-cevik.jpg";
import suadImg from "../assets/team/suad-hajrovic.png";
import fordKaImg from "../assets/cars/ford-ka.jpg";

const languages = [
  ["🇩🇪", "Deutsch"],
  ["🇬🇧", "Englisch"],
  ["🇮🇹", "Italienisch"],
  ["🇹🇷", "Türkisch"],
  ["🇦🇱", "Albanisch"],
  ["🇵🇹", "Portugiesisch"],
  ["🇪🇸", "Spanisch"],
];

const trustItems = ["Seit 2011", "7 Sprachen", "Persönlicher Support", "Diskretion & Qualität", "St. Gallen & Region"];

const professions = [
  { label: "Bau" },
  { label: "Technik" },
  { label: "Industrie" },
  { label: "Gewerbe" },
  { label: "Kaufmännisch" },
];

const branchenCards = [
  { label: "Bau", copy: "Erfahrene Fachkräfte für Baustellen, Hoch- und Tiefbau sowie Strassenbau.", image: "/assets/branchen/bau.png" },
  { label: "Technik", copy: "Spezialisten für Haustechnik, Elektro, Sanitär und technische Handwerke.", image: "/assets/branchen/elektro.png" },
  { label: "Industrie", copy: "Qualifiziertes Personal für CNC-Blechverarbeitung, Metallbau und Montage.", image: "/assets/branchen/logistik.png" },
  { label: "Kaufmännisch", copy: "Kompetente Unterstützung für Administration, Handel und Sekretariat.", image: "/assets/branchen/office.png" },
  { label: "Gewerbe", copy: "Zuverlässige Handwerker wie Maler, Gipser, Boden- und Dachdecker.", image: "/assets/branchen/industrie.png" },
  { label: "Gesundheit", copy: "Fachkräfte für Pflege, medizinischen Support und Healthcare-Betriebe.", image: "/assets/branchen/kueche.png" },
];

// Mosaic panels for Hero (right column, desktop only)
const mosaicPanels = [
  { label: "Bau",          image: "/assets/branchen/bau.png",       video: "/assets/branchen/videos/bau.mp4",       x: 8,  y: 8,  w: 42, h: 27, z: -80,  px: 0.55, py: 0.45, md: 18, mx: 1.2, my: 2.8, dir: "alternate"         },
  { label: "Technik",      image: "/assets/branchen/elektro.png",   video: "/assets/branchen/videos/elektro.mp4",   x: 54, y: 4,  w: 27, h: 24, z: 60,   px: 0.80, py: 0.35, md: 12, mx: 0.7, my: 1.0, dir: "alternate-reverse" },
  { label: "Industrie",    image: "/assets/branchen/logistik.png",  video: "/assets/branchen/videos/logistic.mp4",  x: 4,  y: 44, w: 30, h: 22, z: -40,  px: 0.50, py: 0.60, md: 14, mx: 3.2, my: 0.6, dir: "alternate"         },
  { label: "Kaufmännisch", image: "/assets/branchen/office.png",    video: "/assets/branchen/videos/office.mp4",    x: 52, y: 38, w: 40, h: 26, z: 100,  px: 0.75, py: 0.55, md: 20, mx: 1.0, my: 1.4, dir: "alternate-reverse" },
  { label: "Support",      image: "/assets/branchen/payroll.png",   video: "/assets/branchen/videos/payroll.mp4",   x: 10, y: 74, w: 33, h: 21, z: -60,  px: 0.55, py: 0.80, md: 16, mx: 1.5, my: 1.8, dir: "alternate"         },
  { label: "Gewerbe",      image: "/assets/branchen/industrie.png", video: "/assets/branchen/videos/industrie.mp4", x: 60, y: 70, w: 33, h: 22, z: 40,   px: 0.78, py: 0.82, md: 11, mx: 0.8, my: 0.8, dir: "alternate-reverse" },
  { label: "Gesundheit",   image: "/assets/branchen/kueche.png",    video: "/assets/branchen/videos/kuche.mp4",    x: 35, y: 56, w: 21, h: 14, z: -120, px: 0.62, py: 0.68, md: 17, mx: 1.6, my: 2.2, dir: "alternate"         },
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
  {
    title: "Personalverleih",
    what: "Personalverleih für temporäre Einsätze.",
    why: "Flexible und schnelle Besetzung von Vakanzen bei Ausfällen oder Auftragsspitzen.",
    action: "Einsatz anfragen"
  },
  {
    title: "Personalvermittlung",
    what: "Personalvermittlung mit Try & Hire.",
    why: "Mitarbeitende erst im realen Arbeitsalltag testen und bei Eignung fest übernehmen.",
    action: "Modell besprechen"
  },
  {
    title: "Dauerstellen",
    what: "Dauerstellen auf Erfolgsbasis.",
    why: "Risikoarme Direktvermittlung von Fachkräften mit gezielter Vorselektion.",
    action: "Stelle besetzen"
  },
  {
    title: "Kaderstellen",
    what: "Kaderstellen auf Mandatsbasis.",
    why: "Diskrete und gezielte Suche nach Führungskräften und Spezialisten per Mandat.",
    action: "Mandat besprechen"
  },
  {
    title: "Payrolling / Outsourcing",
    what: "Payrolling und Outsourcing.",
    why: "Komplette administrative Abwicklung von Verträgen, Löhnen und Sozialleistungen.",
    action: "HR entlasten"
  },
  {
    title: "Einreise-Unterstützung",
    what: "Unterstützung bei Einreise in die Schweiz.",
    why: "Hilfe bei Planung, Wohnungssuche, Behörden und Integration für ausländische Fachkräfte.",
    action: "Support anfragen"
  }
];

const teamMembers = [
  { name: "Engin Özcelebi", role: "Inhaber / Verwaltungsrat", email: "engin.oezcelebi@helvetic-personal.ch", img: enginImg },
  { name: "Manuel Angehrn", role: "Personalberater", email: "manuel.angehrn@helvetic-personal.ch", img: manuelImg },
  { name: "Berkan Cevik", role: "Personalberater", email: "berkan.cevik@helvetic-personal.ch", img: berkanImg },
  { name: "Suad Hajrovic", role: "Personalberater", email: "suad.hajrovic@helvetic-personal.ch", img: suadImg },
];

const jobsList = [
  { title: "Abkanter CNC Blechverarbeitung", region: "Rheintal", start: "per sofort" },
  { title: "Automatiker", region: "St. Gallen", start: "nach Vereinbarung" },
  { title: "Bauarbeiter Strassen- und Gleisbau", region: "Ostschweiz", start: "per sofort" },
  { title: "Bauführer", region: "St. Gallen & Region", start: "nach Vereinbarung" },
  { title: "Baumaschinenführer", region: "Ostschweiz", start: "per sofort" },
  { title: "Baupolier", region: "Rheintal", start: "nach Vereinbarung" },
  { title: "Bauspengler", region: "St. Gallen", start: "per sofort" },
  { title: "Bodenleger / Parkettleger", region: "Ostschweiz", start: "nach Vereinbarung" },
  { title: "Chauffeur C/E", region: "Rheintal / St. Gallen", start: "per sofort" },
  { title: "Elektromonteur", region: "St. Gallen", start: "per sofort" },
  { title: "Sanitärmonteur", region: "Ostschweiz", start: "nach Vereinbarung" },
  { title: "Heizungsmonteur", region: "Rheintal", start: "per sofort" },
  { title: "Metallbauer", region: "St. Gallen", start: "nach Vereinbarung" },
  { title: "Schreiner", region: "Ostschweiz", start: "per sofort" },
  { title: "Zimmermann", region: "St. Gallen", start: "nach Vereinbarung" },
  { title: "Dachdecker", region: "Ostschweiz", start: "per sofort" },
  { title: "Maler", region: "Rheintal", start: "per sofort" },
  { title: "Gipser", region: "St. Gallen", start: "nach Vereinbarung" },
  { title: "Plattenleger", region: "Ostschweiz", start: "per sofort" },
  { title: "Landschaftsgärtner", region: "St. Gallen", start: "nach Vereinbarung" }
];

const languagesList = [
  { name: "Deutsch", flag: "🇩🇪", detail: "Muttersprachliche Beratung und rechtssichere Verträge." },
  { name: "Englisch", flag: "🇬🇧", detail: "Global communication for international talent." },
  { name: "Italienisch", flag: "🇮🇹", detail: "Consulenza personale in lingua italiana." },
  { name: "Türkisch", flag: "🇹🇷", detail: "Türkçe dilinde bireysel iş danışmanlığı." },
  { name: "Albanisch", flag: "🇦🇱", detail: "Këshillim dhe mbështetje në gjuhën shqipe." },
  { name: "Portugiesisch", flag: "🇵🇹", detail: "Aconselhamento profissional em português." },
  { name: "Spanisch", flag: "🇪🇸", detail: "Asesoramiento y soporte en español." }
];

const faqItems = [
  {
    topic: "Lebenslauf",
    title: "Wie sieht der optimale Lebenslauf für eine Bewerbung aus?",
    content: "Ein übersichtlicher, lückenloser und chronologischer Lebenslauf ist Ihre Visitenkarte auf dem Schweizer Arbeitsmarkt. Er sollte alle beruflichen Stationen mit konkreten Aufgabenbeschreibungen sowie Ihre Sprachkenntnisse und Ausbildungen präzise auflisten. Wir unterstützen Sie aktiv bei der Optimierung Ihres Lebenslaufs."
  },
  {
    topic: "Vorstellungsgespräch",
    title: "Wie bereite ich mich auf ein Vorstellungsgespräch vor?",
    content: "Vorbereitung ist der Schlüssel zum Erfolg. Informieren Sie sich über das Unternehmen und legen Sie sich Antworten auf typische Fragen zu Ihren Stärken, Schwächen und Erfahrungen zurecht. Vor Ihrem Termin simulieren wir das Gespräch mit Ihnen und geben Ihnen wertvolle Tipps für einen überzeugenden Auftritt."
  },
  {
    topic: "Informationen",
    title: "Welche Informationen erhalte ich vor meinem Arbeitseinsatz?",
    content: "Wir lassen Sie nicht im Dunkeln stehen. Vor jedem Start erhalten Sie von uns ein detailliertes Briefing: Wo Sie sich melden müssen, wer Ihr Ansprechpartner ist, welche Sicherheitskleidung oder Werkzeuge benötigt werden und wie die genauen Arbeitszeiten geregelt sind."
  },
  {
    topic: "Dokumente",
    title: "Welche Dokumente werden für eine Anstellung benötigt?",
    content: "Für eine reibungslose Anmeldung und Vertragsabwicklung benötigen wir Kopien Ihrer Identitätskarte oder Ihres Passes, Ihren Schweizer AHV-Ausweis, aktuelle Arbeitszeugnisse, Ausbildungsdiplome sowie ggf. Führerscheine und spezifische Berufsausweise."
  },
  {
    topic: "Arbeitsbewilligung",
    title: "Wer kümmert sich um meine Arbeitsbewilligung in der Schweiz?",
    content: "Keine Sorge wegen der Bürokratie: Als Ihr Arbeitgeber und Vermittler übernehmen wir die vollständige behördliche Abwicklung und Anmeldung Ihrer Arbeitsbewilligung (z.B. G-Ausweis für Grenzgänger oder L/B-Bewilligungen) vor Ihrem ersten Arbeitstag."
  },
  {
    topic: "Stellenvorschläge",
    title: "Wie erhalte ich passende Stellenvorschläge?",
    content: "Nach unserem ersten Gespräch nehmen wir Sie in unsere Datenbank auf. Sobald eine Stelle zu Ihren Qualifikationen, Fähigkeiten, Lohnvorstellungen und Ihrer Verfügbarkeit passt, kontaktieren wir Sie direkt. Sie entscheiden stets selbst, ob wir Ihr Dossier einreichen dürfen."
  },
  {
    topic: "Bewerbungsdossier",
    title: "Was gehört alles in mein vollständiges Bewerbungsdossier?",
    content: "Ein vollständiges Dossier umfasst ein kurzes Anschreiben, Ihren optimierten Lebenslauf mit Foto, Kopien aller relevanten Arbeitszeugnisse sowie Diplome und Zertifikate. Wir strukturieren diese Dokumente für Sie zu einer professionellen Bewerbungsmappe zusammen."
  }
];

const carList = [
  {
    model: "Ford Ka",
    description: "Kompakter Stadtflitzer für den täglichen Arbeitsweg.",
    price: "550",
    limit: "3'000"
  },
  {
    model: "Ford Fiesta",
    description: "Geräumiger Kompaktwagen mit erhöhtem Komfort für längere Fahrten.",
    price: "750",
    limit: "3'000"
  }
];

/* ──────────────────────────────────────────────
   HERO COMPONENT
   Choreographed introduction of the client logo
   moving into the landing plate in the header.
─────────────────────────────────────────────── */
function Hero() {
  const [phase, setPhase] = React.useState("idle");
  const [coords, setCoords] = React.useState({ x: 0, y: 0, scale: 1 });
  const logoPlateRef = React.useRef(null);
  const flyingRef    = React.useRef(null);

  React.useEffect(() => {
    console.log("LIVING_PHOTO_FIXED_ACTIVE");
    console.log(
      "%c HELVETIC_RECONSTRUCTION_ACTIVE ",
      "background:#e5262e;color:#fff;font-weight:900;font-size:13px;padding:4px 10px;border-radius:4px;",
      {
        panels:    mosaicPanels.length,
        logoStyle: "Original Client Branding",
        year: 2026
      }
    );
    
    const recalc = () => {
      if (!logoPlateRef.current) return;
      const r  = logoPlateRef.current.getBoundingClientRect();
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const tx = r.left + r.width  / 2;
      const ty = r.top  + r.height / 2;
      const scale = r.width / 160;
      setCoords({ x: tx - cx, y: ty - cy, scale });
    };

    recalc();
    window.addEventListener("resize", recalc);

    const t1 = setTimeout(() => setPhase("flying"),  80);
    const t2 = setTimeout(() => setPhase("landing"), 1600);
    const t3 = setTimeout(() => setPhase("landed"),  2700);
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
      <img src={heroStill} alt="" className="hero-backdrop" />
      <div className="hero-overlay" />
      <div className="hero-depth" />
      <div className="atmosphere-layer" />
      <div className="light-streaks" />
      <div className="red-reflection-layer" />
      <div className="cursor-hero-glow" />
      <div className="hero-vignette" />

      {/* Mosaic Grid */}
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
        <div className="mosaic-fog" />
      </div>

      {/* Flying Logo Card */}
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
            <img src={logo} alt="Helvetic Personal AG" draggable="false" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="site-header" style={{ justifyContent: 'flex-end' }}>
        <nav className={isLanded ? "nav-revealed" : ""}>
          <a href="#ueber-uns">Über uns</a>
          <a href="#leistungen">Leistungen</a>
          <a href="#job-portal">Job-Portal</a>
          <a href="#faq">Ratgeber & FAQ</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      {/* Hero Content */}
      <div className={`hero-content${isLanded ? " copy-revealed" : ""}`}>
        <div className="hero-copy">
          <div
            ref={logoPlateRef}
            className={`logo-plate${isLanded ? " plate-landed" : ""}`}
          >
            <img src={logo} alt="Helvetic Personal AG" style={{ objectFit: 'contain' }} />
          </div>
          <div className="eyebrow">Schweizer Personalagentur seit 2011</div>
          <h1>Die richtigen<br />Fachkräfte.<br />Zur richtigen Zeit.</h1>
          <p className="hero-subline">
            Personalverleih · Personalvermittlung · Try & Hire · Dauerstellen · Payrolling · Einreise-Support
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#job-portal">Ich suche Arbeit</a>
            <a className="secondary-action" href="#kontakt">Ich suche Personal</a>
          </div>

          <div className="hero-proof-row">
            <div className="proof-stat">
              <strong>40+ J.</strong>
              <span>Komb. Erfahrung</span>
            </div>
            <div className="proof-stat">
              <strong>2011</strong>
              <span>Gegründet</span>
            </div>
            <div className="proof-stat">
              <strong>100%</strong>
              <span>Diskretion</span>
            </div>
          </div>

          <div className="hero-answer-grid">
            <div>
              <strong>Für Bewerber</strong>
              <span>Schnell zur passenden Stelle — mit persönlichem Support und Einreise-Hilfe.</span>
            </div>
            <div>
              <strong>Für Unternehmen</strong>
              <span>Qualifizierte Fachkräfte finden — mit Schweizer Marktkenntnis und Zuverlässigkeit.</span>
            </div>
          </div>

          <div className="trust-row">
            {trustItems.map((t) => <span key={t}>{t}</span>)}
          </div>

          {/* Language pills */}
          <div className="language-system">
            <p>Persönliche Betreuung in 7 Sprachen</p>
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
   REST OF PAGE — HELVETIC PERSONAL AG SECTIONS
─────────────────────────────────────────────── */

function AudiencePanel() {
  return (
    <section className="premium-section audience-section reveal-block" id="bewerber">
      <div className="section-intro">
        <span>Direkter Einstieg</span>
        <h2>Zwei Zielgruppen. Ein klares System.</h2>
        <p>Helvetic Personal führt Stellensuchende und Unternehmen sofort in den passenden Prozess.</p>
      </div>
      <div className="audience-panel">
        <article>
          <span className="panel-kicker">Für Bewerber</span>
          <h3>Ich suche Arbeit</h3>
          <p>Wir klären Erfahrung, Sprachkenntnisse und Ziele. Danach begleiten wir Sie unkompliziert zum passenden Arbeitsstart in der Schweiz.</p>
          <a href="#kontakt">Bewerbung starten</a>
        </article>
        <article id="unternehmen">
          <span className="panel-kicker">Für Unternehmen</span>
          <h3>Ich suche Personal</h3>
          <p>Sie nennen Bedarf, Anforderungsprofil und Zeitraum. Wir rekrutieren, bewerten und liefern passende Fachkräfte ohne administrative Hürden.</p>
          <a href="#kontakt">Personal anfragen</a>
        </article>
      </div>
    </section>
  );
}

function AboutHelvetic() {
  return (
    <section className="premium-section reveal-block" id="ueber-uns">
      <div className="section-intro">
        <span>Über Helvetic Personal AG</span>
        <h2>Erfahrung, Qualität und Verlässlichkeit seit 2011.</h2>
        <p>
          Als dynamischer und hochflexibler Schweizer Recruitment-Partner verbinden wir qualifiziertes Personal mit führenden Betrieben. Mit über 40 Jahren kombinierter Erfahrung in der Stellenvermittlung setzen wir konsequent auf Vertrauen und Qualität.
        </p>
      </div>
      <div className="audience-panel">
        <article style={{ minHeight: 'auto' }}>
          <span className="panel-kicker">Verankerung & Kompetenz</span>
          <h3>Gegründet im Jahr 2011</h3>
          <p>
            Seit unserer Gründung begleiten wir Arbeitnehmer und Arbeitgeber im Schweizer Markt. Absolute Diskretion und Zuverlässigkeit in der Personalberatung bilden das Fundament unserer täglichen Arbeit.
          </p>
        </article>
        <article style={{ minHeight: 'auto' }}>
          <span className="panel-kicker">Rundum-Integration</span>
          <h3>Support beim Schweizer Arbeitsstart</h3>
          <p>
            Wir unterstützen neue Mitarbeitende beim reibungslosen Zuzug in die Schweiz: Von der Detailplanung und Wohnungssuche über Behördengänge bis hin zum erfolgreichen Start im neuen Job.
          </p>
        </article>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="premium-section reveal-block" id="team">
      <div className="section-intro">
        <span>Ansprechpartner</span>
        <h2>Unser Team für Ihren Erfolg.</h2>
        <p>Persönliche Beratung auf Augenhöhe. Diskret, kompetent und direkt erreichbar.</p>
      </div>
      <div className="team-grid">
        {teamMembers.map((member, i) => (
          <div
            key={member.name}
            className="team-card motion-item"
            style={{ "--item-index": i }}
          >
            <div className="team-card-inner">
              <div className="team-image-wrapper">
                <img src={member.img} alt={member.name} loading="lazy" />
              </div>
              <div className="team-card-content">
                <h3>{member.name}</h3>
                <span className="role">{member.role}</span>
                <a href={`mailto:${member.email}`} className="email">
                  {member.email}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSystem() {
  return (
    <section className="premium-section reveal-block" id="leistungen">
      <div className="section-intro">
        <span>Unsere Leistungen</span>
        <h2>Moderne Personallösungen aus einer Hand.</h2>
        <p>Direkte Vermittlungsmodelle für temporäre Einsätze, langfristige Anstellungen und administrative HR-Entlastung.</p>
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
        <span>Fokusbranchen</span>
        <h2>Branchenkompetenz, die weiterhilft.</h2>
        <p>Wir rekrutieren gezielt Fachkräfte in verschiedenen Kernbereichen und vermitteln diese passgenau an Schweizer Betriebe.</p>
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

function JobPortal() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredJobs = jobsList.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="premium-section reveal-block" id="job-portal">
      <div className="section-intro">
        <span>Job-Portal</span>
        <h2>Aktuelle Vakanzen für Fachkräfte.</h2>
        <p>Filtern Sie unsere offenen Stellen in Ihrer Region und bewerben Sie sich mit einem Klick.</p>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <input
            type="text"
            placeholder="🔍 Jobtitel oder Region eingeben... (z.B. Zimmermann, Schreiner)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1.1rem 1.5rem',
              borderRadius: '0.6rem',
              background: 'rgba(8, 12, 18, 0.6)',
              border: '1px solid var(--white12)',
              color: '#fff',
              fontSize: '1.05rem',
              outline: 'none',
              transition: 'all 0.2s ease',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03)'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--red)';
              e.target.style.boxShadow = '0 0 15px rgba(229, 38, 46, 0.2), inset 0 1px 0 rgba(255,255,255,0.03)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--white12)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.title}
                className="service-module"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '0.6rem',
                  transform: 'none',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 20px rgba(0,0,0,0.15)',
                  gap: '1rem'
                }}
              >
                <div style={{ flex: '1 1 250px' }}>
                  <h3 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700, color: '#fff' }}>{job.title}</h3>
                </div>
                <div style={{ flex: '1 1 120px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                  📍 {job.region}
                </div>
                <div style={{ flex: '1 1 150px', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                  🗓️ Start: {job.start}
                </div>
                <div style={{ flex: '0 0 auto' }}>
                  <a
                    href={`mailto:info@helvetic-personal.ch?subject=Bewerbung: ${encodeURIComponent(job.title)}`}
                    style={{
                      padding: '0.6rem 1.1rem',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      borderRadius: '0.25rem',
                      background: 'var(--red)',
                      color: '#fff',
                      boxShadow: '0 4px 12px rgba(229,38,46,0.2)',
                      border: 'none',
                      cursor: 'pointer',
                      minHeight: 'auto',
                      marginTop: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    Jetzt bewerben
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.4)', background: 'rgba(8, 12, 18, 0.3)', borderRadius: '0.6rem', border: '1px dashed var(--white12)' }}>
              Keine Stellen für Ihre Suche gefunden.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function LanguagesSection() {
  return (
    <section className="premium-section reveal-block" id="sprachen">
      <div className="section-intro">
        <span>Kommunikation & Vertrauen</span>
        <h2>Wir sprechen Ihre Sprache.</h2>
        <p>Erfolgreiche Arbeitsvermittlung braucht echtes Verständnis. Unser Team berät Sie persönlich und direkt in sieben Sprachen.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {languagesList.map((lang, i) => (
          <div
            key={lang.name}
            className="why-card proof-card motion-item"
            tabIndex="0"
            style={{
              "--item-index": i,
              display: 'flex',
              gap: '1.2rem',
              alignItems: 'flex-start',
              padding: '1.6rem',
              borderRadius: '0.8rem',
              opacity: 1,
              transform: 'none'
            }}
          >
            <div style={{ fontSize: '2.2rem', lineHeight: '1', display: 'flex', alignItems: 'center' }}>
              {lang.flag}
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '1.15rem', color: '#fff', marginBottom: '0.25rem' }}>{lang.name}</strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)', lineHeight: '1.45' }}>{lang.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AdvisorSection() {
  const [activeIndex, setActiveIndex] = React.useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="premium-section reveal-block" id="faq">
      <div className="section-intro">
        <span>Ratgeber & FAQ</span>
        <h2>Wissen für Ihren Erfolg.</h2>
        <p>Häufige Fragen rund um Bewerbung, Dokumente, Arbeitsbewilligung und Arbeitsstart in der Schweiz einfach erklärt.</p>
      </div>

      <div style={{ maxWidth: '850px', margin: '0 auto', display: 'grid', gap: '0.65rem' }}>
        {faqItems.map((item, index) => {
          const isOpen = activeIndex === index;
          return (
            <div
              key={item.topic}
              className="service-module"
              style={{
                display: 'block',
                borderRadius: '0.6rem',
                padding: '0',
                transform: 'none',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                overflow: 'hidden'
              }}
              onClick={() => toggleAccordion(index)}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.35rem 1.6rem',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: '#fff'
                }}
              >
                <span>{item.topic} — {item.title}</span>
                <span style={{
                  color: 'var(--red)',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  fontSize: '1rem',
                  marginLeft: '1rem'
                }}>
                  ▼
                </span>
              </div>
              <div
                style={{
                  maxHeight: isOpen ? '350px' : '0',
                  opacity: isOpen ? 1 : 0,
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  overflow: 'hidden',
                  borderTop: isOpen ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent'
                }}
              >
                <div style={{ padding: '1.35rem 1.6rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.94rem', lineHeight: '1.65' }}>
                  {item.content}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SponsoringSection() {
  return (
    <section className="premium-section reveal-block" id="sponsoring">
      <div className="section-intro">
        <span>Engagement & Region</span>
        <h2>Gemeinsam stark in der Ostschweiz.</h2>
        <p>Als lokales Unternehmen ist uns die Verbindung zur Region St. Gallen ein Anliegen. Wir unterstützen soziale und sportliche Institutionen.</p>
      </div>
      <div className="digital-panel" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem', padding: '2.2rem 2.5rem' }}>
        <div style={{ flex: '1 1 500px' }}>
          <span className="panel-kicker">Sportliche Partnerschaft</span>
          <h3 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '0.5rem', marginBottom: '0.75rem' }}>1879-Partner des FC St. Gallen</h3>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '1.04rem', lineHeight: '1.65' }}>
            Wir stehen hinter dem FCSG und unterstützen als stolzer 1879-Partner den Traditionsclub der Ostschweiz. Ebenso engagieren wir uns aktiv im Sponsoring von regionalen Vereinen und Verbänden.
          </p>
        </div>
        <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: 'auto 0' }}>
          <div style={{
            background: 'linear-gradient(135deg, #131920 0%, #080c10 100%)',
            border: '1px solid var(--white12)',
            borderRadius: '0.5rem',
            padding: '1.25rem 2rem',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}>
            <strong style={{ display: 'block', fontSize: '1.4rem', color: 'var(--red)', textShadow: '0 0 10px rgba(229,38,46,0.3)' }}>FCSG 1879</strong>
            <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginTop: '0.2rem' }}>Offizieller Partner</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CarRentalSection() {
  return (
    <section className="premium-section reveal-block" id="autovermietung">
      <div className="section-intro">
        <span>Mobilitäts-Service</span>
        <h2>Autovermietung für Ihren Arbeitsstart.</h2>
        <p>Um Ihnen den Einstieg und die Mobilität in der Schweiz zu erleichtern, bietet Helvetic Personal günstige Mietfahrzeuge für Mitarbeitende und Privatkunden.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        {carList.map((car, i) => (
          <div
            key={car.model}
            className="why-card proof-card motion-item"
            tabIndex="0"
            style={{
              "--item-index": i,
              display: 'flex',
              flexDirection: 'column',
              padding: '1.8rem 1.6rem',
              borderRadius: '0.8rem',
              opacity: 1,
              transform: 'none'
            }}
          >
            <strong style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '0.5rem' }}>{car.model}</strong>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'block', lineHeight: '1.5' }}>{car.description}</span>
            <div style={{ marginTop: car.model === "Ford Ka" ? '0' : 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: car.model === "Ford Ka" ? '1.5rem' : '0' }}>
              <div>
                <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--red)' }}>CHF {car.price}</span>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}> / Monat</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Inkl. {car.limit} km</span>
            </div>
            {car.model === "Ford Ka" && (
              <div style={{ marginTop: 'auto', width: '100%' }}>
                <img
                  src={fordKaImg}
                  alt="Ford Ka Mietwagen"
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
                    display: 'block',
                    objectFit: 'cover'
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function ModernisationPotential() {
  const points = [
    "KI-gestütztes Job-Matching",
    "Automatisiertes Kandidaten-Onboarding",
    "Multilinguales Content-System",
    "Mobile-first Bewerbungsprozesse",
    "Digitales Bewerberportal & ATS",
    "CRM / ERP Schnittstellen-Automatisierung",
    "Conversion- und Analytics-Tracking"
  ];
  return (
    <section className="premium-section digital-section reveal-block" id="modernisierung">
      <div className="digital-panel">
        <div>
          <span>Redesign-Vorschau</span>
          <h2>Modernisierungspotenzial</h2>
          <p>
            Diese Design-Vorschau zeigt das visuelle Ziel für das Jahr 2026. Zukünftig kann die neue Helvetic Personal AG Plattform mit intelligenten Systemen zur Gewinnung und Vermittlung von Fachkräften erweitert werden.
          </p>
        </div>
        <div className="digital-list">
          {points.map((item) =>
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
        <p>Ob Bewerbung oder Personalbedarf: Helvetic Personal AG macht den Einstieg klar, schnell und persönlich.</p>
      </div>
      <div className="hero-actions">
        <a className="primary-action" href="mailto:info@helvetic-personal.ch?subject=Stellensuche">Ich suche Arbeit</a>
        <a className="secondary-action" href="mailto:info@helvetic-personal.ch?subject=Personalbedarf">Ich suche Personal</a>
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
      <AboutHelvetic />
      <TeamSection />
      <ServicesSystem />
      <BranchenExperience />
      <JobPortal />
      <LanguagesSection />
      <AdvisorSection />
      <SponsoringSection />
      <CarRentalSection />
      <ModernisationPotential />
      <FinalCta />
    </main>
  );
}
