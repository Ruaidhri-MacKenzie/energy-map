import { Router } from 'express';
import db from '../db/connection.js';

const router = Router();

const LAYER_DESCRIPTIONS = {
  1: 'Solar photovoltaic installations and commercial solar farms across the UK.',
  2: 'Onshore and offshore wind generation facilities, including major offshore arrays.',
  3: 'Nuclear stations, gas-fired facilities, biomass plants, and grid-scale battery storage.',
  4: 'Conventional hydroelectric power stations and mountain pumped-storage schemes.',
  5: 'High-voltage subsea HVDC interconnectors and key national transmission corridors.',
  6: 'Designated National Parks and protected areas relevant to energy planning and environmental constraints.'
};

function formatLayer(row) {
  return {
    ...row,
    description: LAYER_DESCRIPTIONS[row.id] || row.description || '',
    style_config: row.style_config ? JSON.parse(row.style_config) : {},
    visible: Boolean(row.visible)
  };
}

// GET /api/layers - return all layers
router.get('/', (req, res, next) => {
  try {
    const rows = db.prepare('SELECT * FROM layers ORDER BY id ASC').all();
    res.json(rows.map(formatLayer));
  } catch (error) {
    next(error);
  }
});

// GET /api/layers/:id - return single layer by id
router.get('/:id', (req, res, next) => {
  try {
    const row = db.prepare('SELECT * FROM layers WHERE id = ?').get(req.params.id);
    if (!row) {
      return res.status(404).json({ error: 'Layer not found' });
    }
    res.json(formatLayer(row));
  } catch (error) {
    next(error);
  }
});

export default router;
