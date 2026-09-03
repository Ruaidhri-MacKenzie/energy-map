/**
 * Export all API data from SQLite to static JSON files.
 * 
 * Produces the exact same JSON responses that the Express API endpoints return,
 * but as static files that can be bundled into the SvelteKit build for offline use.
 * 
 * Usage: node server/db/export-data.js
 * Output: client/static/data/
 */

import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'energy-map.db');
const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

const outputDir = path.join(__dirname, '..', '..', 'client', 'static', 'data');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data));
  const sizeKb = (fs.statSync(filePath).size / 1024).toFixed(1);
  console.log(`  ✓ ${path.relative(outputDir, filePath)} (${sizeKb} KB)`);
}

// --- GBE Projects (mirrors /api/gbe/projects) ---
function exportProjects() {
  const projects = db.prepare(`
    SELECT * FROM gbe_projects ORDER BY (slug = 'gbe-hq-aberdeen' OR status = 'strategic-hub') DESC, is_featured DESC, investment_gbe DESC
  `).all();

  const formatted = projects.map(p => ({
    ...p,
    partner_orgs: p.partner_orgs ? JSON.parse(p.partner_orgs) : [],
    geometry: {
      type: 'Point',
      coordinates: [p.lng, p.lat]
    }
  }));

  const result = {
    type: 'FeatureCollection',
    features: formatted.map(p => ({
      type: 'Feature',
      id: p.id,
      geometry: p.geometry,
      properties: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        technology: p.technology,
        location_name: p.location_name,
        region: p.region,
        investment_gbe: p.investment_gbe,
        capital_mobilised: p.capital_mobilised,
        capacity_mw: p.capacity_mw,
        jobs_created: p.jobs_created,
        annual_bill_savings: p.annual_bill_savings,
        co2_abatement_tons: p.co2_abatement_tons,
        status: p.status,
        summary: p.summary,
        details: p.details,
        partner_orgs: p.partner_orgs,
        media_url: p.media_url,
        is_featured: p.is_featured
      }
    })),
    projects: formatted
  };

  writeJson(path.join(outputDir, 'gbe', 'projects.json'), result);
}

// --- GBE Targets (mirrors /api/gbe/targets) ---
function exportTargets() {
  const targets = db.prepare('SELECT * FROM gbe_targets ORDER BY target_year ASC, id ASC').all();
  writeJson(path.join(outputDir, 'gbe', 'targets.json'), targets);
}

// --- GBE Stats (mirrors /api/gbe/stats) ---
function exportStats() {
  const stats = db.prepare(`
    SELECT 
      COUNT(*) as total_projects,
      SUM(investment_gbe) as total_gbe_investment,
      SUM(capital_mobilised) as total_capital_mobilised,
      SUM(capacity_mw) as total_capacity_mw,
      SUM(jobs_created) as total_jobs_created,
      SUM(annual_bill_savings) as total_annual_bill_savings,
      SUM(co2_abatement_tons) as total_co2_abatement_tons
    FROM gbe_projects
  `).get();

  const targets = db.prepare('SELECT * FROM gbe_targets').all();

  const result = {
    ...stats,
    clean_power_target_year: 2030,
    aberdeen_hq_hub: {
      name: 'Great British Energy Aberdeen Headquarters',
      city: 'Aberdeen',
      region: 'North East Scotland',
      status: 'Operational Launch'
    },
    targets
  };

  writeJson(path.join(outputDir, 'gbe', 'stats.json'), result);
}

// --- GBE Verticals (mirrors /api/gbe/verticals) ---
function exportVerticals() {
  const verticals = db.prepare('SELECT * FROM gbe_verticals ORDER BY id ASC').all();
  const formatted = verticals.map(v => ({
    ...v,
    key_technologies: v.key_technologies ? JSON.parse(v.key_technologies) : []
  }));
  writeJson(path.join(outputDir, 'gbe', 'verticals.json'), formatted);
}

// --- GBE Partnerships (mirrors /api/gbe/partnerships) ---
function exportPartnerships() {
  const partnerships = db.prepare('SELECT * FROM gbe_partnerships ORDER BY id ASC').all();
  writeJson(path.join(outputDir, 'gbe', 'partnerships.json'), partnerships);
}

// --- Layers (mirrors /api/layers) ---
function exportLayers() {
  const rows = db.prepare('SELECT * FROM layers ORDER BY id ASC').all();
  const formatted = rows.map(row => ({
    ...row,
    description: row.description || '',
    style_config: row.style_config ? JSON.parse(row.style_config) : {},
    visible: Boolean(row.visible)
  }));
  writeJson(path.join(outputDir, 'layers.json'), formatted);
  return rows.map(r => r.id);
}

// --- Features per layer (mirrors /api/features/:layerId) ---
function exportFeatures(layerIds) {
  for (const layerId of layerIds) {
    const rows = db.prepare('SELECT * FROM features WHERE layer_id = ? ORDER BY id ASC').all(layerId);

    const features = rows.map(row => ({
      type: 'Feature',
      id: row.id,
      properties: row.properties ? JSON.parse(row.properties) : {},
      geometry: JSON.parse(row.geometry)
    }));

    const result = {
      type: 'FeatureCollection',
      features
    };

    writeJson(path.join(outputDir, 'features', `${layerId}.json`), result);
  }
}

// --- Run all exports ---
console.log('Exporting API data to static JSON...\n');

ensureDir(path.join(outputDir, 'gbe'));
ensureDir(path.join(outputDir, 'features'));

exportProjects();
exportTargets();
exportStats();
exportVerticals();
exportPartnerships();
const layerIds = exportLayers();
exportFeatures(layerIds);

console.log('\n✅ All data exported to client/static/data/');
