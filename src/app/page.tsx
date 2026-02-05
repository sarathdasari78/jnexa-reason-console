"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("I feel anxiety about my future");
  const [output, setOutput] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function runReason() {
    setLoading(true);
    setOutput(null);

    const res = await fetch("/api/reason", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const json = await res.json();
    setOutput(json);
    setLoading(false);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#07080b",
        color: "white",
        padding: "40px",
        fontFamily: "system-ui",
      }}
    >
      <h1 style={{ fontSize: "28px" }}>🧠 JNEXA Reason Console</h1>

      <p style={{ opacity: 0.7 }}>
        Phase 81 MVP — Live Reason Intelligence
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          height: "120px",
          marginTop: "20px",
          padding: "12px",
          borderRadius: "12px",
          background: "#111",
          color: "white",
          border: "1px solid #333",
        }}
      />

      <button
        onClick={runReason}
        disabled={loading}
        style={{
          marginTop: "15px",
          padding: "12px 18px",
          borderRadius: "12px",
          border: "none",
          background: "linear-gradient(to right,#4f8cff,#a855f7)",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {loading ? "Running..." : "Run Reason"}
      </button>

      <pre
        style={{
          marginTop: "25px",
          padding: "15px",
          borderRadius: "12px",
          background: "#111",
          border: "1px solid #333",
          fontSize: "13px",
          whiteSpace: "pre-wrap",
        }}
      >
        {output
          ? JSON.stringify(output, null, 2)
          : "Output will appear here..."}
      </pre>
    </main>
  );
}

