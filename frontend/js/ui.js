/**
 * AgroAssist UI & Interaction Controller (Vanilla ES6+).
 *
 * Owner: Frontend Dev 1 (Person 1 — UI/UX & Layout).
 * Zero dummy data, zero fake names, zero canned AI replies.
 */

import { INDIA_PATHS, INDIA_VIEW_BOX } from "./india-map.js";
import { API_BASE_URL, sendChatQuery } from "./api.js";

const imgUrl = (filename) => new URL(`../assets/images/${filename}`, import.meta.url).href;

const BOTANICAL_LOGO_SVG = (size = 34) => `
  <svg width="${size}" height="${size}" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g stroke="#2f2a22" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M32 45C27 36 27 21 32 10C37 21 37 36 32 45Z" fill="#e8e1d0" />
      <path d="M32 45C23 39 17 26 20 14C28 21 31 34 32 45Z" fill="#f5efe2" />
      <path d="M32 45C41 39 47 26 44 14C36 21 33 34 32 45Z" fill="#f5efe2" />
      <path d="M32 45C20 42 10 34 10 22C21 25 28 34 32 45Z" fill="#fbf8f0" />
      <path d="M32 45C44 42 54 34 54 22C43 25 36 34 32 45Z" fill="#fbf8f0" />
      <path d="M32 45C19 46 8 42 6 33C17 32 26 37 32 45Z" fill="#fffdf8" />
      <path d="M32 45C45 46 56 42 58 33C47 32 38 37 32 45Z" fill="#fffdf8" />
      <circle cx="32" cy="45" r="2.6" fill="#2f2a22" />
    </g>
  </svg>
`;

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* =========================================================
   Shared Botanical Logos
   ========================================================= */
function initLogos() {
  document.querySelectorAll("[data-agro-logo]").forEach((el) => {
    const size = Number(el.dataset.size || 34);
    el.innerHTML = BOTANICAL_LOGO_SVG(size);
  });
}

/* =========================================================
   Landing Hero: India Map Mask, Spotlight, Drawer & Modals
   ========================================================= */
const HERO_PANELS = {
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
    success: "Your crop assistance request has been logged.",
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
    success: "Your harvest inquiry has been recorded.",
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
  about: {
    tag: "About us",
    title: "Stewards of the living field",
    text: "AgroAssist exists to bridge resilient growers with mindful buyers through calm, transparent technology rooted in respect for the land.",
  },
};

function initIndiaMap() {
  const host = document.getElementById("india-map-mount");
  if (!host) return;

  const paths = INDIA_PATHS.map(
    (loc) =>
      `<path d="${loc.d}" fill="#ffffff" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" />`
  ).join("");

  host.innerHTML = `
    <div class="agro-map-frame">
      <svg
        class="agro-map-svg"
        viewBox="${INDIA_VIEW_BOX}"
        role="img"
        aria-label="Sunlit terraced farmland framed within the silhouette of India"
      >
        <defs>
          <mask id="agro-india-silhouette" maskUnits="userSpaceOnUse" x="0" y="0" width="612" height="696">
            <rect x="0" y="0" width="612" height="696" fill="#000000" />
            ${paths}
          </mask>
          <linearGradient id="agro-sun-tint" x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.45" />
            <stop offset="48%" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="100%" stop-color="#1b5e20" stop-opacity="0.16" />
          </linearGradient>
        </defs>
        <g mask="url(#agro-india-silhouette)">
          <image
            href="${imgUrl("bg-image-1.jpg")}"
            x="0"
            y="0"
            width="612"
            height="696"
            preserveAspectRatio="xMidYMid slice"
          />
          <rect x="0" y="0" width="612" height="696" fill="url(#agro-sun-tint)" style="mix-blend-mode: soft-light;" />
        </g>
      </svg>
    </div>
  `;
}

function initHero() {
  const hero = document.getElementById("home");
  if (!hero) return;

  initIndiaMap();

  // Cursor-following 260px radial-gradient spotlight reveal
  const reveal = hero.querySelector(".agro-reveal-layer");
  const glow = hero.querySelector(".agro-reveal-glow");
  if (reveal && glow) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduced ? 1 : 0.14;
    const state = {
      active: false,
      targetX: -9999,
      targetY: -9999,
      currentX: -9999,
      currentY: -9999,
      rafId: null,
    };

    const applyPos = (x, y) => {
      const px = `${x.toFixed(1)}px`;
      const py = `${y.toFixed(1)}px`;
      reveal.style.setProperty("--spot-x", px);
      reveal.style.setProperty("--spot-y", py);
      glow.style.setProperty("--spot-x", px);
      glow.style.setProperty("--spot-y", py);
    };

    const setVis = (visible) => {
      const val = visible ? "true" : "false";
      reveal.dataset.visible = val;
      glow.dataset.visible = val;
    };

    const tick = () => {
      const dx = state.targetX - state.currentX;
      const dy = state.targetY - state.currentY;
      state.currentX += dx * ease;
      state.currentY += dy * ease;
      applyPos(state.currentX, state.currentY);

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        state.currentX = state.targetX;
        state.currentY = state.targetY;
        applyPos(state.currentX, state.currentY);
        state.rafId = null;
      }
    };

    const handleMove = (event) => {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      state.targetX = x;
      state.targetY = y;
      if (!state.active) {
        state.active = true;
        state.currentX = x;
        state.currentY = y;
        applyPos(x, y);
        setVis(true);
      }
      if (!state.rafId) state.rafId = window.requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      state.active = false;
      setVis(false);
    };

    hero.addEventListener("pointermove", handleMove);
    hero.addEventListener("pointerenter", handleMove);
    hero.addEventListener("pointerleave", handleLeave);
  }

  // Mobile/Desktop hamburger drawer
  const drawer = document.getElementById("hero-drawer");
  const openBtn = document.getElementById("hero-menu-open");
  const closeBtn = document.getElementById("hero-menu-close");
  const modalBackdrop = document.getElementById("hero-modal-backdrop");
  const modalBody = document.getElementById("hero-modal-body");
  const modalClose = document.getElementById("hero-modal-close");

  const setDrawer = (open) => {
    if (!drawer || !openBtn) return;
    drawer.hidden = !open;
    openBtn.setAttribute("aria-expanded", String(open));
  };

  const closeModal = () => {
    if (modalBackdrop) modalBackdrop.hidden = true;
  };

  const openModal = (key) => {
    const panel = HERO_PANELS[key];
    if (!panel || !modalBackdrop || !modalBody) return;
    setDrawer(false);

    const formHtml = panel.fields
      ? `
        <form class="agro-form-grid" id="hero-modal-form">
          ${panel.fields
            .map(
              (f) =>
                `<input class="agro-input" type="${f.type}" name="${f.name}" placeholder="${escapeHtml(f.placeholder)}" required />`
            )
            .join("")}
          <button type="submit" class="agro-btn-primary" style="width:100%;margin-top:6px;">
            <span>${escapeHtml(panel.cta)}</span>
            <span class="agro-btn-arrow" aria-hidden="true">→</span>
          </button>
        </form>
      `
      : "";

    modalBody.innerHTML = `
      <span class="agro-modal-tag">${escapeHtml(panel.tag)}</span>
      <h2 class="agro-modal-title" id="agro-modal-title">${escapeHtml(panel.title)}</h2>
      <p class="agro-modal-text">${escapeHtml(panel.text)}</p>
      ${formHtml}
    `;

    const form = modalBody.querySelector("#hero-modal-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        form.outerHTML = `<div class="agro-modal-confirm">${escapeHtml(panel.success)}</div>`;
      });
    }

    modalBackdrop.hidden = false;
  };

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) setDrawer(false);
  });

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.querySelectorAll("[data-hero-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.heroModal;
      if (key === "home") {
        setDrawer(false);
        closeModal();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        openModal(key);
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      closeModal();
    }
  });
}

/* =========================================================
   Scroll-Driven Threshold Exhibition (#story-threshold)
   ========================================================= */
const FRAGMENT_MOTION = [
  { start: 0.04, end: 0.36, tx: -120, ty: -90, rot: -10, scale: 0.86 },
  { start: 0.08, end: 0.46, tx: -190, ty: -56, rot: -5, scale: 0.92 },
  { start: 0.14, end: 0.54, tx: -165, ty: 24, rot: 8, scale: 0.9 },
  { start: 0.18, end: 0.58, tx: -145, ty: 95, rot: -9, scale: 0.88 },
  { start: 0.06, end: 0.4, tx: -110, ty: 120, rot: -18, scale: 0.78 },
  { start: 0.05, end: 0.42, tx: 135, ty: -95, rot: 36, scale: 0.8 },
  { start: 0.11, end: 0.5, tx: 185, ty: -42, rot: 7, scale: 1.08 },
  { start: 0.16, end: 0.56, tx: 165, ty: 16, rot: 6, scale: 0.9 },
  { start: 0.2, end: 0.62, tx: 155, ty: 108, rot: 10, scale: 0.86 },
  { start: 0.01, end: 0.2, tx: 0, ty: 38, rot: 0, scale: 0.94 },
];

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}
function rangeProgress(p, start, end) {
  return clamp01((p - start) / (end - start));
}

function initThresholdSection() {
  const track = document.getElementById("story-threshold");
  if (!track) return;
  const frame = track.querySelector(".story-frame");
  const img = track.querySelector(".story-image");
  const vignette = track.querySelector(".story-vignette");
  const frags = FRAGMENT_MOTION.map((_, i) => track.querySelector(`.story-frag-${i}`));
  if (!frame || !img) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lerp = reduced ? 1 : 0.14;
  let targetP = 0;
  let currentP = 0;
  let rafId = null;

  const getDims = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let initW;
    if (vw >= 1024) initW = Math.min(vw * 0.195, vh * 0.56 * (9 / 16), 278);
    else if (vw >= 640) initW = Math.min(vw * 0.34, vh * 0.52 * (9 / 16), 250);
    else initW = Math.min(vw * 0.48, vh * 0.46 * (9 / 16), 210);
    initW = Math.max(initW, 150);
    return { vw, vh, initW, initH: initW * (16 / 9) };
  };

  let dims = getDims();

  const applyProgress = (p) => {
    const expand = easeInOutCubic(rangeProgress(p, 0.04, 0.9));
    const width = dims.initW + (dims.vw - dims.initW) * expand;
    const height = dims.initH + (dims.vh - dims.initH) * expand;
    const radius = (1 - Math.pow(expand, 1.4)) * 12;
    const borderAlpha = Math.max(0, (1 - expand * 1.65) * 0.22);
    const parallaxY = (1 - expand) * (1 - p * 1.4) * 14;

    frame.style.width = `${width.toFixed(1)}px`;
    frame.style.height = `${height.toFixed(1)}px`;
    frame.style.borderRadius = `${radius.toFixed(2)}px`;
    frame.style.borderColor = `rgba(222, 203, 158, ${borderAlpha.toFixed(3)})`;
    frame.style.transform = `translate3d(-50%, calc(-50% + ${parallaxY.toFixed(1)}px), 0)`;

    img.style.transform = `scale(${(1.14 - expand * 0.14).toFixed(4)})`;
    img.style.filter = `brightness(${(0.92 + expand * 0.09).toFixed(3)})`;

    if (vignette) vignette.style.opacity = `${Math.max(0, 0.42 - expand * 0.42).toFixed(3)}`;

    FRAGMENT_MOTION.forEach((cfg, idx) => {
      const el = frags[idx];
      if (!el) return;
      const fp = easeOutCubic(rangeProgress(p, cfg.start, cfg.end));
      const opacity = 1 - fp;
      const base = el.dataset.baseTransform || "";
      const blur = fp * 5;
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `${base} translate3d(${(cfg.tx * fp).toFixed(1)}px, ${(cfg.ty * fp).toFixed(1)}px, 0) rotate(${(cfg.rot * fp).toFixed(2)}deg) scale(${(1 + (cfg.scale - 1) * fp).toFixed(3)})`;
      el.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none";
      el.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    });
  };

  const computeTarget = () => {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    targetP = clamp01(-rect.top / scrollable);
  };

  const tick = () => {
    const diff = targetP - currentP;
    if (Math.abs(diff) > 0.0004) {
      currentP += diff * lerp;
      applyProgress(currentP);
      rafId = window.requestAnimationFrame(tick);
    } else {
      currentP = targetP;
      applyProgress(currentP);
      rafId = null;
    }
  };

  computeTarget();
  currentP = targetP;
  applyProgress(currentP);

  window.addEventListener(
    "scroll",
    () => {
      computeTarget();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    dims = getDims();
    computeTarget();
    currentP = targetP;
    applyProgress(currentP);
  });
}

/* =========================================================
   Discovery Digital Archive (#discovery)
   ========================================================= */
const ARCHIVE_DETAILS = {
  "leaf-diagnosis": {
    category: "SPECIMEN · DIAGNOSIS",
    image: imgUrl("disc-leaf.jpg"),
    alt: "Macro study of dewy tomato leaves beginning to show golden-yellow chlorosis",
    title: "Case Study: Yellowing Tomato Leaves",
    lead: "Imagine a farmer in Ogun State walking a tomato plot at dawn and finding lower leaves shifting from deep green to pale gold. When visiting an expert is not immediately possible, AgroAssist serves as the calm first point of guidance.",
    bullets: [
      "What could be causing this? — Nitrogen or iron deficiency, water stress, root compaction, or early blight patterns.",
      "What should I do? — Isolate affected foliage, balance soil moisture, verify root drainage, and apply targeted amendments.",
      "How can I prevent it? — Rotate beds between seasons, mulch to steady soil humidity, and inspect undersides weekly.",
      "What is the best time to plant tomatoes? — Align nursery transplanting with regional Nigerian rainfall rhythms.",
      "Which farming practices should I follow? — Grounded checklists retrieved straight from verified agricultural literature.",
    ],
  },
  "advisory-engine": {
    category: "SYSTEM · RAG CORE",
    image: imgUrl("disc-advisory.jpg"),
    alt: "Dark botanical conservatory table with pressed specimens and brass magnifying glass",
    title: "Intelligence Grounded in Verified Research",
    lead: "Rather than guessing, AgroAssist anchors every advisory reply in curated agricultural research and extension manuals.",
    bullets: [
      "Backend API — Python with FastAPI and strict Pydantic schemas for clean, typed advisory responses.",
      "Hybrid Retrieval — Combines dense semantic vector search with exact agricultural keyword search.",
      "Generation Layer — Retrieval-Augmented Generation (RAG) synthesizes plain-language guidance from matched passages.",
      "Frontend Interface — Lightweight HTML, CSS, and JavaScript crafted for fast field access.",
    ],
  },
  "planting-almanac": {
    category: "CYCLE · SEASONALITY",
    image: imgUrl("disc-almanac.jpg"),
    alt: "Heirloom tomatoes, dark fertile soil, and fresh sprouts under a single warm beam of light",
    title: "Rhythms of the Nigerian Growing Year",
    lead: "Know when to sow, transplant, irrigate, and protect each bed—reducing avoidable crop loss through timely field practice.",
    bullets: [
      "Seedbed & nursery preparation tailored for humid lowland and savannah climates.",
      "Spacing, staking, and airflow practices that reduce fungal leaf pressure.",
      "Irrigation cadence guidance across dry-season and rainy-season tomato cycles.",
      "Pre-harvest handling cues to preserve shelf life and market value.",
    ],
  },
  "chroma-archive": {
    category: "MEMORY · VECTOR INDEX",
    image: imgUrl("disc-archive.jpg"),
    alt: "Rows of dark glass specimen jars holding seeds and botanical samples in warm museum light",
    title: "Structured Agricultural Knowledge Base",
    lead: "Every trusted research guide passes through a careful ingestion pipeline before it ever informs a farmer's answer.",
    bullets: [
      "PDF Text Extraction — Converts dense institutional manuals and extension bulletins into clean searchable prose.",
      "Document Chunking — Splits research into coherent, context-preserving passages ideal for RAG citations.",
      "Metadata Management — Tags crop species, region, growth stage, and practice category for precise filtering.",
      "ChromaDB Vector Store — Persists embeddings locally for fast, reliable semantic similarity lookups.",
    ],
  },
  "extension-network": {
    category: "FIELD · STEWARDSHIP",
    image: imgUrl("disc-ogun.jpg"),
    alt: "Misty emerald farmland rows stretching toward warm dusk light in Ogun State",
    title: "Accessible Guidance Across Every Role",
    lead: "When traveling to an agricultural office is impractical, AgroAssist bridges the gap between field reality and academic research.",
    bullets: [
      "Nigerian Farmers — Immediate, practical answers for daily crop health and planting questions.",
      "Agricultural Students — Structured access to verified documents, research papers, and diagnostic reasoning.",
      "Farm Managers — Consistent best-practice references to guide crews and reduce seasonal losses.",
      "Extension Workers — Rapid second-opinion lookup across indexed manuals during field visits.",
    ],
  },
};

function initDiscovery() {
  const section = document.getElementById("discovery");
  if (!section) return;

  const cards = Array.from(section.querySelectorAll(".disc-card"));
  const floats = Array.from(section.querySelectorAll(".disc-float-word"));

  // Staggered reveal on scroll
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
  cards.forEach((c) => observer.observe(c));

  // Subtle parallax on scroll
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let rafId = null;
    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (rect.height + vh);
      const centered = Math.max(-1, Math.min(1, progress * 2 - 1));
      floats.forEach((el) => {
        el.style.setProperty("--px-y", `${(centered * Number(el.dataset.speed || 0)).toFixed(1)}px`);
      });
      cards.forEach((el) => {
        el.style.setProperty("--card-py", `${(centered * Number(el.dataset.parallax || 0)).toFixed(1)}px`);
      });
    };
    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!rafId) rafId = window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
  }

  // Detail modal
  const backdrop = document.getElementById("disc-modal-backdrop");
  const content = document.getElementById("disc-modal-body");
  const closeBtn = document.getElementById("disc-modal-close");

  const close = () => {
    if (backdrop) backdrop.hidden = true;
  };

  section.querySelectorAll("[data-archive-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = ARCHIVE_DETAILS[btn.dataset.archiveId];
      if (!data || !backdrop || !content) return;
      content.innerHTML = `
        <div class="disc-modal-img-wrap">
          <img src="${data.image}" alt="${escapeHtml(data.alt)}" />
        </div>
        <div class="disc-modal-content">
          <span class="disc-card-category">${escapeHtml(data.category)}</span>
          <h3 class="disc-modal-title" id="disc-modal-title">${escapeHtml(data.title)}</h3>
          <p class="disc-modal-lead">${escapeHtml(data.lead)}</p>
          <ul class="disc-modal-list">
            ${data.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      `;
      backdrop.hidden = false;
    });
  });

  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* =========================================================
   Production-Ready Chat Workspace (/chat/)
   No dummy data, no false names, no fake history, no fake replies.
   ========================================================= */
const SUGGESTED_QUESTIONS = [
  "Why are my tomato leaves turning yellow?",
  "What is the best time to plant tomatoes in Ogun State?",
  "How can I prevent blight during the rainy season?",
];

function makeTitle(text) {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > 36 ? `${clean.slice(0, 36).trim()}…` : clean;
}

function getDateGroup(ts) {
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startYesterday = startToday - 86400000;
  if (ts >= startToday) return "Today";
  if (ts >= startYesterday) return "Yesterday";
  return "Earlier";
}

function initChat() {
  const shell = document.getElementById("chat-shell");
  if (!shell) return;

  const state = {
    conversations: [],
    activeId: null,
    isSending: false,
    error: "",
  };

  const sidebar = document.getElementById("chat-sidebar");
  const drawerBackdrop = document.getElementById("chat-drawer-backdrop");
  const drawerSidebar = document.getElementById("chat-drawer-sidebar");
  const expandBtn = document.getElementById("chat-expand-btn");
  const mobileMenuBtn = document.getElementById("chat-mobile-menu-btn");
  const threadEl = document.getElementById("chat-thread");
  const suggestionsEl = document.getElementById("chat-suggestions");
  const composerForm = document.getElementById("chat-composer-form");
  const inputEl = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send-btn");

  const getActive = () => state.conversations.find((c) => c.id === state.activeId) || null;

  const renderHistoryInto = (container) => {
    if (!container) return;
    if (state.conversations.length === 0) {
      container.innerHTML = `<p class="chat-history-empty">No conversations yet.</p>`;
      return;
    }

    const groups = { Today: [], Yesterday: [], Earlier: [] };
    state.conversations.forEach((c) => groups[getDateGroup(c.createdAt)].push(c));

    container.innerHTML = ["Today", "Yesterday", "Earlier"]
      .filter((g) => groups[g].length > 0)
      .map(
        (g) => `
          <div class="chat-history-group">
            <span class="chat-history-heading">${g}</span>
            <ul class="chat-history-list">
              ${groups[g]
                .map(
                  (c) => `
                  <li>
                    <div role="button" tabindex="0" class="chat-history-item ${c.id === state.activeId ? "is-active" : ""}" data-select-conv="${c.id}">
                      <span class="chat-history-title">${escapeHtml(c.title)}</span>
                      <button type="button" class="chat-history-del" aria-label="Delete ${escapeHtml(c.title)}" data-del-conv="${c.id}">×</button>
                    </div>
                  </li>`
                )
                .join("")}
            </ul>
          </div>`
      )
      .join("");

    container.querySelectorAll("[data-select-conv]").forEach((row) => {
      const select = () => {
        state.activeId = row.dataset.selectConv;
        state.error = "";
        if (drawerBackdrop) drawerBackdrop.hidden = true;
        render();
      };
      row.addEventListener("click", select);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });

    container.querySelectorAll("[data-del-conv]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.delConv;
        state.conversations = state.conversations.filter((c) => c.id !== id);
        if (state.activeId === id) state.activeId = null;
        render();
      });
    });
  };

  const renderThread = () => {
    const active = getActive();
    const messages = active ? active.messages : [];

    if (suggestionsEl) suggestionsEl.hidden = messages.length > 0;

    if (messages.length === 0) {
      threadEl.innerHTML = `
        <div class="chat-welcome">
          <span class="chat-welcome-badge">AGROASSIST ADVISORY</span>
          <h1 class="chat-welcome-title">
            How can we help your <span class="chat-welcome-accent">field today?</span>
          </h1>
          <p class="chat-welcome-desc">
            Ask about yellowing leaves, planting calendars, soil moisture, or preventive
            practices. Choose a suggestion below or write your own question.
          </p>
        </div>
      `;
      return;
    }

    const itemsHtml = messages
      .map((msg) => {
        if (msg.role === "user") {
          return `<div class="chat-row chat-row-user"><div class="chat-user-bubble">${escapeHtml(msg.text)}</div></div>`;
        }
        const citations = Array.isArray(msg.citations) && msg.citations.length > 0
          ? `<p class="chat-assistant-note">Sources: ${msg.citations
              .map((ct) => `${escapeHtml(ct.document)}${ct.page ? ` (p. ${escapeHtml(ct.page)})` : ""}`)
              .join(", ")}</p>`
          : msg.disclaimer
            ? `<p class="chat-assistant-note">${escapeHtml(msg.disclaimer)}</p>`
            : "";

        return `
          <div class="chat-row chat-row-assistant">
            <div class="chat-assistant-frame">
              <div class="chat-assistant-card">
                <div class="chat-assistant-head">
                  <span class="chat-topic-pill">AgroAssist</span>
                  <button type="button" class="chat-copy-btn" data-copy-id="${msg.id}">Copy</button>
                </div>
                <p class="chat-assistant-summary">${escapeHtml(msg.answer || "")}</p>
              </div>
              ${citations}
            </div>
          </div>`;
      })
      .join("");

    const typingHtml = state.isSending
      ? `<div class="chat-row chat-row-assistant"><div class="chat-typing-bubble" aria-label="Responding"><span></span><span></span><span></span></div></div>`
      : "";

    const errorHtml = state.error
      ? `<div class="chat-error-banner" role="alert">${escapeHtml(state.error)}</div>`
      : "";

    threadEl.innerHTML = `<div class="chat-messages">${itemsHtml}${typingHtml}${errorHtml}</div>`;
    threadEl.scrollTop = threadEl.scrollHeight;

    threadEl.querySelectorAll("[data-copy-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const msg = messages.find((m) => m.id === btn.dataset.copyId);
        if (!msg?.answer) return;
        try {
          await navigator.clipboard.writeText(msg.answer);
          btn.textContent = "Copied";
          window.setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        } catch {
          // Clipboard unavailable
        }
      });
    });
  };

  const render = () => {
    shell.querySelectorAll("[data-chat-history]").forEach(renderHistoryInto);
    renderThread();
    sendBtn.disabled = !inputEl.value.trim() || state.isSending;
  };

  const sendMessage = async (raw) => {
    const text = raw.trim();
    if (!text || state.isSending) return;
    state.error = "";

    const userMsg = { id: `u-${Date.now()}`, role: "user", text, createdAt: Date.now() };
    let target = getActive();
    if (!target) {
      target = { id: `conv-${Date.now()}`, title: makeTitle(text), createdAt: Date.now(), messages: [userMsg] };
      state.conversations.unshift(target);
      state.activeId = target.id;
    } else {
      target.messages.push(userMsg);
    }

    inputEl.value = "";
    inputEl.style.height = "auto";
    render();

    // Only call backend once API_BASE_URL is configured in js/api.js.
    if (!API_BASE_URL) return;

    state.isSending = true;
    render();
    try {
      const data = await sendChatQuery({ query: text });
      if (data?.answer) {
        target.messages.push({
          id: `a-${Date.now()}`,
          role: "assistant",
          answer: data.answer,
          citations: data.citations || [],
          disclaimer: data.disclaimer || "",
          createdAt: Date.now(),
        });
      }
    } catch {
      state.error = "Unable to retrieve a response right now. Please try again.";
    } finally {
      state.isSending = false;
      render();
    }
  };

  // Suggested questions above composer
  if (suggestionsEl) {
    suggestionsEl.innerHTML = SUGGESTED_QUESTIONS.map(
      (q) =>
        `<button type="button" class="chat-suggestion-card" data-suggest="${escapeHtml(q)}"><span>${escapeHtml(q)}</span><span class="chat-suggestion-arrow" aria-hidden="true">→</span></button>`
    ).join("");
    suggestionsEl.querySelectorAll("[data-suggest]").forEach((btn) => {
      btn.addEventListener("click", () => sendMessage(btn.dataset.suggest));
    });
  }

  // Clone sidebar markup for mobile drawer
  if (sidebar && drawerSidebar) {
    drawerSidebar.innerHTML = sidebar.innerHTML;
  }

  // Bind New Chat & collapse/close controls inside both sidebars
  shell.querySelectorAll("[data-new-chat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeId = null;
      state.error = "";
      inputEl.value = "";
      if (drawerBackdrop) drawerBackdrop.hidden = true;
      render();
      inputEl.focus();
    });
  });

  shell.querySelectorAll("[data-collapse-sidebar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sidebar?.classList.add("is-collapsed");
      if (expandBtn) expandBtn.hidden = false;
    });
  });

  shell.querySelectorAll("[data-close-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (drawerBackdrop) drawerBackdrop.hidden = true;
    });
  });

  expandBtn?.addEventListener("click", () => {
    sidebar?.classList.remove("is-collapsed");
    expandBtn.hidden = true;
  });

  mobileMenuBtn?.addEventListener("click", () => {
    if (drawerBackdrop) drawerBackdrop.hidden = false;
  });

  drawerBackdrop?.addEventListener("click", (e) => {
    if (e.target === drawerBackdrop) drawerBackdrop.hidden = true;
  });

  inputEl.addEventListener("input", () => {
    inputEl.style.height = "auto";
    inputEl.style.height = `${Math.min(inputEl.scrollHeight, 132)}px`;
    sendBtn.disabled = !inputEl.value.trim() || state.isSending;
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputEl.value);
    }
  });

  composerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
  });

  render();
}

/* =========================================================
   Auth Forms (/login/ & /signup/)
   ========================================================= */
function initAuthForms() {
  // Password show/hide toggles
  document.querySelectorAll("[data-pw-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.pwToggle);
      if (!target) return;
      const showing = target.type === "text";
      target.type = showing ? "password" : "text";
      btn.textContent = showing ? "Show" : "Hide";
      btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      // Also mirror confirm field if requested
      if (btn.dataset.pwMirror) {
        const mirror = document.getElementById(btn.dataset.pwMirror);
        if (mirror) mirror.type = showing ? "password" : "text";
      }
    });
  });

  // Login form
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    const forgotBtn = document.getElementById("login-forgot-btn");
    const forgotNote = document.getElementById("login-forgot-note");
    const errorBox = document.getElementById("login-error");
    const successBox = document.getElementById("login-success");
    const successTitle = document.getElementById("login-success-title");

    forgotBtn?.addEventListener("click", () => {
      if (forgotNote) forgotNote.hidden = !forgotNote.hidden;
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (errorBox) errorBox.hidden = true;
      if (forgotNote) forgotNote.hidden = true;
      const email = loginForm.email.value.trim();
      const pw = loginForm.password.value;
      if (!email || !email.includes("@")) {
        errorBox.textContent = "Please enter a valid email address.";
        errorBox.hidden = false;
        return;
      }
      if (pw.length < 6) {
        errorBox.textContent = "Password must be at least 6 characters.";
        errorBox.hidden = false;
        return;
      }
      loginForm.hidden = true;
      if (successTitle) successTitle.textContent = `Signed in as ${email}`;
      if (successBox) successBox.hidden = false;
    });
  }

  // Signup form
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    let selectedRole = "Farmer";
    const roleBtns = signupForm.querySelectorAll("[data-role]");
    roleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRole = btn.dataset.role;
        roleBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    const pwInput = document.getElementById("signup-password");
    const strengthWrap = document.getElementById("signup-strength");
    const strengthBars = strengthWrap?.querySelectorAll(".auth-strength-bar") || [];
    const strengthLabel = document.getElementById("signup-strength-label");

    pwInput?.addEventListener("input", () => {
      const pw = pwInput.value;
      if (!strengthWrap) return;
      if (!pw) {
        strengthWrap.hidden = true;
        return;
      }
      strengthWrap.hidden = false;
      let score = 0;
      if (pw.length >= 8) score += 1;
      if (/[A-Z]/.test(pw)) score += 1;
      if (/[0-9]/.test(pw)) score += 1;
      if (/[^A-Za-z0-9]/.test(pw)) score += 1;
      const labels = ["", "Weak", "Fair", "Good", "Strong"];
      strengthBars.forEach((bar, i) => {
        bar.className = `auth-strength-bar ${score >= i + 1 ? `level-${score}` : ""}`;
      });
      if (strengthLabel) strengthLabel.textContent = labels[score] || "";
    });

    const errorBox = document.getElementById("signup-error");
    const successBox = document.getElementById("signup-success");
    const successTitle = document.getElementById("signup-success-title");
    const successBody = document.getElementById("signup-success-body");

    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (errorBox) errorBox.hidden = true;
      const name = signupForm.fullName.value.trim();
      const email = signupForm.email.value.trim();
      const region = signupForm.region.value;
      const pw = signupForm.password.value;
      const confirm = signupForm.confirmPassword.value;
      const agreed = signupForm.agreed.checked;

      const fail = (msg) => {
        errorBox.textContent = msg;
        errorBox.hidden = false;
      };

      if (name.length < 2) return fail("Please enter your full name.");
      if (!email || !email.includes("@")) return fail("Please enter a valid email address.");
      if (pw.length < 8) return fail("Password must be at least 8 characters long.");
      if (pw !== confirm) return fail("Passwords do not match.");
      if (!agreed) return fail("Please accept the AgroAssist terms to create your account.");

      signupForm.hidden = true;
      if (successTitle) successTitle.textContent = `Welcome, ${name}`;
      if (successBody) {
        successBody.innerHTML = `Profile configured as <strong>${escapeHtml(selectedRole)}</strong> in <strong>${escapeHtml(region)}</strong> (${escapeHtml(email)}). Connect your FastAPI backend endpoint to persist accounts.`;
      }
      if (successBox) successBox.hidden = false;
    });
  }
}

/* =========================================================
   Boot
   ========================================================= */
initLogos();
initHero();
initThresholdSection();
initDiscovery();
initChat();
initAuthForms();
