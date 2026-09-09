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

| Layer           | Technology                                                   |
| :-------------- | :----------------------------------------------------------- |
| Frontend        | SvelteKit (Svelte 5) + Leaflet + Vite                        |
| Architecture    | Standalone Single Page Application (SPA) / Serverless        |
| Adapter         | `@sveltejs/adapter-static` (Pure static build)               |
| Offline / Kiosk | 100% Client-side JSON datasets & offline fallback resilience |

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- npm v10+

## Getting Started

The application is a pure client-side SPA and **does not require any backend server to run**.

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

- SvelteKit Frontend: `http://localhost:5173`

To build the static application for production, static web hosting (GitHub Pages, Netlify, Vercel, S3), or offline touch-screen kiosks:

```bash
# Build the production static SPA (outputs to client/build)
npm run build

# Preview the production static SPA locally
npm run preview
```

## Scripts

| Command               | Description                                                               |
| :-------------------- | :------------------------------------------------------------------------ |
| `npm run dev`         | Start the client SPA development server                                   |
| `npm run build`       | Build the standalone SPA for production / offline kiosks                  |
| `npm run preview`     | Preview the built static SPA locally                                      |
| `npm run check`       | Run SvelteKit & TypeScript type checking                                  |
| `npm run data:export` | Export SQLite database to static JSON files in `client/static/data`       |
| `npm run db:seed`     | Seed SQLite database with UK GIS & GBE datasets and export to static data |
| `npm run dev:all`     | (Optional) Start both Express API server and client concurrently          |
