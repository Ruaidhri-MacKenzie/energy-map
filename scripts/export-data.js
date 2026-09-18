import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dbPath = path.join(rootDir, 'server', 'db', 'energy-map.db');
const staticDataDir = path.join(rootDir, 'client', 'static', 'data');

if (!fs.existsSync(dbPath)) {
  const layersJsonPath = path.join(staticDataDir, 'layers.json');
  if (fs.existsSync(layersJsonPath)) {
    console.log(
      `ℹ Database not found at ${dbPath}. Pre-exported static datasets found in client/static/data - using existing static data.`
    );
    process.exit(0);
  }
  console.error(`Database not found at ${dbPath} and no static data found in ${staticDataDir}`);
  process.exit(1);
}

const db = new DatabaseSync(dbPath);

// Ensure directories
const featuresDir = path.join(staticDataDir, 'features');
const gbeDir = path.join(staticDataDir, 'gbe');
fs.mkdirSync(featuresDir, { recursive: true });
fs.mkdirSync(gbeDir, { recursive: true });

console.log('Exporting database to static JSON files in client/static/data...');

// 1. Export layers.json
const layers = db.prepare('SELECT * FROM layers ORDER BY id ASC').all();
const formattedLayers = layers.map((row) => ({
  ...row,
  description: row.description || '',
  style_config: row.style_config ? JSON.parse(row.style_config) : {},
  visible: Boolean(row.visible),
}));
fs.writeFileSync(
  path.join(staticDataDir, 'layers.json'),
  JSON.stringify(formattedLayers, null, 2),
  'utf-8'
);
console.log(`✓ Exported ${formattedLayers.length} layers to layers.json`);

// 2. Export features per layer
const featureSelect = db.prepare('SELECT * FROM features WHERE layer_id = ? ORDER BY id ASC');
for (const layer of layers) {
  const rows = featureSelect.all(layer.id);
  const features = rows.map((row) => ({
    type: 'Feature',
    id: row.id,
    properties: row.properties ? JSON.parse(row.properties) : {},
    geometry: JSON.parse(row.geometry),
  }));
  const featureCollection = {
    type: 'FeatureCollection',
    features,
  };
  fs.writeFileSync(
    path.join(featuresDir, `${layer.id}.json`),
    JSON.stringify(featureCollection),
    'utf-8'
  );
  console.log(`✓ Exported ${features.length} features for layer ${layer.id} (${layer.name})`);
}

// 3. Export GBE Projects
const projects = db
  .prepare(
    `
  SELECT * FROM gbe_projects ORDER BY (slug = 'gbe-hq-aberdeen' OR status = 'strategic-hub') DESC, is_featured DESC, investment_gbe DESC
`
  )
  .all();
const formattedProjects = projects.map((p) => ({
  ...p,
  partner_orgs: p.partner_orgs ? JSON.parse(p.partner_orgs) : [],
  geometry: {
    type: 'Point',
    coordinates: [p.lng, p.lat],
  },
}));

const projectsData = {
  type: 'FeatureCollection',
  features: formattedProjects.map((p) => ({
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
      is_featured: p.is_featured,
    },
  })),
  projects: formattedProjects,
};

fs.writeFileSync(
  path.join(gbeDir, 'projects.json'),
  JSON.stringify(projectsData, null, 2),
  'utf-8'
);
console.log(`✓ Exported ${formattedProjects.length} GBE projects to gbe/projects.json`);

// 4. Export GBE Targets
const targets = db.prepare('SELECT * FROM gbe_targets ORDER BY target_year ASC, id ASC').all();
fs.writeFileSync(path.join(gbeDir, 'targets.json'), JSON.stringify(targets, null, 2), 'utf-8');
console.log(`✓ Exported ${targets.length} GBE targets to gbe/targets.json`);

// 5. Export GBE Verticals
const verticals = db.prepare('SELECT * FROM gbe_verticals ORDER BY id ASC').all();
const formattedVerticals = verticals.map((v) => ({
  ...v,
  key_technologies: v.key_technologies ? JSON.parse(v.key_technologies) : [],
}));
fs.writeFileSync(
  path.join(gbeDir, 'verticals.json'),
  JSON.stringify(formattedVerticals, null, 2),
  'utf-8'
);
console.log(`✓ Exported ${formattedVerticals.length} GBE verticals to gbe/verticals.json`);

// 6. Export GBE Partnerships
const partnerships = db.prepare('SELECT * FROM gbe_partnerships ORDER BY id ASC').all();
fs.writeFileSync(
  path.join(gbeDir, 'partnerships.json'),
  JSON.stringify(partnerships, null, 2),
  'utf-8'
);
console.log(`✓ Exported ${partnerships.length} GBE partnerships to gbe/partnerships.json`);

// 7. Export GBE Stats
const stats = db
  .prepare(
    `
  SELECT 
    COUNT(*) as total_projects,
    SUM(investment_gbe) as total_gbe_investment,
    SUM(capital_mobilised) as total_capital_mobilised,
    SUM(capacity_mw) as total_capacity_mw,
    SUM(jobs_created) as total_jobs_created,
    SUM(annual_bill_savings) as total_annual_bill_savings,
    SUM(co2_abatement_tons) as total_co2_abatement_tons
  FROM gbe_projects
`
  )
  .get();

const statsData = {
  ...stats,
  clean_power_target_year: 2030,
  aberdeen_hq_hub: {
    name: 'Great British Energy Aberdeen Headquarters',
    city: 'Aberdeen',
    region: 'North East Scotland',
    status: 'Operational Launch',
  },
  targets,
};

fs.writeFileSync(path.join(gbeDir, 'stats.json'), JSON.stringify(statsData, null, 2), 'utf-8');
console.log('✓ Exported GBE stats to gbe/stats.json');

// 8. Enrich with official GBE media and comms content
try {
  const updateScript = path.join(__dirname, 'update-gbe-data.js');
  if (fs.existsSync(updateScript)) {
    import('./update-gbe-data.js');
  }
} catch (err) {
  console.warn('Could not run update-gbe-data.js:', err.message);
}

console.log('\nData export completed successfully!');
