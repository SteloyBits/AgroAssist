"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BotanicalLogo from "./BotanicalLogo";

const SUGGESTED_QUESTIONS = [
  "Why are my tomato leaves turning yellow?",
  "What is the best time to plant tomatoes in Ogun State?",
  "How can I prevent blight during the rainy season?",
];

const INITIAL_CONVERSATIONS = [
  {
    id: "conv-tomato-yellow",
    title: "Yellowing tomato leaves in Ogun",
    group: "Today",
    messages: [
      {
        id: "m-1",
        role: "user",
        text: "One morning I noticed my tomato leaves turning yellow. What could be causing this?",
      },
      {
        id: "m-2",
        role: "assistant",
        topic: "Tomato Leaf Check",
        summary:
          "Yellowing (chlorosis) on tomato leaves in humid regions like Ogun State commonly points to nutrient imbalance, watering stress, or early fungal infection.",
        points: [
          "Lower leaves turning pale yellow first often signals nitrogen deficiency or overwatering.",
          "Yellowing with dark spots or concentric rings can indicate early blight.",
          "Check soil drainage around the base before applying additional fertilizer.",
          "Remove heavily affected lower leaves to improve airflow and slow spread.",
        ],
        note: "Frontend preview response — live verified citations will appear once connected to the FastAPI RAG backend.",
      },
    ],
  },
  {
    id: "conv-planting-window",
    title: "Best planting time for tomatoes",
    group: "Yesterday",
    messages: [
      {
        id: "m-3",
        role: "user",
        text: "What is the best time to plant tomatoes in Ogun State?",
      },
      {
        id: "m-4",
        role: "assistant",
        topic: "Planting Almanac",
        summary:
          "Tomatoes perform best when transplanting aligns with steady but non-waterlogged moisture and moderate night temperatures.",
        points: [
          "Start seeds in a raised nursery bed for 3–4 weeks before transplanting.",
          "Target late rainy season transition or irrigated dry-season beds for lower fungal pressure.",
          "Space seedlings adequately (about 45–60 cm apart) for sunlight and airflow.",
        ],
        note: "Frontend preview response — exact local calendar data will stream from the RAG backend.",
      },
    ],
  },
  {
    id: "conv-soil-mulch",
    title: "Mulching tips for dry season",
    group: "Yesterday",
    messages: [
      {
        id: "m-5",
        role: "user",
        text: "Which mulching practices help retain soil moisture for vegetable beds?",
      },
      {
        id: "m-6",
        role: "assistant",
        topic: "Soil Care",
        summary:
          "Organic mulch reduces evaporation, moderates root-zone temperature, and suppresses competing weeds during hotter dry spells.",
        points: [
          "Apply a 5–7 cm layer of dry grass, straw, or palm-frond mulch around plants.",
          "Keep mulch slightly pulled back from the main stem to discourage collar rot.",
          "Water deeply early in the morning so moisture settles before midday heat.",
        ],
        note: "Frontend preview response — connect your FastAPI endpoint to retrieve full extension manuals.",
      },
    ],
  },
];

// Pure frontend placeholder reply generator (easy swap point for backend FastAPI RAG later).
function buildPreviewReply(question) {
  const q = question.toLowerCase();

  if (q.includes("yellow") || q.includes("chlorosis") || q.includes("leaf")) {
    return {
      topic: "Crop Diagnosis Preview",
      summary:
        "Yellowing tomato leaves usually stem from nutrient gaps (especially nitrogen or magnesium), inconsistent watering, or early foliar disease.",
      points: [
        "Inspect both upper and lower leaf surfaces for tiny spots, curling, or pests.",
        "Confirm the root zone feels damp rather than waterlogged after morning watering.",
        "Trim severely yellowed lower leaves and keep foliage dry when irrigating.",
        "Follow up with balanced organic or NPK feeding based on soil test guidance.",
      ],
      note: "Demo preview reply — verified document retrieval connects during backend harmonization.",
    };
  }

  if (q.includes("plant") || q.includes("season") || q.includes("when") || q.includes("ogun")) {
    return {
      topic: "Seasonal Guidance Preview",
      summary:
        "For southern Nigeria (including Ogun State), tomatoes thrive when protected from heavy downpours during flowering and fruiting.",
      points: [
        "Raise healthy seedlings in shaded, well-drained nursery trays for 21–28 days.",
        "Transplant late in the afternoon to reduce heat shock.",
        "Late wet-to-dry transition and irrigated dry season often produce cleaner fruit.",
      ],
      note: "Demo preview reply — regional planting dates connect during backend harmonization.",
    };
  }

  if (q.includes("blight") || q.includes("prevent") || q.includes("rain") || q.includes("fung")) {
    return {
      topic: "Disease Prevention Preview",
      summary:
        "Preventing fungal blight during humid rainy months relies on airflow, clean beds, and avoiding wet foliage overnight.",
      points: [
        "Stake plants early so leaves stay lifted off damp soil.",
        "Rotate tomato beds away from peppers, eggplants, or potatoes next season.",
        "Water directly at the soil base in the morning rather than overhead.",
        "Clear crop debris promptly after harvest to break disease cycles.",
      ],
      note: "Demo preview reply — full extension recommendations connect during backend harmonization.",
    };
  }

  return {
    topic: "Advisory Preview",
    summary:
      "Thank you for your question. Here is a quick structured starting checklist while the live AgroAssist RAG engine is being harmonized.",
    points: [
      "Observe which plant part is affected first (lower leaves, new shoots, stems, or roots).",
      "Note recent rainfall, irrigation timing, and any recent fertilizer or spray applications.",
      "Compare two or three neighboring plants to see whether the pattern is localized or spreading.",
    ],
    note: "Demo preview reply — answers will be grounded in verified PDF research once wired to FastAPI + ChromaDB.",
  };
}

function makeTitle(text) {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > 34 ? `${clean.slice(0, 34).trim()}…` : clean;
}

export default function ChatWorkspace() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(null); // null => fresh New Chat screen with 3 suggestions
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [attachNotice, setAttachNotice] = useState(false);

  const threadEndRef = useRef(null);
  const textareaRef = useRef(null);
  const timerRef = useRef(null);

  const activeConversation = conversations.find((c) => c.id === activeId) || null;
  const messages = activeConversation ? activeConversation.messages : [];

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isTyping, activeId]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!attachNotice) return undefined;
    const t = window.setTimeout(() => setAttachNotice(false), 3000);
    return () => window.clearTimeout(t);
  }, [attachNotice]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
  }, [input]);

  const handleNewChat = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
    setActiveId(null);
    setInput("");
    setMobileDrawerOpen(false);
    textareaRef.current?.focus();
  };

  const handleSelectConversation = (id) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
    setActiveId(id);
    setMobileDrawerOpen(false);
  };

  const handleDeleteConversation = (event, id) => {
    event.stopPropagation();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) {
      setActiveId(null);
    }
  };

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };

    let targetId = activeId;

    if (!targetId) {
      targetId = `conv-${Date.now()}`;
      const newConv = {
        id: targetId,
        title: makeTitle(text),
        group: "Today",
        messages: [userMsg],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveId(targetId);
    } else {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId ? { ...c, messages: [...c.messages, userMsg] } : c
        )
      );
    }

    setInput("");
    setIsTyping(true);

    const capturedId = targetId;
    timerRef.current = window.setTimeout(() => {
      const reply = buildPreviewReply(text);
      const assistantMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        ...reply,
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === capturedId ? { ...c, messages: [...c.messages, assistantMsg] } : c
        )
      );
      setIsTyping(false);
      timerRef.current = null;
    }, 620);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  const handleCopy = async (msg) => {
    const body = [msg.summary, ...(msg.points || []).map((p) => `- ${p}`)].join("\n");
    try {
      await navigator.clipboard.writeText(body);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const groupedHistory = ["Today", "Yesterday"].map((group) => ({
    group,
    items: conversations.filter((c) => c.group === group),
  }));

  const sidebarContent = (
    <div className="chat-sidebar-inner">
      {/* Brand header (no Menu options selector at top left) */}
      <div className="chat-brand-row">
        <Link href="/" className="chat-brand-link" aria-label="AgroAssist Home">
          <span className="chat-brand-icon">
            <BotanicalLogo size={24} />
          </span>
          <span className="chat-brand-text">
            <span className="chat-brand-agro">Agro</span>Assist
          </span>
        </Link>

        <button
          type="button"
          className="chat-icon-btn chat-desktop-collapse"
          aria-label="Collapse sidebar"
          onClick={() => setSidebarOpen(false)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
            <path d="M9 4v16" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>

        <button
          type="button"
          className="chat-icon-btn chat-mobile-close"
          aria-label="Close sidebar"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* New Chat Button */}
      <button type="button" className="chat-new-btn" onClick={handleNewChat}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M18.5 3.5a1.8 1.8 0 0 1 2.5 2.5L12 15l-3.5 1 1-3.5 9-9Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        <span>New Chat</span>
      </button>

      {/* Chat History directly beneath New Chat */}
      <div className="chat-history-scroll" aria-label="Chat history">
        {groupedHistory.map(
          ({ group, items }) =>
            items.length > 0 && (
              <div key={group} className="chat-history-group">
                <span className="chat-history-heading">{group}</span>
                <ul className="chat-history-list">
                  {items.map((conv) => {
                    const isActive = conv.id === activeId;
                    return (
                      <li key={conv.id}>
                        <div
                          role="button"
                          tabIndex={0}
                          className={`chat-history-item ${isActive ? "is-active" : ""}`}
                          onClick={() => handleSelectConversation(conv.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelectConversation(conv.id);
                            }
                          }}
                        >
                          <span className="chat-history-title">{conv.title}</span>
                          <button
                            type="button"
                            className="chat-history-del"
                            aria-label={`Delete ${conv.title}`}
                            onClick={(e) => handleDeleteConversation(e, conv.id)}
                          >
                            ×
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )
        )}

        {conversations.length === 0 && (
          <p className="chat-history-empty">No past chats yet. Start a new conversation above.</p>
        )}
      </div>

      {/* Bottom Profile Card (static frontend placeholder) */}
      <div className="chat-profile-card">
        <span className="chat-avatar" aria-hidden="true">
          AO
        </span>
        <div className="chat-profile-meta">
          <span className="chat-profile-name">Adebayo Ogunleye</span>
          <span className="chat-profile-role">Farmer · Ogun State</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="chat-shell">
      {/* Desktop Left Sidebar */}
      <aside
        className={`chat-sidebar ${sidebarOpen ? "is-open" : "is-collapsed"}`}
        aria-label="Conversations sidebar"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileDrawerOpen && (
        <div
          className="chat-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Chat history drawer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileDrawerOpen(false);
          }}
        >
          <aside className="chat-sidebar chat-sidebar-mobile">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Column */}
      <div className="chat-main-col">
        {/* Top Floating Pill Navigation Bar */}
        <header className="chat-topbar">
          <div className="chat-topbar-left">
            {!sidebarOpen && (
              <button
                type="button"
                className="chat-icon-btn chat-expand-btn"
                aria-label="Expand sidebar"
                onClick={() => setSidebarOpen(true)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M9 4v16" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="chat-icon-btn chat-mobile-menu-btn"
              aria-label="Open chat history"
              onClick={() => setMobileDrawerOpen(true)}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="chat-topbar-right">
            <Link href="/login" className="chat-auth-chip">
              Log in
            </Link>
          </div>
        </header>

        {/* Central Chat Stage */}
        <main className="chat-stage">
          <div className="chat-thread" role="log" aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <span className="chat-welcome-badge">AGROASSIST ADVISORY</span>
                <h1 className="chat-welcome-title">
                  How can we help your <span className="chat-welcome-accent">field today?</span>
                </h1>
                <p className="chat-welcome-desc">
                  Ask about yellowing leaves, planting calendars, soil moisture, or preventive
                  practices. Choose a suggestion below or write your own question.
                </p>
              </div>
            ) : (
              <div className="chat-messages">
                {messages.map((msg) =>
                  msg.role === "user" ? (
                    <div key={msg.id} className="chat-row chat-row-user">
                      <div className="chat-user-bubble">{msg.text}</div>
                    </div>
                  ) : (
                    <div key={msg.id} className="chat-row chat-row-assistant">
                      <div className="chat-assistant-frame">
                        <div className="chat-assistant-card">
                          <div className="chat-assistant-head">
                            <span className="chat-topic-pill">{msg.topic}</span>
                            <button
                              type="button"
                              className="chat-copy-btn"
                              onClick={() => handleCopy(msg)}
                            >
                              {copiedId === msg.id ? "Copied" : "Copy"}
                            </button>
                          </div>

                          <p className="chat-assistant-summary">{msg.summary}</p>

                          {msg.points && msg.points.length > 0 && (
                            <ul className="chat-assistant-points">
                              {msg.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        {msg.note && <p className="chat-assistant-note">{msg.note}</p>}
                      </div>
                    </div>
                  )
                )}

                {isTyping && (
                  <div className="chat-row chat-row-assistant">
                    <div className="chat-typing-bubble" aria-label="AgroAssist is thinking">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}

                <div ref={threadEndRef} />
              </div>
            )}
          </div>

          {/* 3 Suggested Questions directly above the composer on any New Chat */}
          <div className="chat-bottom-area">
            {messages.length === 0 && (
              <div className="chat-suggestions" aria-label="Suggested questions">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="chat-suggestion-card"
                    onClick={() => sendMessage(q)}
                  >
                    <span>{q}</span>
                    <span className="chat-suggestion-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                ))}
              </div>
            )}

            {attachNotice && (
              <div className="chat-attach-toast" role="status">
                Image/PDF upload will connect when the FastAPI backend is harmonized.
              </div>
            )}

            {/* Floating Pill Composer */}
            <form className="chat-composer-frame" onSubmit={handleSubmit}>
              <div className="chat-composer">
                <button
                  type="button"
                  className="chat-composer-icon"
                  aria-label="Attach field photo or document"
                  onClick={() => setAttachNotice(true)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M21 11.5l-8.5 8.5a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-2.8-2.8L16 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <textarea
                  ref={textareaRef}
                  rows={1}
                  className="chat-input"
                  placeholder="Ask AgroAssist about your crops, soil, or planting season…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                />

                <button
                  type="submit"
                  className="chat-send-btn"
                  aria-label="Send message"
                  disabled={!input.trim() || isTyping}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 19V5M12 5l-6 6M12 5l6 6"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
