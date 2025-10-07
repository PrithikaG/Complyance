export const API = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export async function simulate(inputs) {
  const res = await fetch(`${API}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inputs),
  });
  if (!res.ok) throw new Error(`Simulation failed (${res.status})`);
  const data = await res.json();
  return data.results;
}

export async function listScenarios() {
  const res = await fetch(`${API}/scenarios`);
  if (!res.ok) throw new Error("List failed");
  const data = await res.json();
  return data.scenarios || [];
}

export async function getScenario(id) {
  const res = await fetch(`${API}/scenarios/${id}`);
  if (!res.ok) throw new Error("Get failed");
  return res.json();
}

export async function saveScenario(scenario_name, inputs) {
  const res = await fetch(`${API}/scenarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario_name, inputs }),
  });
  if (!res.ok) throw new Error("Save failed");
  return res.json();
}

export async function deleteScenario(id) {
  const res = await fetch(`${API}/scenarios/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
  return res.json();
}

export async function generateReport({ email, scenario_name, inputs }) {
  const res = await fetch(`${API}/report/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, scenario_name, inputs }),
  });
  if (!res.ok) throw new Error("Report failed");
  const html = await res.text();
  return new Blob([html], { type: "text/html" });
}
