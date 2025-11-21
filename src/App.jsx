import { useState, useEffect, useMemo } from "react";
import "./index.css";
import logo from "./assets/logo-irah.png";
import grungeLogo from "./assets/Grunge_Logo_with_Coffee_Emblem-removebg-preview.png";
import { covers } from "./data/covers";

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Shuffle array but keep the marked "new" cover at the top
function shuffleArrayKeepNew(array) {
  if (array.length <= 1) return array;

  // Find the cover marked as "new"
  const newCoverIndex = array.findIndex(cover => cover.isNew === true);

  if (newCoverIndex === -1) {
    // If no cover is marked as new, just shuffle all
    return shuffleArray(array);
  }

  // Separate the new cover from the rest
  const newCover = array[newCoverIndex];
  const otherCovers = array.filter((_, index) => index !== newCoverIndex);

  // Shuffle the rest
  const shuffledRest = shuffleArray(otherCovers);

  // Return new cover first, then shuffled rest
  return [newCover, ...shuffledRest];
}

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [visibleCovers, setVisibleCovers] = useState(new Set());

  // Shuffle covers but keep the one marked as "new" pinned at the top
  const shuffledCovers = useMemo(() => shuffleArrayKeepNew(covers), []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 600);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setShowScrollTop(currentScrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for scroll-triggered animations (especially on mobile)
    const observerOptions = {
      root: null,
      rootMargin: isMobile ? '50px' : '100px', // Trigger earlier on mobile
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const coverId = entry.target.getAttribute('data-cover-id');
          if (coverId) {
            setVisibleCovers((prev) => new Set(prev).add(coverId));
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all cover cards
    const coverCards = document.querySelectorAll('.cover-card');
    coverCards.forEach((card) => {
      observer.observe(card);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
      observer.disconnect();
    };
  }, [isMobile]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="app">
      {/* Minimal floating nav */}
      <nav className="floating-nav">
        <a href="#top" className="nav-brand">SCL</a>
        <a href="#covers" className="nav-link">Covers</a>
        <a href="#contact" className="nav-link">→</a>
      </nav>

      {/* Hero - compact and bold */}
      <section id="top" className="hero-compact">
        <div className="hero-content">
          <div
            className="hero-logo-wrapper"
            style={{ transform: !isMobile ? `translateY(${scrollY * 0.3}px)` : 'none' }}
          >
            <img src={logo} alt="IRAH" className="hero-logo-img" />
          </div>
          <div className="hero-text-compact">
            <h1 className="hero-title">
              <span className="title-line">Story</span>
              <span className="title-line title-offset">Cover Lab</span>
            </h1>
            <p className="hero-tagline">Buchcover, die keine Stockfoto-Kopie sind.</p>
            <p className="hero-description">
              Dunkel. Klar. Manchmal rockig. Immer einprägsam.<br />
              Covers, die im Thumbnail funktionieren und gedruckt im Regal unverwechselbar sind.
            </p>
          </div>
        </div>
      </section>

      {/* About - integrated into hero area */}
      <section className="about-compact">
        <div className="about-content">
          <p className="about-intro">
            Ich bin <strong>Ira</strong> – Designerin, Frontend-Entwicklerin,
            jemand, der Musik viel zu ernst nimmt. Mein Kopf hängt zwischen Code,
            Konzertbühne und Buchregal.
          </p>
          <p className="about-detail">
            Tagsüber baue ich Interfaces, nachts bastle ich an Bildern,
            die eher nach Album-Cover als nach Büroflur aussehen.
          </p>
        </div>
      </section>

      {/* Covers - elegant gallery */}
      <section id="covers" className="covers-section">
        <div className="covers-header">
          <h2 className="section-title">Covers</h2>
          <p className="section-subtitle">Eine Auswahl. Jedes Cover ist eine Antwort auf eine Geschichte.</p>
        </div>
        <div className="covers-gallery">
          {shuffledCovers.map((cover, idx) => {
            const isPinned = cover.isNew === true;
            return (
              <article
                key={cover.id}
                data-cover-id={cover.id}
                className={`cover-card ${visibleCovers.has(cover.id) ? 'visible' : ''} ${isPinned ? 'cover-pinned' : ''}`}
                style={{ '--delay': idx * 0.15, '--index': idx }}
              >
                <div className="cover-card-inner">
                  {isPinned && (
                    <div className="cover-pin-badge">
                      <span className="pin-icon">⚡</span>
                      <span className="pin-label">In Arbeit</span>
                    </div>
                  )}
                  <div className="cover-visual">
                    <img
                      src={cover.image}
                      alt={`Cover: ${cover.title} von ${cover.author}`}
                      className="cover-img"
                    />
                    <div className="cover-overlay"></div>
                  </div>
                  <div className="cover-details">
                    <div className="cover-meta">
                      <span className="cover-genre-tag">{cover.genre}</span>
                      <span className="cover-role-tag">{cover.role}</span>
                    </div>
                    <h3 className="cover-title">{cover.title}</h3>
                    <p className="cover-author-name">{cover.author}</p>
                    <p className="cover-description">{cover.vibe}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process - minimal */}
      <section className="process-compact">
        <h2 className="section-title-small">Wie es läuft</h2>
        <div className="process-list">
          <div className="process-item">
            <span className="process-number">01</span>
            <div>
              <h3>Story & Zielgruppe</h3>
              <p>Aus deiner Zusammenfassung, dem Genre und der Zielgruppe forme ich ein erstes Gefühl dafür, wie dein Buch sich anfühlen soll.</p>
            </div>
          </div>
          <div className="process-item">
            <span className="process-number">02</span>
            <div>
              <h3>Mood & Richtung</h3>
              <p>Farben, Formen, Typo-Ideen. Manchmal auch Songs, die vom Gefühl her passen.</p>
            </div>
          </div>
          <div className="process-item">
            <span className="process-number">03</span>
            <div>
              <h3>Entwurf</h3>
              <p>Wir arbeiten mit einer fokussierten Auswahl an Entwürfen und schärfen konsequent das weiter, was sich nach deinem Buch anfühlt.</p>
            </div>
          </div>
          <div className="process-item">
            <span className="process-number">04</span>
            <div>
              <h3>Finale Dateien</h3>
              <p>Druckfertig, eBook-Version, Mockups für Social Media auf Wunsch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact - bold CTA */}
      <section id="contact" className="contact-section">
        <div className="contact-content">
          <h2 className="contact-title">Erzähl mir von deinem Buch</h2>
          <p className="contact-text">
            3–5 Sätze zu deiner Geschichte, Genre, Zielgruppe.
            Plus 2–3 Covers, die du magst (oder schrecklich findest).
          </p>
          <a
            href="mailto:hello@myrina.de?subject=Story Cover Lab – Buchprojekt"
            className="contact-btn"
          >
            E-Mail schreiben
          </a>
        </div>
      </section>

      {/* Footer - minimal */}
      <footer className="site-footer-minimal">
        <small>© {new Date().getFullYear()} IRAH · myrina.de</small>
      </footer>

      {/* Scroll to Top Button */}
      <button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <img src={grungeLogo} alt="IRAH" className="scroll-top-logo" />
      </button>
    </div>
  );
}

export default App;
