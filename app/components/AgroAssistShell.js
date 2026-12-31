"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BotanicalLogo from "./BotanicalLogo";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "product", label: "Product" },
];

const PANEL_CONTENT = {
  crops: {
    tag: "Crop Assistance",
    title: "Help your Crops",
    text: "Share your field location and crop details to receive tailored care guidance, soil insights, and seasonal harvest recommendations.",
    cta: "Request Crop Guide",
    fields: [
      { name: "name", placeholder: "Your name or farm name", type: "text" },
      { name: "crop", placeholder: "Primary crop (e.g., groundnuts, rice, tea)", type: "text" },
      { name: "email", placeholder: "Email address", type: "email" },
    ],
    success: "Your crop assistance request has been logged. We will follow up shortly.",
  },
  harvests: {
    tag: "Marketplace",
    title: "Buy Harvests",
    text: "Reserve farm-direct seasonal harvests from verified growers. Let us know what quantities you are sourcing and your preferred delivery window.",
    cta: "Browse Availability",
    fields: [
      { name: "name", placeholder: "Buyer or company name", type: "text" },
      { name: "produce", placeholder: "Harvest interest & volume", type: "text" },
      { name: "email", placeholder: "Work email", type: "email" },
    ],
    success: "Thanks! Our harvest desk has received your inquiry.",
  },
  contact: {
    tag: "Get in Touch",
    title: "Contact us",
    text: "Reach the AgroAssist team for partnerships, wholesale harvests, or custom field support.",
    cta: "Send Message",
    fields: [
      { name: "name", placeholder: "Full name", type: "text" },
      { name: "email", placeholder: "Email address", type: "email" },
      { name: "message", placeholder: "How can we help?", type: "text" },
    ],
    success: "Message received. Thank you for reaching out to AgroAssist.",
  },
  product: {
    tag: "Product",
    title: "Precision meets wonder",
    text: "AgroAssist pairs living landscape intelligence with straightforward tools for crop care, soil rhythm tracking, and direct harvest sourcing.",
  },
  resources: {
    tag: "Resources",
    title: "Seasonal field notes",
    text: "Explore growing calendars, moisture checklists, and post-harvest storage guides crafted for growers and wholesale buyers alike.",
  },
  blog: {
    tag: "Blog",
    title: "Stories from the land",
    text: "Dispatches on regenerative fields, curious ecosystems, and the people stewarding each harvest across the region.",
  },
  about: {
    tag: "About us",
    title: "Stewards of the living field",
    text: "AgroAssist exists to bridge resilient growers with mindful buyers through calm, transparent technology rooted in respect for the land.",
  },
};

export default function AgroAssistShell({ mapSlot }) {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalKey, setModalKey] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef(null);
  const revealRef = useRef(null);
  const glowRef = useRef(null);
  const spotStateRef = useRef({
    active: false,
    targetX: -9999,
    targetY: -9999,
    currentX: -9999,
    currentY: -9999,
    rafId: null,
  });

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setModalKey(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const state = spotStateRef.current;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reducedMotion ? 1 : 0.14;

    const applyPosition = (x, y) => {
      const px = `${x.toFixed(1)}px`;
      const py = `${y.toFixed(1)}px`;
      if (revealRef.current) {
        revealRef.current.style.setProperty("--spot-x", px);
        revealRef.current.style.setProperty("--spot-y", py);
      }
      if (glowRef.current) {
        glowRef.current.style.setProperty("--spot-x", px);
        glowRef.current.style.setProperty("--spot-y", py);
      }
    };

    const tick = () => {
      const dx = state.targetX - state.currentX;
      const dy = state.targetY - state.currentY;
      state.currentX += dx * ease;
      state.currentY += dy * ease;

      applyPosition(state.currentX, state.currentY);

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        state.currentX = state.targetX;
        state.currentY = state.targetY;
        applyPosition(state.currentX, state.currentY);
        state.rafId = null;
      }
    };

    const setVisibility = (visible) => {
      if (revealRef.current) {
        revealRef.current.dataset.visible = visible ? "true" : "false";
      }
      if (glowRef.current) {
        glowRef.current.dataset.visible = visible ? "true" : "false";
      }
    };

    const handleMove = (event) => {
      if (event.pointerType === "touch") return;
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      state.targetX = x;
      state.targetY = y;

      if (!state.active) {
        state.active = true;
        state.currentX = x;
        state.currentY = y;
        applyPosition(x, y);
        setVisibility(true);
      }

      if (!state.rafId) {
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleLeave = () => {
      state.active = false;
      setVisibility(false);
    };

    const hero = heroRef.current;
    if (!hero) return undefined;

    hero.addEventListener("pointermove", handleMove);
    hero.addEventListener("pointerenter", handleMove);
    hero.addEventListener("pointerleave", handleLeave);

    return () => {
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerenter", handleMove);
      hero.removeEventListener("pointerleave", handleLeave);
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    };
  }, []);

  const openModal = (key) => {
    setSubmitted(false);
    setMobileOpen(false);
    setModalKey(key);
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    setMobileOpen(false);
    if (id !== "home") {
      openModal(id);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const activePanel = modalKey ? PANEL_CONTENT[modalKey] : null;

  return (
    <div className="agro-page" id="home" ref={heroRef}>
      {/* Cursor-following Reveal Layer (above background, below all UI/text/nav) */}
      <div
        ref={revealRef}
        className="agro-reveal-layer"
        data-visible="false"
        aria-hidden="true"
      />
      <div
        ref={glowRef}
        className="agro-reveal-glow"
        data-visible="false"
        aria-hidden="true"
      />

      {/* Floating Pill Header */}
      <header className="agro-header-wrap">
        <nav className="agro-nav" aria-label="Primary navigation">
          <ul className="agro-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="agro-nav-link"
                  aria-current={activeNav === item.id ? "page" : undefined}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="agro-nav-right">
            <button
              type="button"
              className="agro-nav-link"
              onClick={() => handleNavClick("about")}
            >
              About us
            </button>
            <button
              type="button"
              className="agro-nav-cta"
              onClick={() => openModal("contact")}
            >
              Contact us
            </button>
            <button
              type="button"
              className="agro-menu-toggle"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Split Hero */}
      <main className="agro-hero">
        <section className="agro-copy" aria-labelledby="agro-title">
          <h1 className="agro-headline" id="agro-title">
            <span className="agro-headline-agro">Agro</span>
            <span className="agro-headline-assist">Assist</span>
          </h1>

          <p className="agro-supporting">
            Enter a world where{" "}
            <span className="agro-supporting-accent">creatures come alive</span>
          </p>

          <p className="agro-description">
            An immersive world of curious creatures, magical places, and stories
            waiting to be discovered.
          </p>

          <div className="agro-cta-row">
            <button
              type="button"
              className="agro-btn-primary"
              onClick={() => openModal("crops")}
            >
              <span>Help your Crops</span>
              <span className="agro-btn-arrow" aria-hidden="true">
                →
              </span>
            </button>

            <button
              type="button"
              className="agro-btn-secondary"
              onClick={() => openModal("harvests")}
            >
              <span>Buy Harvests</span>
              <span className="agro-btn-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </section>

        <div className="agro-visual">{mapSlot}</div>
      </main>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="agro-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <div className="agro-mobile-panel">
            <div className="agro-mobile-header">
              <BotanicalLogo size={34} />
              <button
                type="button"
                className="agro-menu-toggle"
                style={{ display: "inline-flex" }}
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <ul className="agro-mobile-links">
              {[...NAV_ITEMS, { id: "about", label: "About us" }].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="agro-mobile-link"
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="agro-drawer-divider" aria-hidden="true" />

            <div className="agro-drawer-auth">
              <span className="agro-drawer-auth-label">Account</span>
              <Link
                href="/chat"
                className="agro-btn-primary agro-drawer-auth-btn"
                onClick={() => setMobileOpen(false)}
              >
                <span>AI Assistant</span>
                <span className="agro-btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link
                href="/login"
                className="agro-btn-secondary agro-drawer-auth-btn"
                onClick={() => setMobileOpen(false)}
              >
                <span>Log in</span>
                <span className="agro-btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link
                href="/signup"
                className="agro-btn-secondary agro-drawer-auth-btn"
                onClick={() => setMobileOpen(false)}
              >
                <span>Sign up</span>
                <span className="agro-btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>

            <button
              type="button"
              className="agro-drawer-contact"
              onClick={() => openModal("contact")}
            >
              Contact us
            </button>
          </div>
        </div>
      )}

      {/* Minimal Editorial Dialog */}
      {activePanel && (
        <div
          className="agro-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="agro-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalKey(null);
          }}
        >
          <div className="agro-modal">
            <button
              type="button"
              className="agro-modal-close"
              aria-label="Close dialog"
              onClick={() => setModalKey(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <span className="agro-modal-tag">{activePanel.tag}</span>
            <h2 className="agro-modal-title" id="agro-modal-title">
              {activePanel.title}
            </h2>
            <p className="agro-modal-text">{activePanel.text}</p>

            {activePanel.fields && !submitted && (
              <form className="agro-form-grid" onSubmit={handleSubmit}>
                {activePanel.fields.map((field) => (
                  <input
                    key={field.name}
                    className="agro-input"
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required
                  />
                ))}
                <button
                  type="submit"
                  className="agro-btn-primary"
                  style={{ width: "100%", marginTop: "6px" }}
                >
                  <span>{activePanel.cta}</span>
                  <span className="agro-btn-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>
            )}

            {activePanel.fields && submitted && (
              <div className="agro-modal-confirm">{activePanel.success}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
