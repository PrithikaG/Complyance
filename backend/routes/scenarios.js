const express = require('express');
const Scenario = require('../schema/Scenario');
const { simulate } = require('../utils/calc');

const router = express.Router();

// List scenarios (name + createdAt)
router.get('/', async (_req, res) => {
  const list = await Scenario.find().sort({ createdAt: -1 }).select('scenario_name createdAt');
  res.json({ scenarios: list });
});

// Get one
router.get('/:id', async (req, res) => {
  const doc = await Scenario.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});

// Save / upsert by scenario_name
router.post('/', async (req, res) => {
  const { scenario_name, inputs } = req.body || {};
  if (!scenario_name || typeof inputs !== 'object') {
    return res.status(400).json({ error: 'scenario_name and inputs required' });
  }
  const results = simulate(inputs);
  const doc = await Scenario.findOneAndUpdate(
    { scenario_name },
    { scenario_name, inputs, results },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.status(201).json(doc);
});

// Delete
router.delete('/:id', async (req, res) => {
  await Scenario.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
