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
