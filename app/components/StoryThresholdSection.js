"use client";

import { useEffect, useRef } from "react";

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function rangeProgress(p, start, end) {
  return clamp01((p - start) / (end - start));
}

// Staggered exit configurations for the "organized chaos" editorial fragments
const FRAGMENT_MOTION = [
  // 0: Top-left pill tag
  { start: 0.04, end: 0.36, tx: -120, ty: -90, rot: -10, scale: 0.86 },
  // 1: Top-left oversized italic "Threshold"
  { start: 0.08, end: 0.46, tx: -190, ty: -56, rot: -5, scale: 0.92 },
  // 2: Mid-left specimen caption
  { start: 0.14, end: 0.54, tx: -165, ty: 24, rot: 8, scale: 0.9 },
  // 3: Lower-left micro-manifesto
  { start: 0.18, end: 0.58, tx: -145, ty: 95, rot: -9, scale: 0.88 },
  // 4: Lower-left green badge
  { start: 0.06, end: 0.4, tx: -110, ty: 120, rot: -18, scale: 0.78 },
  // 5: Top-right circular botanical stamp
  { start: 0.05, end: 0.42, tx: 135, ty: -95, rot: 36, scale: 0.8 },
  // 6: Top-right oversized numeral "01"
  { start: 0.11, end: 0.5, tx: 185, ty: -42, rot: 7, scale: 1.08 },
  // 7: Mid-right golden italic phrase
  { start: 0.16, end: 0.56, tx: 165, ty: 16, rot: 6, scale: 0.9 },
  // 8: Lower-right light passage card
  { start: 0.2, end: 0.62, tx: 155, ty: 108, rot: 10, scale: 0.86 },
  // 9: Subtle scroll hint at bottom
  { start: 0.01, end: 0.2, tx: 0, ty: 38, rot: 0, scale: 0.94 },
];

export default function StoryThresholdSection() {
  const trackRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const vignetteRef = useRef(null);
  const fragRefs = useRef([]);

  useEffect(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    const vignette = vignetteRef.current;
    if (!track || !frame || !img) return undefined;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lerpFactor = reducedMotion ? 1 : 0.14;

    let targetP = 0;
    let currentP = 0;
    let rafId = null;

    // Cache viewport & initial 9:16 portrait dimensions
    const getDimensions = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let initW;
      if (vw >= 1024) {
        initW = Math.min(vw * 0.195, vh * 0.56 * (9 / 16), 278);
      } else if (vw >= 640) {
        initW = Math.min(vw * 0.34, vh * 0.52 * (9 / 16), 250);
      } else {
        initW = Math.min(vw * 0.48, vh * 0.46 * (9 / 16), 210);
      }
      initW = Math.max(initW, 150);
      const initH = initW * (16 / 9);
      return { vw, vh, initW, initH };
    };

    let dims = getDimensions();

    const applyProgress = (p) => {
      // Image expands smoothly between 0.06 and 0.90, then holds full-bleed 0.90 -> 1.0
      const expandRaw = rangeProgress(p, 0.04, 0.9);
      const expand = easeInOutCubic(expandRaw);

      const width = dims.initW + (dims.vw - dims.initW) * expand;
      const height = dims.initH + (dims.vh - dims.initH) * expand;
      const radius = (1 - Math.pow(expand, 1.4)) * 12;
      const borderAlpha = Math.max(0, (1 - expand * 1.65) * 0.22);

      // Subtle vertical parallax on entry that settles dead-center at full screen
      const parallaxY = (1 - expand) * (1 - p * 1.4) * 14;

      frame.style.width = `${width.toFixed(1)}px`;
      frame.style.height = `${height.toFixed(1)}px`;
      frame.style.borderRadius = `${radius.toFixed(2)}px`;
      frame.style.borderColor = `rgba(222, 203, 158, ${borderAlpha.toFixed(3)})`;
      frame.style.transform = `translate3d(-50%, calc(-50% + ${parallaxY.toFixed(1)}px), 0)`;

      // Subtle inner cinematic dolly zoom & doorway light bloom
      const imgScale = 1.14 - expand * 0.14;
      const imgBrightness = 0.92 + expand * 0.09;
      img.style.transform = `scale(${imgScale.toFixed(4)})`;
      img.style.filter = `brightness(${imgBrightness.toFixed(3)})`;

      // Soft exhibition vignette fades away cleanly as image fills the screen
      if (vignette) {
        vignette.style.opacity = `${Math.max(0, 0.42 - expand * 0.42).toFixed(3)}`;
      }

      // Animate every editorial fragment out with staggered fades, drifts, rotations & scales
      FRAGMENT_MOTION.forEach((cfg, idx) => {
        const el = fragRefs.current[idx];
        if (!el) return;
        const fp = easeOutCubic(rangeProgress(p, cfg.start, cfg.end));
        const opacity = 1 - fp;
        const tx = cfg.tx * fp;
        const ty = cfg.ty * fp;
        const rot = cfg.rot * fp;
        const scale = 1 + (cfg.scale - 1) * fp;
        const baseTransform = el.dataset.baseTransform || "";
        const blur = fp * 5;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `${baseTransform} translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
        el.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
      });
    };

    const computeTargetProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      targetP = clamp01(-rect.top / scrollable);
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) > 0.0004) {
        currentP += diff * lerpFactor;
        applyProgress(currentP);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentP = targetP;
        applyProgress(currentP);
        rafId = null;
      }
    };

    const onScroll = () => {
      computeTargetProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      dims = getDimensions();
      computeTargetProgress();
      currentP = targetP;
      applyProgress(currentP);
    };

    // Initial paint
    computeTargetProgress();
    currentP = targetP;
    applyProgress(currentP);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const setFragRef = (idx) => (el) => {
    fragRefs.current[idx] = el;
  };

  return (
    <section
      ref={trackRef}
      className="story-track"
      id="story-threshold"
      aria-label="AgroAssist visual exhibition: The Threshold"
    >
      <div className="story-sticky">
        {/* Expanding Center 9:16 → Fullscreen Doorway Image */}
        <div ref={frameRef} className="story-frame">
          <img
            ref={imgRef}
            src="/images/threshold-door.jpg"
            alt="A sunlit open doorway leading from a quiet room onto an orchard path framed by trees"
            className="story-image"
            loading="eager"
          />
          <div ref={vignetteRef} className="story-vignette" aria-hidden="true" />
        </div>

        {/* Editorial "Organized Chaos" Surrounding Fragments */}
        <div className="story-fragments" aria-hidden="true">
          {/* 0: Top-left pill tag */}
          <div
            ref={setFragRef(0)}
            data-base-transform="rotate(-4deg)"
            className="story-frag story-frag-0 story-pill-gold"
          >
            PLATE 01 · ARCHIVE
          </div>

          {/* 1: Top-left oversized editorial serif */}
          <div
            ref={setFragRef(1)}
            data-base-transform="rotate(-2deg)"
            className="story-frag story-frag-1 story-display-italic"
          >
            Threshold
          </div>

          {/* 2: Mid-left specimen caption */}
          <div
            ref={setFragRef(2)}
            data-base-transform="rotate(2deg)"
            className="story-frag story-frag-2 story-specimen"
          >
            <span className="story-dot" />
            <span>
              <strong>OPEN ENTRY · DAWN</strong>
              <br />
              Quiet interior yielding to canopy light
            </span>
          </div>

          {/* 3: Lower-left micro-manifesto */}
          <p
            ref={setFragRef(3)}
            data-base-transform="rotate(-3deg)"
            className="story-frag story-frag-3 story-manifesto"
          >
            Every living world begins with a single door left quietly ajar.
          </p>

          {/* 4: Lower-left forest badge */}
          <div
            ref={setFragRef(4)}
            data-base-transform="rotate(-8deg)"
            className="story-frag story-frag-4 story-badge-green"
          >
            LIVING FIELDS
          </div>

          {/* 5: Top-right circular botanical stamp */}
          <div
            ref={setFragRef(5)}
            data-base-transform="rotate(10deg)"
            className="story-frag story-frag-5 story-stamp"
          >
            <svg viewBox="0 0 110 110" width="96" height="96">
              <defs>
                <path
                  id="storyStampPath"
                  d="M 55,55 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
              <circle
                cx="55"
                cy="55"
                r="49"
                fill="none"
                stroke="rgba(143,209,166,0.34)"
                strokeWidth="1"
              />
              <text
                fill="rgba(244,241,232,0.72)"
                fontSize="8.3"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#storyStampPath" startOffset="4%">
                  AGRO · ASSIST · LIVING WORLD ·
                </textPath>
              </text>
              <circle cx="55" cy="55" r="4" fill="#d9ae45" />
            </svg>
          </div>

          {/* 6: Top-right oversized outline numeral */}
          <div
            ref={setFragRef(6)}
            data-base-transform="rotate(4deg)"
            className="story-frag story-frag-6 story-numeral"
          >
            01
          </div>

          {/* 7: Mid-right antique gold italic phrase */}
          <div
            ref={setFragRef(7)}
            data-base-transform="rotate(3deg)"
            className="story-frag story-frag-7 story-gold-note"
          >
            “step beyond the familiar row”
          </div>

          {/* 8: Lower-right dark-glass data card */}
          <div
            ref={setFragRef(8)}
            data-base-transform="rotate(4deg)"
            className="story-frag story-frag-8 story-glass-card"
          >
            <span className="story-card-kicker">LIGHT PASSAGE · 06:42</span>
            <span className="story-card-line" />
            <span className="story-card-body">
              Morning warmth filtering through oak canopy onto stone path.
            </span>
          </div>

          {/* 9: Minimal scroll cue */}
          <div
            ref={setFragRef(9)}
            data-base-transform="translateX(-50%)"
            className="story-frag story-frag-9 story-scroll-cue"
          >
            <span>SCROLL TO ENTER</span>
            <span className="story-cue-arrow">↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
