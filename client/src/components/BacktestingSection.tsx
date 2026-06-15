/* ============================================================
   DUNGEON TEMPLATE – Backtesting Data Section
   Style: 5+ years of backtesting data with image uploads
   ============================================================ */

import { useState } from "react";
import { Upload, X, TrendingUp } from "lucide-react";

interface BacktestData {
  id: number;
  year: string;
  description: string;
  image: string | null;
}

export default function BacktestingSection() {
  const [backtestData, setBacktestData] = useState<BacktestData[]>([
    { id: 1, year: "2025", description: "Current year data", image: "/manus-storage/pasted_file_8r8hND_image_9a132d69.png" },
    { id: 2, year: "2024", description: "Latest backtesting results", image: "/manus-storage/pasted_file_Cfm4vx_image_6958310f.png" },
    { id: 3, year: "2023", description: "Full year performance data", image: "/manus-storage/pasted_file_ZIcogK_image_830dcab0.png" },
    { id: 4, year: "2022", description: "Market volatility analysis", image: "/manus-storage/pasted_file_Umwm3T_image_ada4da92.png" },
    { id: 5, year: "2021", description: "V-shape recovery patterns", image: "/manus-storage/pasted_file_Ksym91_image_70c7fb22.png" },
    { id: 6, year: "2020", description: "Historical setup validation", image: "/manus-storage/pasted_file_HaSHAs_image_f6757edd.png" },
  ]);

  const handleImageUpload = (id: number, file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBacktestData((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, image: event.target?.result as string }
              : item
          )
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = (id: number) => {
    setBacktestData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, image: null } : item
      )
    );
  };

  return (
    <section
      id="backtesting"
      className="py-24"
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(57, 255, 20, 0.08)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "#39ff14", fontFamily: "'DM Sans', sans-serif" }}
          >
            — Proven Track Record
          </p>
          <h2
            className="display-heading"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#f0f0f0" }}
          >
            6+ YEARS OF <span className="neon-text">BACKTESTING</span>
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto text-sm"
            style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}
          >
            Comprehensive historical data and performance analysis across multiple market cycles.
          </p>
        </div>

        {/* Backtesting Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {backtestData.map((item) => (
            <div
              key={item.id}
              className="rounded-sm overflow-hidden"
              style={{
                background: "#111111",
                border: "1px solid rgba(57, 255, 20, 0.15)",
              }}
            >
              {/* Image area */}
              <div
                className="relative w-full h-40 flex items-center justify-center cursor-pointer group"
                style={{
                  backgroundImage: item.image ? `url(${item.image})` : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  background: item.image
                    ? `url(${item.image}) center / cover no-repeat`
                    : "#0a0a0a",
                }}
                onClick={() => {
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = "image/*";
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) handleImageUpload(item.id, file);
                  };
                  input.click();
                }}
              >
                {!item.image && (
                  <div className="text-center">
                    <Upload
                      size={24}
                      style={{
                        color: "rgba(57, 255, 20, 0.5)",
                        marginBottom: "0.5rem",
                      }}
                    />
                    <p
                      className="text-xs"
                      style={{
                        color: "rgba(57, 255, 20, 0.5)",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      Upload
                    </p>
                  </div>
                )}
                {item.image && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClearImage(item.id);
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: "rgba(0, 0, 0, 0.8)",
                      color: "#39ff14",
                      border: "1px solid rgba(57, 255, 20, 0.3)",
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3
                  className="display-heading text-2xl mb-1"
                  style={{ color: "#39ff14" }}
                >
                  {item.year}
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Discord Button */}
        <div className="flex justify-center mt-12">
          <a
            href="#community"
            className="btn-neon-solid rounded-sm px-8 py-3 flex items-center justify-center gap-2 text-center"
            style={{
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              fontWeight: "500",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            Se alle +600 trades taget og journaled i min discord
          </a>
        </div>
      </div>
    </section>
  );
}
