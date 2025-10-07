import React from "react";

const btn = (danger=false) => ({
  padding: "8px 10px",
  borderRadius: 8,
  border: `1px solid ${danger ? "#f33" : "#111"}`,
  color: danger ? "#f33" : "#111",
  background: "#fff",
  cursor: "pointer"
});

export default function Scenarios({ scenarios, onLoad, onDelete }) {
  return (
    <section className="card">
      <h3>Saved Scenarios</h3>
      <ul className="list">
        {scenarios.map((s) => (
          <li key={s._id} className="row">
            <div>
              <div className="strong">{s.scenario_name}</div>
              <div className="muted small">{new Date(s.createdAt).toLocaleString()}</div>
            </div>
            <div className="actions">
              <button onClick={() => onLoad(s._id)} style={btn(false)}>Load</button>
              <button onClick={() => onDelete(s._id)} style={btn(true)}>Delete</button>
            </div>
          </li>
        ))}
        {scenarios.length === 0 && <li className="muted">No scenarios saved yet.</li>}
      </ul>
    </section>
  );
}
