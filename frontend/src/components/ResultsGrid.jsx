import React from "react";

export default function ResultsGrid({ results }) {
  return (
    <section className="card">
      <h3>Results</h3>
      {!results ? <p>—</p> : (
        <ul className="grid2 list">
          {Object.entries(results).map(([k, v]) => (
            <li key={k} className="tile">
              <div className="muted">{k}</div>
              <div className="strong">{v ?? "—"}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
