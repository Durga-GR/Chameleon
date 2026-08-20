# Project Chameleon: Carbon-Aware Microservice Migration Platform

> **Real-time Spatial-Temporal Workload Migration with Explainable AI & Mathematical Hurdle Policies**

Project Chameleon is an intelligent, carbon-aware workload orchestration and migration decision engine. It dynamically evaluates the trade-off between **regional grid carbon intensity ($gCO_2/kWh$)** and **workload migration penalties (network egress + container image pull overhead)** to make optimal spatial-temporal migration decisions across global cloud data centers.

---

## 📸 Screenshots

### Dashboard Overview
Real-time global grid topology, operator weight dial, 24h diurnal timeline, fleet carbon delta, and the microservice fleet grid.

![Dashboard Overview](./assets/dashboard-overview.png)

### Add Microservice Modal
Add custom workloads to the fleet with configurable image size, egress rate, category, and datacenter — disruption cost is derived live.

![Add Microservice Modal](./assets/add-microservice-modal.png)

### Live Carbon Data Updates
The dashboard reflects live carbon intensity fluctuations across regions as the simulation runs.

![Dashboard Live Update](./assets/dashboard-live-update.png)

---

## 🌟 Key Capabilities & Features

### 1. Spatial-Temporal Carbon Tracking Engine
- **Live Regional Carbon Feeds & Fallbacks**: Integrates with live grid APIs (Electricity Maps) alongside diurnal 24-hour simulation curves for key cloud regions:
  - **France (`europe-west9`)**: Nuclear baseline (~55–80 gCO₂/kWh).
  - **US East / New York (`us-east4`)**: Mixed natural gas/renewables (~280–420 gCO₂/kWh).
  - **India / Central (`asia-south1`)**: Coal baseline with strong midday solar peaks (~450–780 gCO₂/kWh).
- **Interactive 24-Hour Diurnal Timeline**: Scrub, play, or jump through time to observe day/night solar fluctuations and temporal clean energy windows.

### 2. Multi-Objective Mathematical Policy Engine
Workloads are evaluated using a strict cost-benefit formula:
$$\Delta\text{Carbon} = \text{Current Grid Intensity} - \text{Target Grid Intensity}$$
$$\text{Migration Cost Penalty} = \text{Image Size Overhead} + \text{Data Egress Cost}$$
$$\text{Threshold Decision} = \Delta\text{Carbon} \times w > \text{Penalty}$$

- **Operator Weight Dial ($w \in [0.0, 1.0]$)**: Allows platform operators to tune tolerance between aggressive carbon reduction ($w \to 1.0$) and high stability / low disruption ($w \to 0.0$).
- **Multi-Service Catalog**: Preloaded with stateful, stateless, batch, and streaming microservices (e.g., Video Transcoder, Payment Gateway, Analytics Pipeline, AI Inference Worker), with support for adding custom services dynamically.

### 3. Interactive Global Vector Map
- Real-time SVG world topology visualization displaying active data center nodes, regional carbon badges, and animated migration vector arcs illustrating workload transitions across continents.

### 4. Explainable AI with Google Gemini (3.7 Flash)
- **Natural Language Decision Reasoning**: Automatically generates human-readable justifications explaining *why* a service was migrated or retained, analyzing container size, network latency, carbon delta, and operator tolerance.
- **Audio Voice Synthesis**: Built-in speech synthesis to listen to AI explanations during demos and presentations.

### 5. Zero-Downtime Migration Execution CLI
- **Interactive Simulation Terminal**: Demonstrates the step-by-step production migration lifecycle:
  1. Image pre-pulling across target node pools
  2. Replica warming & health probing
  3. Connection draining & graceful state handoff
  4. Zero-downtime DNS traffic shift
  5. Old pod termination & carbon savings calculation

### 6. Curated Editorial UI & Theming
- Multiple high-contrast themes optimized for presentations and projectors: **Linen & Cobalt**, **Nordic Ice**, **Warm Clay**, and **Sage Dew**.

---

## 🏗️ Architecture & Tech Stack

```
project-chameleon/
├── api/                     # Vercel Serverless Function handlers
│   ├── carbon.ts            # GET /api/carbon - Regional grid carbon snapshot
│   ├── evaluate.ts          # POST /api/evaluate - Policy engine execution
│   └── explain.ts           # POST /api/explain - Gemini AI explanation generator
├── src/
│   ├── components/          # Modular React UI components
│   │   ├── WorldMap.tsx              # Vector map with migration trajectory arcs
│   │   ├── MicroserviceGrid.tsx      # Service cards & status indicators
│   │   ├── TradeoffControls.tsx      # Operator slider (w) & 24h diurnal timeline
│   │   ├── TradeoffMatrixChart.tsx   # Carbon vs. Cost trade-off charts
│   │   ├── GridDiurnalChart.tsx      # 24h regional carbon intensity curves
│   │   ├── ExecutionTerminal.tsx     # Simulated CLI migration orchestrator
│   │   └── AddServiceModal.tsx       # Custom service creation modal
│   ├── lib/
│   │   ├── carbonEngine.ts           # Carbon intensity calculations & API clients
│   │   └── policyEngine.ts           # Mathematical hurdle migration algorithms
│   ├── server/
│   │   └── geminiService.ts          # Gemini 3.7 Flash API integration
│   ├── types/               # Shared TypeScript schemas & interfaces
│   ├── App.tsx              # Root application dashboard
│   └── index.css            # Tailwind CSS styling & theme palettes
├── server.ts                # Express backend entry point with Vite middleware
├── vercel.json               # Vercel deployment configuration
└── package.json              # Dependencies & build scripts
```

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18+ or 20+
- npm or bun

### 1. Installation
```bash
git clone <your-repo-url>
cd project-chameleon
npm install
```

### 2. Configure Environment Variables (Optional)
Create a `.env` file in the root directory:
```env
# Optional: Gemini API Key for live AI explanations (falls back to heuristic reasoning if omitted)
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Electricity Maps API token for live grid telemetry
ELECTRICITY_MAPS_API_KEY=your_token_here
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## ☁️ Deployment Guide

### Deploying to Vercel
1. Push your repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Add `GEMINI_API_KEY` (optional) under Environment Variables.
7. Click **Deploy**.

### Deploying via Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "run", "start"]
```

---

## 📊 Evaluation Metrics & Formulas

| Metric | Definition | Unit |
| :--- | :--- | :--- |
| **Grid Intensity ($I$)** | Direct carbon emissions per unit of electrical energy consumed | $\text{gCO}_2/\text{kWh}$ |
| **Egress Overhead ($C_e$)** | Network payload & synchronization cost to move workload state | $\text{gCO}_2\text{ equivalent}$ |
| **Pull Overhead ($C_p$)** | Cold-start energy overhead of pulling container layers | $\text{gCO}_2\text{ equivalent}$ |
| **Operator Weight ($w$)** | Policy sensitivity multiplier balancing savings against operational friction | $[0.0 - 1.0]$ |
| **Net Carbon Savings** | Avoided operational emissions minus one-time migration cost | $\text{kg CO}_2 / \text{day}$ |

---

## 📜 License
This project is open source and available under the MIT License.
