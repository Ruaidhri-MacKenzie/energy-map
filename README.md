# Energy Map

Interactive data layer explorer on a 2D Leaflet map. Touch-first, responsive from smartphone to large screen.

## Tech Stack

| Layer | Technology |
|:---|:---|
| Frontend | SvelteKit (Svelte 5) + Leaflet |
| Backend | Node.js + Express |
| Database | SQLite (better-sqlite3) |
| Build | Vite |

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- npm v10+

## Getting Started

```bash
# Install all dependencies (root, server, client)
npm install

# Set up the database with sample data
npm run db:seed

# Start development servers (API + SvelteKit)
npm run dev
```

The API server runs on `http://localhost:3001` and the SvelteKit dev server on `http://localhost:5173` (with API proxy).

## Project Structure

```
energy-map/
├── server/             # Express API + SQLite
│   ├── index.js        # Server entry point
│   ├── db/             # Database connection, schema, seeds
│   ├── routes/         # API route handlers
│   └── middleware/      # Error handling, etc.
├── client/             # SvelteKit frontend
│   ├── src/
│   │   ├── lib/        # Components, stores, utilities
│   │   └── routes/     # SvelteKit pages
│   └── static/         # Static assets
├── package.json        # Root workspace config
└── README.md
```

## Real UK Open GIS Energy Layers

- **Simplified Layer Item Interface**: Removed the "Visible on map" / "Hidden from map" text strings and GIS shape labels (`point`, `line`, `polygon`) from layer rows for a clean, minimal interface.
- **Rewritten Layer Descriptions**:
  1. **UK Solar Generation Sites**: *Solar photovoltaic installations and commercial solar farms across the UK.*
  2. **UK Wind Farms (Onshore & Offshore)**: *Onshore and offshore wind generation facilities, including major offshore arrays.*
  3. **UK Thermal & Nuclear Power Stations**: *Nuclear stations, gas-fired facilities, biomass plants, and grid-scale battery storage.*
  4. **UK Hydroelectric & Pumped Storage**: *Conventional hydroelectric power stations and mountain pumped-storage schemes.*
  5. **UK Transmission & Interconnectors**: *High-voltage subsea HVDC interconnectors and key national transmission corridors.*
  6. **UK Landscape Constraint Zones**: *Designated National Parks and protected areas relevant to energy planning and environmental constraints.*

## Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Start both servers in development mode |
| `npm run build` | Build the client for production |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run lint` | Check code formatting |
| `npm run format` | Auto-format all code |
