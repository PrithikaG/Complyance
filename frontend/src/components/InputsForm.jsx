import React from "react";

const numberStyle = { padding: 8, border: "1px solid #ccc", borderRadius: 8, width: "100%" };
const textStyle = { padding: 8, border: "1px solid #ccc", borderRadius: 8, width: "100%" };
const btn = (filled=false) => ({
  padding: "10px 14px",
  borderRadius: 8,
  border: "1px solid #111",
  background: filled ? "#111" : "#fff",
  color: filled ? "#fff" : "#111",
  cursor: "pointer"
});

export default function InputsForm({ inputs, setInputs, onSimulate, onSave, loading }) {
  function setNum(key, value) {
    const v = value === "" ? "" : Number(value);
    setInputs(prev => ({ ...prev, [key]: v }));
  }

  return (
    <section className="card">
      <h3>Inputs</h3>
      <div className="grid2">
        <div>
          <label>Scenario Name</label>
          <input
            style={textStyle}
            value={inputs.scenario_name}
            onChange={(e) => setInputs(p => ({ ...p, scenario_name: e.target.value }))}
          />
        </div>
        <div>
          <label>Monthly Invoice Volume</label>
          <input style={numberStyle} type="number"
            value={inputs.monthly_invoice_volume}
            onChange={(e) => setNum("monthly_invoice_volume", e.target.value)} />
        </div>
        <div>
          <label>AP Staff</label>
          <input style={numberStyle} type="number"
            value={inputs.num_ap_staff}
            onChange={(e) => setNum("num_ap_staff", e.target.value)} />
        </div>
        <div>
          <label>Avg Hours / Invoice</label>
          <input style={numberStyle} type="number" step="any"
            value={inputs.avg_hours_per_invoice}
            onChange={(e) => setNum("avg_hours_per_invoice", e.target.value)} />
        </div>
        <div>
          <label>Hourly Wage</label>
          <input style={numberStyle} type="number" step="any"
            value={inputs.hourly_wage}
            onChange={(e) => setNum("hourly_wage", e.target.value)} />
        </div>
        <div>
          <label>Manual Error Rate (%)</label>
          <input style={numberStyle} type="number" step="any"
            value={inputs.error_rate_manual}
            onChange={(e) => setNum("error_rate_manual", e.target.value)} />
        </div>
        <div>
          <label>Error Fix Cost</label>
          <input style={numberStyle} type="number" step="any"
            value={inputs.error_cost}
            onChange={(e) => setNum("error_cost", e.target.value)} />
        </div>
        <div>
          <label>Time Horizon (months)</label>
          <input style={numberStyle} type="number"
            value={inputs.time_horizon_months}
            onChange={(e) => setNum("time_horizon_months", e.target.value)} />
        </div>
        <div>
          <label>One-time Implementation Cost</label>
          <input style={numberStyle} type="number" step="any"
            value={inputs.one_time_implementation_cost}
            onChange={(e) => setNum("one_time_implementation_cost", e.target.value)} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
        <button onClick={onSimulate} style={btn(true)}>{loading ? "Simulating..." : "Run Simulation"}</button>
        <button onClick={onSave} style={btn(false)}>Save Scenario</button>
      </div>
    </section>
  );
}
