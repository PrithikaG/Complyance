import React, { useEffect, useState } from "react";
import "./styles.css";
import InputsForm from "./components/InputsForm";
import ResultsGrid from "./components/ResultsGrid";
import Scenarios from "./components/Scenarios";
import ReportGate from "./components/ReportGate";
import { simulate, listScenarios, getScenario, saveScenario, deleteScenario } from "./api";

export default function App() {
  const [inputs, setInputs] = useState({
    scenario_name: "Q4_Pilot",
    monthly_invoice_volume: 2000,
    num_ap_staff: 3,
    avg_hours_per_invoice: 0.17,
    hourly_wage: 30,
    error_rate_manual: 0.5,
    error_cost: 100,
    time_horizon_months: 36,
    one_time_implementation_cost: 50000
  });

  const [results, setResults] = useState(null);
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(false);

  async function doSimulate() {
    setLoading(true);
    try {
      const r = await simulate(inputs);
      setResults(r);
    } catch (e) {
      alert("Simulation failed. Is backend running?");
    } finally {
      setLoading(false);
    }
  }

  async function doSave() {
    if (!inputs.scenario_name.trim()) return alert("Scenario name required");
    try {
      await saveScenario(inputs.scenario_name, inputs);
      await refreshScenarios();
      alert("Saved!");
    } catch {
      alert("Save failed");
    }
  }

  async function refreshScenarios() {
    try {
      const list = await listScenarios();
      setScenarios(list);
    } catch {
      setScenarios([]);
    }
  }

  async function handleLoad(id) {
    try {
      const doc = await getScenario(id);
      setInputs({ scenario_name: doc.scenario_name, ...doc.inputs });
      setResults(doc.results || null);
    } catch {
      alert("Load failed");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this scenario?")) return;
    await deleteScenario(id);
    refreshScenarios();
  }

  useEffect(() => {
    doSimulate();
    refreshScenarios();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="container">
      <h1>Invoicing ROI Simulator</h1>
      <p className="muted">Enter inputs → simulate → save scenarios → download report.</p>

      <InputsForm
        inputs={inputs}
        setInputs={setInputs}
        onSimulate={doSimulate}
        onSave={doSave}
        loading={loading}
      />

      <ResultsGrid results={results} />

      <ReportGate inputs={inputs} />

      <Scenarios
        scenarios={scenarios}
        onLoad={handleLoad}
        onDelete={handleDelete}
      />
    </main>
  );
}
