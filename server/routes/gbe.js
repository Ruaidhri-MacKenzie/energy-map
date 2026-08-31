import express from 'express';
import db from '../db/connection.js';

const router = express.Router();

// 1. Get all GBE Projects
router.get('/projects', (req, res, next) => {
  try {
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

    res.json({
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
    });
  } catch (error) {
    next(error);
  }
});

// 2. Get Single GBE Project by slug
router.get('/projects/:slug', (req, res, next) => {
  try {
    const project = db.prepare('SELECT * FROM gbe_projects WHERE slug = ?').get(req.params.slug);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    project.partner_orgs = project.partner_orgs ? JSON.parse(project.partner_orgs) : [];
    res.json(project);
  } catch (error) {
    next(error);
  }
});

// 3. Get 5-Year Strategic Targets
router.get('/targets', (req, res, next) => {
  try {
    const targets = db.prepare('SELECT * FROM gbe_targets ORDER BY target_year ASC, id ASC').all();
    res.json(targets);
  } catch (error) {
    next(error);
  }
});

// 4. Get Live Solar on Schools & Hospitals Telemetry
router.get('/live-solar', (req, res, next) => {
  try {
    const sites = db.prepare('SELECT * FROM gbe_live_solar ORDER BY capacity_kw DESC').all();
    
    // Add real-time jitter simulation to give live feel if accessed
    const now = new Date();
    const solarHour = (now.getUTCHours() + now.getUTCMinutes() / 60);
    // Solar intensity curve factor
    const daylightFactor = Math.max(0.15, Math.sin(Math.PI * Math.max(0, Math.min(1, (solarHour - 5) / 14))));
    
    const enriched = sites.map(site => {
      const jitter = 0.95 + Math.random() * 0.1;
      const currentGen = +(site.capacity_kw * 0.82 * daylightFactor * jitter).toFixed(1);
      return {
        ...site,
        current_generation_kw: currentGen,
        geometry: {
          type: 'Point',
          coordinates: [site.lng, site.lat]
        }
      };
    });

    const totalCapacity = enriched.reduce((acc, s) => acc + s.capacity_kw, 0);
    const totalCurrentGen = enriched.reduce((acc, s) => acc + s.current_generation_kw, 0);
    const totalDailyKwh = enriched.reduce((acc, s) => acc + s.daily_generation_kwh, 0);
    const totalAnnualSavings = enriched.reduce((acc, s) => acc + s.annual_bill_savings_gbp, 0);

    res.json({
      summary: {
        total_sites: enriched.length,
        total_capacity_kw: +totalCapacity.toFixed(1),
        total_current_generation_kw: +totalCurrentGen.toFixed(1),
        total_daily_kwh: +totalDailyKwh.toFixed(1),
        total_annual_savings_gbp: totalAnnualSavings,
        timestamp: new Date().toISOString()
      },
      sites: enriched
    });
  } catch (error) {
    next(error);
  }
});

// 5. Get Aggregate Statistics
router.get('/stats', (req, res, next) => {
  try {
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

    res.json({
      ...stats,
      clean_power_target_year: 2030,
      aberdeen_hq_hub: {
        name: 'Great British Energy Aberdeen Headquarters',
        city: 'Aberdeen',
        region: 'North East Scotland',
        status: 'Operational Launch'
      },
      targets
    });
  } catch (error) {
    next(error);
  }
});

// 6. Get Strategic Verticals
router.get('/verticals', (req, res, next) => {
  try {
    const verticals = db.prepare('SELECT * FROM gbe_verticals ORDER BY id ASC').all();
    const formatted = verticals.map(v => ({
      ...v,
      key_technologies: v.key_technologies ? JSON.parse(v.key_technologies) : []
    }));
    res.json(formatted);
  } catch (error) {
    next(error);
  }
});

// 7. Get Partnerships
router.get('/partnerships', (req, res, next) => {
  try {
    const partnerships = db.prepare('SELECT * FROM gbe_partnerships ORDER BY id ASC').all();
    res.json(partnerships);
  } catch (error) {
    next(error);
  }
});

export default router;
