require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const simulateRoute = require('./routes/simulate');
const scenariosRoute = require('./routes/scenarios');
const reportRoute = require('./routes/report');

const app = express();
app.use(express.json());

// Allow multiple origins via env, comma-separated
const allow = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
// If none provided, fallback to *
app.use(cors({ origin: allow.length ? allow : '*', methods: ['GET', 'POST', 'DELETE'] }));

app.get('/', (_req, res) => res.json({ ok: true, service: 'roi-backend-simple' }));

app.use('/simulate', simulateRoute);
app.use('/scenarios', scenariosRoute);
app.use('/report', reportRoute);

const PORT = process.env.PORT || 4000; // Render sets PORT for you!

async function start() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => console.log(`✅ Server listening on ${PORT}`));
}
start();
