"use client";

import Link from "next/link";
import BotanicalLogo from "./BotanicalLogo";

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  visualImage = "/images/disc-ogun.jpg",
  visualAlt = "Misty emerald farmland rows at dusk in Ogun State",
  visualCaptionTitle = "Verified agricultural guidance, always within reach.",
  visualCaptionBody = "Built for Nigerian farmers, agricultural students, farm managers, and extension workers—powered by hybrid RAG retrieval and ChromaDB.",
  switchPrompt,
  switchLabel,
  switchHref,
  children,
}) {
  return (
    <div className="auth-page">
      {/* Left Editorial Visual Panel */}
      <aside className="auth-visual-panel" aria-label="AgroAssist showcase">
        <img src={visualImage} alt={visualAlt} className="auth-visual-img" />
        <div className="auth-visual-overlay" aria-hidden="true" />

        <div className="auth-visual-content">
          <Link href="/" className="auth-brand-mark" aria-label="Back to AgroAssist home">
            <span className="auth-logo-chip">
              <BotanicalLogo size={26} />
            </span>
            <span className="auth-brand-text">
              <span className="auth-brand-agro">Agro</span>Assist
            </span>
          </Link>

          <div className="auth-visual-copy">
            <span className="auth-visual-kicker">
              7.16° N · OGUN STATE, NIGERIA
            </span>
            <h2 className="auth-visual-heading">{visualCaptionTitle}</h2>
            <p className="auth-visual-body">{visualCaptionBody}</p>
            <div className="auth-visual-meta">
              <span>RAG ADVISORY</span>
              <span aria-hidden="true">·</span>
              <span>CHROMADB</span>
              <span aria-hidden="true">·</span>
              <span>FASTAPI</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Mint-to-Cream Form Panel */}
      <main className="auth-form-panel">
        <header className="auth-form-topbar">
          <Link href="/" className="auth-back-link">
            <span aria-hidden="true">←</span>
            <span>Back to home</span>
          </Link>

          <div className="auth-mobile-brand">
            <BotanicalLogo size={28} />
            <span>AgroAssist</span>
          </div>

          <Link href={switchHref} className="auth-switch-top">
            {switchLabel}
          </Link>
        </header>

        <div className="auth-card-wrap">
          <div className="auth-card">
            <span className="auth-eyebrow">{eyebrow}</span>
            <h1 className="auth-title">{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>

            {children}

            <p className="auth-switch-footer">
              {switchPrompt}{" "}
              <Link href={switchHref} className="auth-switch-link">
                {switchLabel}
              </Link>
            </p>
          </div>
        </div>

        <footer className="auth-form-footer">
          © 2026 AgroAssist · First-Point Agricultural Advisory
        </footer>
      </main>
    </div>
  );
}
