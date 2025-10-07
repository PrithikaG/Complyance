const express = require('express');
const { simulate } = require('../utils/calc');

const router = express.Router();

router.post('/', (req, res) => {
  try {
    const results = simulate(req.body || {});
    return res.json({ results });
  } catch (e) {
    console.error('simulate error', e);
    return res.status(400).json({ error: 'Invalid inputs' });
  }
});

module.exports = router;
