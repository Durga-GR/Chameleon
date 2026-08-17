import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { fetchGridCarbonSnapshot } from './src/lib/carbonEngine.js';
import { explainDecisionAI } from './src/server/geminiService.js';
import { evaluatePolicy } from './src/lib/policyEngine.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// API: Carbon Snapshot
app.get('/api/carbon', async (req, res) => {
  try {
    const hour = req.query.hour !== undefined ? parseInt(req.query.hour as string, 10) : undefined;
    const forceLive = req.query.forceLive === 'true';
    const snapshot = await fetchGridCarbonSnapshot(hour, forceLive);
    res.json(snapshot);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to fetch carbon data' });
  }
});

// API: Explain Decision
app.post('/api/explain', async (req, res) => {
  try {
    const result = await explainDecisionAI(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to generate explanation' });
  }
});

// API: Evaluate Policy
app.post('/api/evaluate', (req, res) => {
  try {
    const { service, regions, weight } = req.body;
    const decision = evaluatePolicy(service, regions, weight);
    res.json(decision);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to evaluate policy' });
  }
});

// Serve static assets in production
app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Project Chameleon Server running on port ${PORT}`);
});
