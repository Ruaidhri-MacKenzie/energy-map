# Great British Energy (GBE) HQ Touch-Table Digital Showcase

Interactive digital display developed for **Great British Energy's new headquarters in Aberdeen**, delivering a dynamic, evidence-led showcase for touch-screen tables (Annex A) and kiosk environments.

## Showcase Features

1. **Aberdeen HQ & Regional Locus**: Dedicated focus on Aberdeen as the clean energy capital of Europe, workforce skills transition, and regional economic partnerships (RGU, ETZ, Scottish Enterprise).
2. **Interactive UK Geospatial Explorer**: Real UK Open GIS energy layers coupled with confirmed GBE anchor investments (Pentland Floating Offshore Wind, ITM Power Hydrogen Gigafactory, Naked Energy Solar Heat, Solar on Schools & Hospitals, Celtic Sea FLOW, Humber Hydrogen, ScotWind HVDC).
3. **National Economic Impact & Growth Forecaster**: Interactive scenario simulator modeling public capital multiplier (3:1 leverage), jobs created (100k+), clean gigawatts added, and regional economic distribution.
4. **Live Solar on Schools & Hospitals Telemetry Feed**: Real-time telemetry monitoring generation, cumulative kWh, and public bill savings across Scottish and UK public facilities.
5. **Strategic Pillars & Technology Deep-Dives**: Comprehensive multimedia guides on Floating Offshore Wind (FLOW), Green Hydrogen, Rooftop Solar PV/Thermal, and Grid Transmission.
6. **Touch-Table Kiosk Ergonomics & Attract Loop**: Ambient screensaver loop for lobby tables, large 48px+ touch targets, and full offline resilience for external exhibitions and conferences.

## Tech Stack

| Layer | Technology |
|:---|:---|
| Frontend | SvelteKit (Svelte 5) + Leaflet + Vite |
| Backend | Node.js + Express |
| Database | SQLite (node:sqlite DatabaseSync) |
| Offline | Standalone client bundling & static fallback dataset |

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- npm v10+

## Getting Started

```bash
# 1. Install all dependencies (root, server, client)
npm install

# 2. Set up and seed database with real GIS and GBE data
npm run db:seed

# 3. Start development servers (API + SvelteKit)
npm run dev
```

- SvelteKit Frontend: `http://localhost:5173`
- Express REST API: `http://localhost:3001` (mounted at `/api/gbe` and `/api/layers`)

## Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Start both servers in development mode |
| `npm run build` | Build the client for production / offline kiosks |
| `npm run db:seed` | Seed database with real UK GIS & GBE datasets |
| `npm run check` | Run SvelteKit & TypeScript type checking |
