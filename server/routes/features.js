import { Router } from 'express';
import db from '../db/connection.js';

const router = Router();

function getCoordinates(geometry) {
  const coords = [];
  function extract(node) {
    if (!node || !Array.isArray(node)) return;
    if (typeof node[0] === 'number' && typeof node[1] === 'number') {
      coords.push(node);
    } else {
      for (const child of node) {
        extract(child);
      }
    }
  }
  if (geometry && geometry.coordinates) {
    extract(geometry.coordinates);
  }
  return coords;
}

function featureInBBox(geometry, minLng, minLat, maxLng, maxLat) {
  const coords = getCoordinates(geometry);
  if (coords.length === 0) return false;

  let gMinLng = Infinity;
  let gMaxLng = -Infinity;
  let gMinLat = Infinity;
  let gMaxLat = -Infinity;

  for (const [lng, lat] of coords) {
    if (lng < gMinLng) gMinLng = lng;
    if (lng > gMaxLng) gMaxLng = lng;
    if (lat < gMinLat) gMinLat = lat;
    if (lat > gMaxLat) gMaxLat = lat;
  }

  // Check bounding box overlap
  return !(gMaxLng < minLng || gMinLng > maxLng || gMaxLat < minLat || gMinLat > maxLat);
}

// GET /api/features/:layerId - return a GeoJSON FeatureCollection
router.get('/:layerId', (req, res, next) => {
  try {
    const layer = db.prepare('SELECT id FROM layers WHERE id = ?').get(req.params.layerId);
    if (!layer) {
      return res.status(404).json({ error: 'Layer not found' });
    }

    const rows = db
      .prepare('SELECT * FROM features WHERE layer_id = ? ORDER BY id ASC')
      .all(req.params.layerId);

    let features = rows.map((row) => ({
      type: 'Feature',
      id: row.id,
      properties: row.properties ? JSON.parse(row.properties) : {},
      geometry: JSON.parse(row.geometry),
    }));

    if (req.query.bbox) {
      const parts = req.query.bbox.split(',').map(Number);
      if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
        const [minLng, minLat, maxLng, maxLat] = parts;
        features = features.filter((f) =>
          featureInBBox(f.geometry, minLng, minLat, maxLng, maxLat)
        );
      }
    }

    res.json({
      type: 'FeatureCollection',
      features,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
