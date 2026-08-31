CREATE TABLE IF NOT EXISTS layers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK(type IN ('point', 'line', 'polygon')),
  style_config TEXT DEFAULT '{}',
  visible INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  layer_id INTEGER NOT NULL,
  properties TEXT DEFAULT '{}',
  geometry TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (layer_id) REFERENCES layers(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_features_layer_id ON features(layer_id);

-- GBE Specific Tables for HQ Display
CREATE TABLE IF NOT EXISTS gbe_projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  technology TEXT NOT NULL,
  location_name TEXT NOT NULL,
  region TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  investment_gbe REAL DEFAULT 0, -- in £ Millions
  capital_mobilised REAL DEFAULT 0, -- in £ Millions
  capacity_mw REAL DEFAULT 0,
  jobs_created INTEGER DEFAULT 0,
  annual_bill_savings REAL DEFAULT 0, -- in £ Thousands
  co2_abatement_tons INTEGER DEFAULT 0,
  status TEXT NOT NULL, -- 'operational', 'in-construction', 'development', 'strategic-hub'
  summary TEXT NOT NULL,
  details TEXT,
  partner_orgs TEXT, -- JSON array of strings
  media_url TEXT,
  is_featured INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS gbe_targets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pillar TEXT NOT NULL,
  title TEXT NOT NULL,
  target_year INTEGER NOT NULL,
  target_value REAL NOT NULL,
  unit TEXT NOT NULL,
  current_value REAL DEFAULT 0,
  progress_percent INTEGER DEFAULT 0,
  description TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS gbe_live_solar (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  facility_name TEXT NOT NULL,
  facility_type TEXT NOT NULL, -- 'school', 'hospital', 'community-hub'
  region TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  capacity_kw REAL NOT NULL,
  current_generation_kw REAL NOT NULL,
  daily_generation_kwh REAL NOT NULL,
  annual_bill_savings_gbp REAL NOT NULL,
  status TEXT DEFAULT 'active',
  last_updated TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS gbe_verticals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  icon TEXT NOT NULL,
  summary TEXT NOT NULL,
  key_technologies TEXT, -- JSON array
  target_impact TEXT,
  image_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS gbe_partnerships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'government', 'industry', 'academic', 'regional'
  role TEXT NOT NULL,
  description TEXT NOT NULL,
  logo_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
