import React from "react";

export default function AppHeader() {
  return (
    <header
      style={{
        width: "100%",
        background: "#fff",
        boxShadow: "0 2px 12px rgba(80,180,255,0.06)",
        padding: "18px 0 12px 0",
        textAlign: "center",
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: 1,
        color: "#4fc3f7",
        position: "sticky",
        top: 0,
        zIndex: 20,
      }}
    >
  Course Maker
    </header>
  );
}
