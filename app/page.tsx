"use client";

import { useState, useRef, useEffect } from "react";

type Stat = {
  label: string;
  value: string;
};

type Model = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  iframeUrl: string;
  imageUrl: string;
  description: string;
  stats: Stat[];
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  tag: string;
};

// ─── Data ────────────────────────────────────────────────────────────────────

const IMAGE_FALLBACK = "https://via.placeholder.com/1280x720?text=Preview+Unavailable";

function normalizeImageUrl(url: string) {
  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)\/view/);
  if (fileMatch) return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;

  const openMatch = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (openMatch) return `https://drive.google.com/uc?export=view&id=${openMatch[1]}`;

  const ucMatch = url.match(/drive\.google\.com\/uc\?id=([^&]+)/);
  if (ucMatch) return `https://drive.google.com/uc?export=view&id=${ucMatch[1]}`;

  return url;
}

const MODELS: Model[] = [
  {
    id: "falcha",
    title: "Falcha",
    subtitle: "Traditional Nepali Rest Pavilion",
    category: "Cultural Heritage",
    badge: "Heritage Structure",
    iframeUrl: "https://lcc-viewer.xgrids.com/pub/dbdxnc-falcha_hd",
    description:
      "A Falcha is a traditional open-sided rest pavilion deeply rooted in Newari architectural heritage. These elegant structures have served communities for centuries as resting places for travelers, pilgrims, and locals, embodying the spirit of communal living and cultural hospitality. Constructed with intricately carved wooden pillars, tiered brick masonry, and ornamental roofing, each Falcha is a living testament to the refined craftsmanship of Newar artisans. GeoNova Solutions has digitally preserved this structure using the LiXel Kity K1 handheld LiDAR scanner, capturing every architectural detail with sub-centimeter precision for cultural documentation and future restoration efforts.",
    stats: [
      { label: "Scanner", value: "LiXel Kity K1" },
      { label: "Accuracy", value: "< 1 cm" },
      { label: "Type", value: "Heritage Pavilion" },
      { label: "Method", value: "3D LiDAR Scan" },
    ],
    accentColor: "#E8A44A",
    gradientFrom: "#1a0f00",
    gradientTo: "#0d1117",
    imageUrl: "https://images.unsplash.com/photo-1537855901251-16be29bc7c6e?auto=format&fit=crop&w=1280&q=80",
    tag: "Newari Architecture",
  },
  {
    id: "chilancho",
    title: "Chilancho Stupa",
    subtitle: "Ancient Buddhist Monument, Kirtipur, Nepal",
    category: "Religious Monument",
    badge: "UNESCO Heritage Site",
    iframeUrl: "https://lcc-viewer.xgrids.com/pub/dbdxnc-chalincho_hd",
    description:
      "Chilancho Stupa, nestled in the ancient hilltop city of Kirtipur, Nepal, is one of the most revered Buddhist monuments in the Kathmandu Valley. Dating back several centuries, this sacred stupa is a spiritual landmark for the local Newar Buddhist community, adorned with traditional prayer flags, Buddha eyes, and intricate votive offerings. Its distinctive whitewashed dome, crowning harmika, and surrounding shrines make it an architectural marvel of classical Buddhist design. GeoNova Solutions conducted a comprehensive 3D LiDAR documentation of this stupa using the LiXel Kity K1 scanner, creating a high-fidelity digital twin that ensures its legacy is preserved for generations to come.",
    stats: [
      { label: "Location", value: "Kirtipur, Nepal" },
      { label: "Accuracy", value: "< 1 cm" },
      { label: "Type", value: "Buddhist Stupa" },
      { label: "Method", value: "3D LiDAR Scan" },
    ],
    accentColor: "#4A9EE8",
    gradientFrom: "#000d1a",
    gradientTo: "#0d1117",
    imageUrl: "https://images.unsplash.com/photo-1479662936691-83f0e5ae5c0b?auto=format&fit=crop&w=1280&q=80",
    tag: "Buddhist Heritage",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const end = parseInt(value);
          const duration = 1500;
          const step = end / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function ModelCard({ model, index }: { model: Model; index: number }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(() => normalizeImageUrl(model.imageUrl));
  const cardRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className="model-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(48px)",
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
      }}
    >
      {/* Accent border */}
      <div
        className="card-accent-border"
        style={{ background: model.accentColor }}
      />

      {/* Header */}
      <div className="card-header">
        <div className="card-meta">
          <span className="card-badge" style={{ color: model.accentColor, borderColor: model.accentColor + "40", background: model.accentColor + "12" }}>
            {model.badge}
          </span>
          <span className="card-category">{model.category}</span>
        </div>
        <div className="card-title-row">
          <div>
            <h2 className="card-title">{model.title}</h2>
            <p className="card-subtitle">{model.subtitle}</p>
          </div>
          <div className="card-tag" style={{ background: model.accentColor + "20", border: `1px solid ${model.accentColor}30` }}>
            <span style={{ color: model.accentColor, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              {model.tag}
            </span>
          </div>
        </div>
      </div>

      {/* Viewer */}
      <div className="viewer-wrapper">
        <div className={`viewer-overlay ${isLoaded ? "hidden" : ""}`}>
          <div className="loader-ring" style={{ borderTopColor: model.accentColor }} />
          <p className="loader-text">Loading preview…</p>
        </div>
        <img
          src={imgSrc}
          alt={`${model.title} preview`}
          className="model-preview"
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            if (imgSrc !== IMAGE_FALLBACK) {
              setImgSrc(IMAGE_FALLBACK);
            }
            setIsLoaded(true);
          }}
        />
        <div className="viewer-corner tl" style={{ borderColor: model.accentColor }} />
        <div className="viewer-corner tr" style={{ borderColor: model.accentColor }} />
        <div className="viewer-corner bl" style={{ borderColor: model.accentColor }} />
        <div className="viewer-corner br" style={{ borderColor: model.accentColor }} />
      </div>

      {/* Stats */}
      <div className="stats-row">
        {model.stats.map((stat) => (
          <div key={stat.label} className="stat-item">
            <span className="stat-value" style={{ color: model.accentColor }}>{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="card-body">
        <div className="desc-bar" style={{ background: model.accentColor }} />
        <p className="card-desc">{model.description}</p>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <a
          href={model.iframeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="open-btn"
          style={{ background: model.accentColor }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
          </svg>
          Open on LCC Website
        </a>
        <span className="scan-chip">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: model.accentColor }}>
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          LiXel Kity K1 · XGrids Platform
        </span>
      </div>
    </article>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ThreeDShowcasePage() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleScroll = () => {
      const y = window.scrollY;
      hero.style.backgroundPositionY = `${y * 0.4}px`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #ffffff;
          --bg-card: #f8f9fa;
          --bg-card2: #ffffff;
          --border: rgba(0,0,0,0.1);
          --text: #333333;
          --muted: #666666;
          --green: #22c55e;
          --font-display: 'Playfair Display', Georgia, serif;
          --font-body: 'DM Sans', 'Segoe UI', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }

        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          line-height: 1.6;
          min-height: 100vh;
        }

        /* ── Breadcrumb ── */
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 20px 0 0;
          font-size: 0.78rem;
          color: var(--muted);
          font-family: var(--font-mono);
          letter-spacing: 0.03em;
        }
        .breadcrumb a { color: var(--muted); text-decoration: none; transition: color 0.2s; }
        .breadcrumb a:hover { color: var(--text); }
        .breadcrumb .sep { opacity: 0.4; }
        .breadcrumb .current { color: #4A9EE8; }

        /* ── Hero ── */
        .hero {
          position: relative;
          padding: 72px 0 80px;
          overflow: hidden;
        }
        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse 60% 50% at 15% 50%, rgba(34,197,94,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 85% 50%, rgba(74,158,232,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
        }
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.25);
          border-radius: 100px;
          padding: 5px 14px 5px 10px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green);
          margin-bottom: 24px;
        }
        .dot-live {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--green);
          animation: pulse 1.8s ease infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 5.5vw, 4.2rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--text);
          margin-bottom: 20px;
        }
        .hero-title .accent-green { color: var(--green); }
        .hero-title .accent-blue { color: #4A9EE8; }
        .hero-subtitle {
          max-width: 620px;
          font-size: 1.05rem;
          color: var(--muted);
          line-height: 1.75;
          margin-bottom: 40px;
          font-weight: 300;
        }
        .hero-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .hero-tag {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 0.78rem;
          color: var(--muted);
          font-family: var(--font-mono);
        }
        .hero-tag svg { opacity: 0.6; }

        /* ── Stats banner ── */
        .stats-banner {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          margin: 56px 0;
        }
        .stat-banner-item {
          background: var(--bg-card);
          padding: 28px 24px;
          text-align: center;
        }
        .stat-banner-num {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: var(--text);
          display: block;
          margin-bottom: 4px;
        }
        .stat-banner-lbl {
          font-size: 0.75rem;
          color: var(--muted);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* ── Section header ── */
        .section-header {
          margin-bottom: 48px;
        }
        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 14px;
        }
        .section-label::before {
          content: "";
          display: block;
          width: 24px;
          height: 1px;
          background: currentColor;
          opacity: 0.5;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 700;
          color: var(--text);
          line-height: 1.2;
          margin-bottom: 12px;
        }
        .section-desc {
          max-width: 560px;
          font-size: 0.95rem;
          color: var(--muted);
          line-height: 1.7;
        }

        /* ── Model card ── */
        .models-grid {
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .model-card {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
        }
        .card-accent-border {
          height: 3px;
          width: 100%;
        }
        .card-header {
          padding: 28px 32px 20px;
          border-bottom: 1px solid var(--border);
        }
        .card-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .card-badge {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border: 1px solid;
          border-radius: 6px;
          padding: 3px 10px;
        }
        .card-category {
          font-size: 0.75rem;
          color: var(--muted);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }
        .card-title-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .card-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 700;
          color: var(--text);
          line-height: 1.15;
        }
        .card-subtitle {
          font-size: 0.85rem;
          color: var(--muted);
          margin-top: 4px;
          font-weight: 300;
        }
        .card-tag {
          padding: 6px 14px;
          border-radius: 8px;
          flex-shrink: 0;
          align-self: flex-start;
        }

        /* Viewer */
        .viewer-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: var(--bg-card);
          overflow: hidden;
        }
        @media (max-width: 768px) {
          .viewer-wrapper { aspect-ratio: 4/3; }
        }
        .model-preview {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .viewer-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          background: var(--bg-card);
          z-index: 3;
          transition: opacity 0.4s;
        }
        .viewer-overlay.hidden {
          opacity: 0;
          pointer-events: none;
        }
        .loader-ring {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .loader-text {
          font-size: 0.8rem;
          color: var(--muted);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }
        .viewer-click-shield {
          position: absolute;
          inset: 0;
          z-index: 2;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(8,13,18,0.55);
          transition: background 0.3s;
        }
        .viewer-click-shield:hover { background: rgba(8,13,18,0.35); }
        .shield-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .shield-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(8px);
        }
        .exit-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 10;
          background: rgba(255,255,255,0.8);
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 0.78rem;
          cursor: pointer;
          backdrop-filter: blur(6px);
          transition: background 0.2s;
        }
        .exit-btn:hover { background: rgba(255,255,255,0.9); }
        /* corner decorations */
        .viewer-corner {
          position: absolute;
          width: 20px;
          height: 20px;
          border-width: 2px;
          border-style: solid;
          border-color: transparent;
          z-index: 4;
          pointer-events: none;
        }
        .viewer-corner.tl { top: 0; left: 0; border-top-color: inherit; border-left-color: inherit; }
        .viewer-corner.tr { top: 0; right: 0; border-top-color: inherit; border-right-color: inherit; }
        .viewer-corner.bl { bottom: 0; left: 0; border-bottom-color: inherit; border-left-color: inherit; }
        .viewer-corner.br { bottom: 0; right: 0; border-bottom-color: inherit; border-right-color: inherit; }

        /* Stats row */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .stat-item {
          background: var(--bg-card2);
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .stat-value {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 600;
        }
        .stat-label {
          font-size: 0.7rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* Card body */
        .card-body {
          padding: 28px 32px;
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .desc-bar {
          width: 3px;
          min-height: 60px;
          border-radius: 4px;
          flex-shrink: 0;
          opacity: 0.6;
          margin-top: 2px;
        }
        .card-desc {
          font-size: 0.92rem;
          color: var(--muted);
          line-height: 1.8;
          font-weight: 300;
        }

        /* Card footer */
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 32px 24px;
          gap: 16px;
          flex-wrap: wrap;
        }
        .open-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #ffffff;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.04em;
          text-decoration: none;
          padding: 10px 20px;
          border-radius: 10px;
          transition: opacity 0.2s, transform 0.2s;
        }
        .open-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .scan-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--muted);
        }

        /* ── Info section ── */
        .info-section {
          margin: 80px 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .info-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 32px;
        }
        .info-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(34,197,94,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }
        .info-card-title {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 10px;
        }
        .info-card-text {
          font-size: 0.87rem;
          color: var(--muted);
          line-height: 1.75;
        }

        /* ── CTA ── */
        .cta-section {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 56px 48px;
          text-align: center;
          overflow: hidden;
          margin-bottom: 80px;
        }
        .cta-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 50% 80% at 50% 120%, rgba(34,197,94,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-title {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3.5vw, 2rem);
          font-weight: 700;
          color: var(--text);
          margin-bottom: 14px;
          position: relative;
        }
        .cta-desc {
          color: var(--muted);
          font-size: 0.95rem;
          max-width: 480px;
          margin: 0 auto 32px;
          line-height: 1.7;
          position: relative;
        }
        .cta-buttons {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
          position: relative;
        }
        .btn-primary {
          background: var(--green);
          color: #071a0d;
          font-weight: 700;
          font-size: 0.88rem;
          letter-spacing: 0.04em;
          padding: 12px 26px;
          border-radius: 10px;
          text-decoration: none;
          transition: opacity 0.2s, transform 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); }
        .btn-secondary {
          background: transparent;
          color: var(--text);
          font-weight: 600;
          font-size: 0.88rem;
          letter-spacing: 0.04em;
          padding: 12px 26px;
          border-radius: 10px;
          border: 1px solid var(--border);
          text-decoration: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .btn-secondary:hover { border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.04); }

        /* ── Container ── */
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .stats-banner { grid-template-columns: repeat(2, 1fr); }
          .stats-row { grid-template-columns: repeat(2, 1fr); }
          .info-section { grid-template-columns: 1fr; }
          .card-header { padding: 20px; }
          .card-body { padding: 20px; }
          .card-footer { padding: 12px 20px 20px; }
          .cta-section { padding: 36px 24px; }
        }
        @media (max-width: 480px) {
          .stats-banner { grid-template-columns: 1fr 1fr; }
          .hero-title { font-size: 2rem; }
        }
      `}</style>

      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span className="sep">›</span>
          <a href="/industries">Industries</a>
          <span className="sep">›</span>
          <a href="/industries/historical-preservation">Historical Preservation</a>
          <span className="sep">›</span>
          <span className="current">3D Model Showcase</span>
        </nav>

        {/* ── Hero ── */}
        <section className="hero" ref={heroRef}>
          <div className="hero-grid-bg" aria-hidden />
          <div className="hero-eyebrow">
            <span className="dot-live" aria-hidden />
            Interactive 3D LiDAR Models
          </div>
          <h1 className="hero-title">
            Digital Heritage{" "}
            <span className="accent-green">Preservation</span>
            <br />
            Through{" "}
            <span className="accent-blue">Precision LiDAR</span>
          </h1>
          <p className="hero-subtitle">
            Explore high-fidelity 3D models of Nepal&apos;s irreplaceable cultural monuments,
            captured with the LiXel Kity K1 handheld LiDAR scanner and hosted on the XGrids platform.
            Rotate, zoom, and inspect every architectural detail in real time.
          </p>
          <div className="hero-tags">
            {[
              { icon: "📡", text: "LiXel Kity K1 Scanner" },
              { icon: "☁️", text: "XGrids Cloud Platform" },
              { icon: "📐", text: "Sub-centimeter Accuracy" },
              { icon: "🏛️", text: "Cultural Heritage" },
            ].map((t) => (
              <span key={t.text} className="hero-tag">
                <span aria-hidden>{t.icon}</span>
                {t.text}
              </span>
            ))}
          </div>
        </section>

        {/* ── Stats banner ── */}
        <div className="stats-banner" role="region" aria-label="Key metrics">
          {[
            { num: "99", suffix: "%", label: "Scan Accuracy" },
            { num: "2", suffix: "", label: "Heritage Models" },
            { num: "360", suffix: "°", label: "Interactive Views" },
            { num: "1", suffix: "cm", label: "Relative Precision" },
          ].map((s) => (
            <div key={s.label} className="stat-banner-item">
              <span className="stat-banner-num">
                <AnimatedCounter value={s.num} />
                {s.suffix}
              </span>
              <span className="stat-banner-lbl">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── Models ── */}
        <section aria-label="3D Heritage Models">
          <div className="section-header">
            <span className="section-label">Cultural Documentation</span>
            <h2 className="section-title">Explore Our 3D Heritage Models</h2>
            <p className="section-desc">
              Preview images are shown here instead of embedding the viewer.
              Click the button on each card to open the full model on the LCC website.
            </p>
          </div>
          <div className="models-grid">
            {MODELS.map((model, i) => (
              <ModelCard key={model.id} model={model} index={i} />
            ))}
          </div>
        </section>

        {/* ── Info cards ── */}
        <div className="info-section" role="region" aria-label="About our scanning technology">
          <div className="info-card">
            <div className="info-icon" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.8">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
              </svg>
            </div>
            <h3 className="info-card-title">LiXel Kity K1 Technology</h3>
            <p className="info-card-text">
              The LiXel Kity K1 is a compact, handheld LiDAR scanner engineered for
              professional-grade 3D capture. Its one-button operation and ultra-portable
              form factor make it ideal for capturing complex architectural structures —
              from narrow temple interiors to open-air monuments — with millimeter precision.
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon" style={{ background: "rgba(74,158,232,0.1)" }} aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A9EE8" strokeWidth="1.8">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
            </div>
            <h3 className="info-card-title">XGrids Cloud Viewer</h3>
            <p className="info-card-text">
              Our 3D models are hosted on the XGrids LCC (Lixel Cyber Color) cloud platform,
              delivering photorealistic, GPU-accelerated point cloud and Gaussian Splatting
              visualization directly in your browser — no plugins or downloads required.
              Accessible on any device, anywhere in the world.
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon" style={{ background: "rgba(232,164,74,0.1)" }} aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8A44A" strokeWidth="1.8">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 className="info-card-title">Heritage Preservation Mission</h3>
            <p className="info-card-text">
              Nepal&apos;s cultural monuments face threats from seismic activity, weathering, and
              urban development. GeoNova Solutions&apos; 3D documentation creates permanent,
              dimensionally accurate digital records — enabling restoration architects,
              researchers, and heritage authorities to study and preserve these structures
              long into the future.
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon" style={{ background: "rgba(168,85,247,0.1)" }} aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="info-card-title">Authorized XGrids Partner</h3>
            <p className="info-card-text">
              As an authorized dealer and integration partner of XGrids in Nepal, GeoNova
              Solutions brings the full XGrids ecosystem — hardware, software, cloud, and
              training — to Nepali enterprises, government agencies, heritage institutions,
              and research organizations.
            </p>
          </div>
        </div>

        {/* ── CTA ── */}
        <section className="cta-section" aria-label="Call to action">
          <div className="cta-glow" aria-hidden />
          <p className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>
            Ready to Digitize Your Site?
          </p>
          <h2 className="cta-title">Start Your 3D Documentation Project</h2>
          <p className="cta-desc">
            Whether it&apos;s a historic monument, a construction site, or a cultural landmark —
            GeoNova Solutions delivers precise, publication-ready 3D documentation.
          </p>
          <div className="cta-buttons">
            <a href="/contact" className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
              </svg>
              Get a Free Consultation
            </a>
            <a href="/industries/historical-preservation" className="btn-secondary">
              View All Heritage Projects →
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
