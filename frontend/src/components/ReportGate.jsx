import React, { useState } from "react";
import { generateReport } from "../api";

const inputStyle = { padding: 8, border: "1px solid #ccc", borderRadius: 8, width: 280, maxWidth: "100%" };
const btn = { padding: "10px 14px", borderRadius: 8, border: "1px solid #111", background: "#111", color: "#fff", cursor: "pointer" };

export default function ReportGate({ inputs }) {
  const [email, setEmail] = useState("");

  async function download() {
    if (!email || !email.includes("@")) return alert("Enter a valid email");
    const blob = await generateReport({ email, scenario_name: inputs.scenario_name, inputs });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${inputs.scenario_name || "roi-report"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="card">
      <h3>Download Report (Email Required)</h3>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <input
          placeholder="work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <button onClick={download} style={btn}>Get Report</button>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        Downloads an HTML snapshot. Use browser Print → Save as PDF to export as PDF.
      </p>
    </section>
  );
}
