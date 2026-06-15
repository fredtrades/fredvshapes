/* ============================================================
   DUNGEON TEMPLATE – Hero Section
   Style: Full-height dark hero, massive Bebas Neue title,
          neon green accent, 3 feature highlights, Discord CTA
   ============================================================ */

import { Users, Shield, TrendingUp, MessageCircle } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663763265630/Pz7yiBJZjwnA5EzXMXkxFM/hero-bg-MfR8jko8x67DVKfhRZ6MLU.webp";
const V_SHAPE_BG = "/manus-storage/pasted_file_MwK6cx_image_06bc83a4.png";

const features = [
  {
    icon: (
      <div className="flex items-center gap-1">
        <img src="/manus-storage/pasted_file_5BS3Go_image_053bb196.png" alt="Community" style={{ width: "28px", height: "28px" }} />
      </div>
    ),
    title: "FREE COMMUNITY",
    sub: "Join 550+ Members",
  },
  {
    icon: (
      <div className="flex items-center gap-1">
        <img src="/manus-storage/icon3.png" alt="Icon 3" style={{ width: "28px", height: "28px" }} />
        <img src="/manus-storage/icon4.png" alt="Icon 4" style={{ width: "28px", height: "28px" }} />
        <img src="/manus-storage/icon5.png" alt="Icon 5" style={{ width: "28px", height: "28px" }} />
      </div>
    ),
    title: "PROP FIRMS",
    sub: "Best Discounts Available",
  },
  {
    icon: (
      <div className="flex items-center gap-1">
        <img src="/manus-storage/pasted_file_B4nL2Z_image_38cf5dae.png" alt="Strategy" style={{ width: "28px", height: "28px" }} />
      </div>
    ),
    title: "PROVEN STRATEGY",
    sub: "6+ Years Backtesting",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.1) 40%, rgba(8,8,8,0.7) 80%, rgba(8,8,8,1) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container text-center flex flex-col items-center">
        {/* Eyebrow */}
        <p
          className="section-label mb-4 animate-fade-in-up"
          style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
        >
          — Welcome To
        </p>

        {/* Main title */}
        <h1
          className="display-heading animate-fade-in-up"
          style={{
            fontSize: "clamp(4rem, 14vw, 12rem)",
            lineHeight: 0.9,
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards",
            color: "#f0f0f0",
          }}
        >
          FRED'S{" "}
          <br />
          <span className="neon-text animate-glow-pulse">V-SHAPE</span>
          <br />
          <span className="neon-text animate-glow-pulse">EXECUTIONS</span>
        </h1>

        {/* Tagline */}
        <p
          className="mt-6 text-base md:text-lg max-w-xl animate-fade-in-up"
          style={{
            color: "#888888",
            fontFamily: "'DM Sans', sans-serif",
            animationDelay: "0.35s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          The ultimate trading community. Best prop firm deals, weekly giveaways, and real traders winning real money.
        </p>

        {/* Feature highlights */}
        <div
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl animate-fade-in-up"
          style={{ animationDelay: "0.45s", opacity: 0, animationFillMode: "forwards" }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-center gap-3 py-6 px-4 rounded-sm h-full"
              style={{
                background: "rgba(17, 17, 17, 0.7)",
                border: "1px solid rgba(57, 255, 20, 0.15)",
                backdropFilter: "blur(8px)",
                minHeight: "180px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div style={{ color: "#39ff14", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>{f.icon}</div>
              <span
                className="display-heading text-lg"
                style={{ color: "#f0f0f0", fontSize: "1.1rem" }}
              >
                {f.title}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "#39ff14", fontFamily: "'DM Sans', sans-serif" }}
              >
                {f.sub}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.55s", opacity: 0, animationFillMode: "forwards" }}
        >
          <a
            href="#community"
            className="btn-neon-solid rounded-sm flex items-center justify-center gap-2"
            style={{ color: "white" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            Join Free Discord
          </a>
          <a
            href="#deals"
            className="btn-neon rounded-sm flex items-center justify-center gap-2"
          >
            Browse Deals
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        style={{ color: "rgba(57, 255, 20, 0.5)" }}
      >
        <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem" }}>Scroll</span>
        <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, rgba(57,255,20,0.5), transparent)" }} />
      </div>
    </section>
  );
}
