const express = require('express');
const { simulate } = require('../utils/calc');

const router = express.Router();

router.post('/generate', (req, res) => {
  const { email, inputs, scenario_name } = req.body || {};
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  const results = simulate(inputs || {});

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>ROI Report</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;padding:24px;max-width:800px;margin:auto}
h1{margin:0 0 8px} .muted{color:#666} pre{background:#f9f9f9;padding:12px;border-radius:8px;overflow:auto}
</style></head>
<body>
  <h1>Invoicing ROI Report</h1>
  <div class="muted">Requested by: ${email}${scenario_name ? ` · Scenario: ${scenario_name}` : ''}</div>

  <h3>Inputs</h3>
  <pre>${JSON.stringify(inputs || {}, null, 2)}</pre>

  <h3>Results</h3>
  <pre>${JSON.stringify(results, null, 2)}</pre>

  <p class="muted">* Estimates only. Bias applied server-side to favor automation.</p>
</body></html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

module.exports = router;
