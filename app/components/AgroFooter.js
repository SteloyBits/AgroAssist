export default function AgroFooter() {
  return (
    <footer className="foot-section" aria-label="AgroAssist Footer">
      <div className="foot-top-rule" aria-hidden="true" />

      <div className="foot-inner">
        {/* Editorial Upper Columns */}
        <div className="foot-upper">
          <div className="foot-statement-col">
            <span className="foot-kicker">EDITION 01 · NIGERIAN AGRICULTURE</span>
            <p className="foot-statement">
              Making reliable agricultural knowledge effortless to reach—an
              intelligent first point of guidance for growers, students, farm
              managers, and extension workers across every season.
            </p>
            <p className="foot-stack">
              HTML · CSS · JavaScript · Python · FastAPI · Pydantic · RAG · ChromaDB
            </p>
          </div>

          <nav className="foot-col" aria-label="Footer navigation">
            <span className="foot-col-label">EXPLORE</span>
            <ul className="foot-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#story-threshold">Threshold</a>
              </li>
              <li>
                <a href="#discovery">Discovery</a>
              </li>
              <li>
                <a href="#discovery">Advisory Archive</a>
              </li>
            </ul>
          </nav>

          <div className="foot-col">
            <span className="foot-col-label">CONNECT</span>
            <ul className="foot-links">
              <li>
                <a href="https://x.com" target="_blank" rel="noreferrer">
                  X / Twitter ↗
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Oversized Art-Book Wordmark */}
        <div className="foot-wordmark-wrap" aria-hidden="true">
          <div className="foot-wordmark">AgroAssist</div>
        </div>

        {/* Colophon Copyright Line */}
        <div className="foot-bottom">
          <span>© 2026 AgroAssist. All rights reserved.</span>
          <span className="foot-bottom-mid">
            Verified Research · First-Point Field Advisory
          </span>
          <a href="#home" className="foot-back-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
