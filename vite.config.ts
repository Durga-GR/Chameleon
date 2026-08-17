import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';
import { fetchGridCarbonSnapshot } from './src/lib/carbonEngine';
import { explainDecisionAI } from './src/server/geminiService';
import { evaluatePolicy } from './src/lib/policyEngine';

dotenv.config();

function apiServerPlugin(): Plugin {
  return {
    name: 'api-server-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) {
          return next();
        }

        const url = new URL(req.url, `http://${req.headers.host}`);
        
        if (url.pathname === '/api/carbon' && req.method === 'GET') {
          const hourParam = url.searchParams.get('hour');
          const forceLive = url.searchParams.get('forceLive') === 'true';
          const hour = hourParam !== null ? parseInt(hourParam, 10) : undefined;
          const snapshot = await fetchGridCarbonSnapshot(hour, forceLive);
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(snapshot));
          return;
        }

        if (url.pathname === '/api/explain' && req.method === 'POST') {
          let bodyStr = '';
          req.on('data', (chunk) => {
            bodyStr += chunk;
          });
          req.on('end', async () => {
            try {
              const body = JSON.parse(bodyStr || '{}');
              const result = await explainDecisionAI(body);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(result));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Explain failed' }));
            }
          });
          return;
        }

        if (url.pathname === '/api/evaluate' && req.method === 'POST') {
          let bodyStr = '';
          req.on('data', (chunk) => {
            bodyStr += chunk;
          });
          req.on('end', () => {
            try {
              const { service, regions, weight } = JSON.parse(bodyStr || '{}');
              const decision = evaluatePolicy(service, regions, weight);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(decision));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Evaluation failed' }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiServerPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
