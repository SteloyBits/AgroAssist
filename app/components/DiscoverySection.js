"use client";

import { useEffect, useRef, useState } from "react";

const ARCHIVE_CARDS = [
  {
    id: "leaf-diagnosis",
    index: "01",
    category: "SPECIMEN · DIAGNOSIS",
    name: "Leaf Diagnosis",
    image: "/images/disc-leaf.jpg",
    imageAlt: "Macro study of dewy tomato leaves beginning to show golden-yellow chlorosis",
    excerpt:
      "One morning in Ogun State, tomato leaves turn yellow. Surface likely causes, immediate care, and lasting prevention before yield slips away.",
    hoverMeta: "FIRST RESPONSE · OGUN STATE",
    layoutClass: "disc-card-1",
    tilt: "-1.3deg",
    parallax: -24,
    delay: "0ms",
    detailTitle: "Case Study: Yellowing Tomato Leaves",
    detailLead:
      "Imagine a farmer in Ogun State walking a tomato plot at dawn and finding lower leaves shifting from deep green to pale gold. When visiting an expert is not immediately possible, AgroAssist serves as the calm first point of guidance.",
    bullets: [
      "What could be causing this? — Nitrogen or iron deficiency, water stress, root compaction, or early blight patterns.",
      "What should I do? — Isolate affected foliage, balance soil moisture, verify root drainage, and apply targeted amendments.",
      "How can I prevent it? — Rotate beds between seasons, mulch to steady soil humidity, and inspect undersides weekly.",
      "What is the best time to plant tomatoes? — Align nursery transplanting with regional Nigerian rainfall rhythms.",
      "Which farming practices should I follow? — Grounded checklists retrieved straight from verified agricultural literature.",
    ],
  },
  {
    id: "advisory-engine",
    index: "02",
    category: "SYSTEM · RAG CORE",
    name: "Advisory AI",
    image: "/images/disc-advisory.jpg",
    imageAlt: "Dark botanical conservatory table with pressed specimens and brass magnifying glass",
    excerpt:
      "An assistant built on Retrieval-Augmented Generation—pairing semantic understanding with exact keyword precision so answers stay rooted in truth.",
    hoverMeta: "FASTAPI · PYDANTIC · RAG",
    layoutClass: "disc-card-2",
    tilt: "1.4deg",
    parallax: 18,
    delay: "90ms",
    detailTitle: "Intelligence Grounded in Verified Research",
    detailLead:
      "Rather than guessing, AgroAssist anchors every advisory reply in curated agricultural research and extension manuals.",
    bullets: [
      "Backend API — Python with FastAPI and strict Pydantic schemas for clean, typed advisory responses.",
      "Hybrid Retrieval — Combines dense semantic vector search with exact agricultural keyword search.",
      "Generation Layer — Retrieval-Augmented Generation (RAG) synthesizes plain-language guidance from matched passages.",
      "Frontend Interface — Lightweight HTML, CSS, and JavaScript crafted for fast field access.",
    ],
  },
  {
    id: "planting-almanac",
    index: "03",
    category: "CYCLE · SEASONALITY",
    name: "Planting Almanac",
    image: "/images/disc-almanac.jpg",
    imageAlt: "Heirloom tomatoes, dark fertile soil, and fresh sprouts under a single warm beam of light",
    excerpt:
      "Clear planting windows, nursery timing, and preventive care tuned to Nigerian soil conditions and seasonal shifts.",
    hoverMeta: "BEST PLANTING WINDOWS · NG",
    layoutClass: "disc-card-3",
    tilt: "-2.1deg",
    parallax: -14,
    delay: "160ms",
    detailTitle: "Rhythms of the Nigerian Growing Year",
    detailLead:
      "Know when to sow, transplant, irrigate, and protect each bed—reducing avoidable crop loss through timely field practice.",
    bullets: [
      "Seedbed & nursery preparation tailored for humid lowland and savannah climates.",
      "Spacing, staking, and airflow practices that reduce fungal leaf pressure.",
      "Irrigation cadence guidance across dry-season and rainy-season tomato cycles.",
      "Pre-harvest handling cues to preserve shelf life and market value.",
    ],
  },
  {
    id: "chroma-archive",
    index: "04",
    category: "MEMORY · VECTOR INDEX",
    name: "Chroma Archive",
    image: "/images/disc-archive.jpg",
    imageAlt: "Rows of dark glass specimen jars holding seeds and botanical samples in warm museum light",
    excerpt:
      "PDF research papers extracted, chunked, and preserved with structured metadata inside ChromaDB for instant field recall.",
    hoverMeta: "CHROMADB · METADATA CHUNKS",
    layoutClass: "disc-card-4",
    tilt: "1.6deg",
    parallax: 26,
    delay: "220ms",
    detailTitle: "Structured Agricultural Knowledge Base",
    detailLead:
      "Every trusted research guide passes through a careful ingestion pipeline before it ever informs a farmer's answer.",
    bullets: [
      "PDF Text Extraction — Converts dense institutional manuals and extension bulletins into clean searchable prose.",
      "Document Chunking — Splits research into coherent, context-preserving passages ideal for RAG citations.",
      "Metadata Management — Tags crop species, region, growth stage, and practice category for precise filtering.",
      "ChromaDB Vector Store — Persists embeddings locally for fast, reliable semantic similarity lookups.",
    ],
  },
  {
    id: "extension-network",
    index: "05",
    category: "FIELD · STEWARDSHIP",
    name: "Extension Companion",
    image: "/images/disc-ogun.jpg",
    imageAlt: "Misty emerald farmland rows stretching toward warm dusk light in Ogun State",
    excerpt:
      "Designed for Nigerian farmers, agricultural students, farm managers, and extension workers seeking dependable guidance anywhere.",
    hoverMeta: "FARMERS · STUDENTS · MANAGERS",
    layoutClass: "disc-card-5",
    tilt: "-0.9deg",
    parallax: -18,
    delay: "280ms",
    detailTitle: "Accessible Guidance Across Every Role",
    detailLead:
      "When traveling to an agricultural office is impractical, AgroAssist bridges the gap between field reality and academic research.",
    bullets: [
      "Nigerian Farmers — Immediate, practical answers for daily crop health and planting questions.",
      "Agricultural Students — Structured access to verified documents, research papers, and diagnostic reasoning.",
      "Farm Managers — Consistent best-practice references to guide crews and reduce seasonal losses.",
      "Extension Workers — Rapid second-opinion lookup across indexed manuals during field visits.",
    ],
  },
];

const ROLES = ["Farmer", "Student", "Farm Manager", "Extension Worker"];

export default function DiscoverySection() {
  const sectionRef = useRef(null);
  const floatRefs = useRef([]);
  const cardRefs = useRef([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [role, setRole] = useState("Farmer");
  const [signedIn, setSignedIn] = useState(false);

  // Escape handler for modals
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCard(null);
        setSignInOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll-in staggered reveals via IntersectionObserver
  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Gentle scroll-linked parallax on floating archive words & cards
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (rect.height + vh);
      const centered = Math.max(-1, Math.min(1, progress * 2 - 1));

      floatRefs.current.forEach((el) => {
        if (!el) return;
        const speed = Number(el.dataset.speed || 0);
        el.style.setProperty("--px-y", `${(centered * speed).toFixed(1)}px`);
      });

      cardRefs.current.forEach((el) => {
        if (!el) return;
        const speed = Number(el.dataset.parallax || 0);
        el.style.setProperty("--card-py", `${(centered * speed).toFixed(1)}px`);
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSignInSubmit = (event) => {
    event.preventDefault();
    setSignedIn(true);
  };

  return (
    <section
      ref={sectionRef}
      className="disc-section"
      id="discovery"
      aria-labelledby="disc-heading"
    >
      {/* Subtle atmospheric dark-nature blooms */}
      <div className="disc-ambient" aria-hidden="true" />

      {/* Oversized floating background exhibition words */}
      <div className="disc-float-layer" aria-hidden="true">
        <span
          ref={(el) => {
            floatRefs.current[0] = el;
          }}
          data-speed="-68"
          className="disc-float-word disc-fw-1"
        >
          ARCHIVE
        </span>
        <span
          ref={(el) => {
            floatRefs.current[1] = el;
          }}
          data-speed="54"
          className="disc-float-word disc-fw-2"
        >
          GUIDANCE
        </span>
        <span
          ref={(el) => {
            floatRefs.current[2] = el;
          }}
          data-speed="-42"
          className="disc-float-word disc-fw-3"
        >
          SPECIMEN
        </span>
      </div>

      <div className="disc-inner">
        {/* Editorial Intro Header */}
        <header className="disc-header">
          <div className="disc-meta-row" aria-hidden="true">
            <span className="disc-meta-chip">
              <span className="disc-meta-dot" />
              INDEX 01 — 05 · FIELD ARCHIVE
            </span>
            <span className="disc-meta-coords">7.16° N · 3.35° E · OGUN STATE, NG</span>
          </div>

          <h2 className="disc-title" id="disc-heading">
            <span className="disc-title-top">DISCOVER</span>
            <span className="disc-title-brand">AgroAssist</span>
          </h2>

          <p className="disc-intro">
            An AI-powered agricultural advisory archive built for Nigerian farmers,
            agricultural students, farm managers, and extension workers. Explore
            intelligent crop guidance, verified research retrieval, and seasonal
            practices—calm, dependable, and accessible from the first sign of change.
          </p>
        </header>

        {/* Micro journal dividers scattered lightly in composition */}
        <div className="disc-grid-wrap">
          <span className="disc-side-label disc-side-left" aria-hidden="true">
            VERIFIED KNOWLEDGE · RAG
          </span>
          <span className="disc-side-label disc-side-right" aria-hidden="true">
            SEMANTIC + KEYWORD SEARCH
          </span>

          {/* Asymmetric Editorial Archive Grid (5 Cards) */}
          <div className="disc-grid">
            {ARCHIVE_CARDS.map((card, idx) => (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-parallax={card.parallax}
                className={`disc-card ${card.layoutClass}`}
                style={{
                  "--card-tilt": card.tilt,
                  "--reveal-delay": card.delay,
                }}
              >
                <button
                  type="button"
                  className="disc-card-hit"
                  onClick={() => setSelectedCard(card)}
                  aria-label={`Explore ${card.name}`}
                >
                  <div className="disc-card-media">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="disc-card-img"
                      loading="lazy"
                    />
                    <div className="disc-card-shade" aria-hidden="true" />
                    <span className="disc-card-index" aria-hidden="true">
                      {card.index}
                    </span>
                    <span className="disc-card-reveal-meta" aria-hidden="true">
                      <span>{card.hoverMeta}</span>
                      <span className="disc-card-arrow">↗</span>
                    </span>
                  </div>

                  <div className="disc-card-body">
                    <span className="disc-card-category">{card.category}</span>
                    <h3 className="disc-card-name">{card.name}</h3>
                    <p className="disc-card-desc">{card.excerpt}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Strong Centered Sign In CTA */}
        <div className="disc-cta-wrap">
          <span className="disc-cta-eyebrow" aria-hidden="true">
            STEP INTO THE ADVISORY
          </span>
          <button
            type="button"
            className="disc-signin-btn"
            onClick={() => {
              setSignedIn(false);
              setSignInOpen(true);
            }}
          >
            <span>SIGN IN</span>
            <span className="disc-signin-arrow" aria-hidden="true">
              →
            </span>
          </button>
          <p className="disc-cta-caption">
            First-point agricultural guidance grounded in verified research documents.
          </p>
        </div>
      </div>

      {/* Exhibition Card Detail Dialog */}
      {selectedCard && (
        <div
          className="disc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disc-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCard(null);
          }}
        >
          <div className="disc-modal">
            <button
              type="button"
              className="disc-modal-close"
              aria-label="Close detail"
              onClick={() => setSelectedCard(null)}
            >
              ×
            </button>
            <div className="disc-modal-img-wrap">
              <img src={selectedCard.image} alt={selectedCard.imageAlt} />
            </div>
            <div className="disc-modal-content">
              <span className="disc-card-category">{selectedCard.category}</span>
              <h3 className="disc-modal-title" id="disc-modal-title">
                {selectedCard.detailTitle}
              </h3>
              <p className="disc-modal-lead">{selectedCard.detailLead}</p>
              <ul className="disc-modal-list">
                {selectedCard.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Dark Editorial Sign In Dialog */}
      {signInOpen && (
        <div
          className="disc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disc-signin-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSignInOpen(false);
          }}
        >
          <div className="disc-modal disc-signin-modal">
            <button
              type="button"
              className="disc-modal-close"
              aria-label="Close sign in"
              onClick={() => setSignInOpen(false)}
            >
              ×
            </button>
            <span className="disc-card-category">PORTAL · ACCESS</span>
            <h3 className="disc-modal-title" id="disc-signin-title">
              Sign in to AgroAssist
            </h3>
            <p className="disc-modal-lead">
              Select your field role to open tailored agricultural guidance backed by
              our verified research archive.
            </p>

            {!signedIn ? (
              <form className="disc-signin-form" onSubmit={handleSignInSubmit}>
                <div className="disc-role-row" role="group" aria-label="Select role">
                  {ROLES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`disc-role-pill ${role === item ? "is-active" : ""}`}
                      onClick={() => setRole(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <input
                  className="disc-input"
                  type="email"
                  name="email"
                  placeholder="Email address"
                  required
                />
                <input
                  className="disc-input"
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                />
                <button type="submit" className="disc-signin-submit">
                  Continue as {role} →
                </button>
              </form>
            ) : (
              <div className="disc-signin-success">
                Welcome back, {role}. Your AgroAssist advisory workspace is ready.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
