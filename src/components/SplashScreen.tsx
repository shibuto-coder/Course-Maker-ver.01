import React from "react";

export default function SplashScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        padding: 24,
      }}
    >
      {/* Logo: Running shoe + map pin (SVG, minimal) */}
      <div style={{ marginBottom: 32 }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          {/* Map pin base */}
          <ellipse cx="40" cy="60" rx="18" ry="22" fill="url(#grad)" />
          {/* Running shoe (simplified) */}
          <path d="M22 54 Q32 50 50 56 Q60 58 58 62 Q56 66 44 64 Q32 62 22 54 Z" fill="#fff" stroke="#4fc3f7" strokeWidth="2" />
          <circle cx="32" cy="58" r="2" fill="#43e97b" />
          <circle cx="40" cy="60" r="2" fill="#43e97b" />
          <circle cx="48" cy="62" r="2" fill="#43e97b" />
          <defs>
            <linearGradient id="grad" x1="22" y1="38" x2="58" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4fc3f7" />
              <stop offset="1" stopColor="#43e97b" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          background: "linear-gradient(90deg, #4fc3f7, #43e97b)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 12,
          letterSpacing: 1,
        }}
      >
        Run & Walk
      </h1>
      <p style={{ color: "#666", fontSize: 16, marginBottom: 0, textAlign: "center" }}>
        Find your perfect route in seconds
      </p>
    </div>
  );
}
