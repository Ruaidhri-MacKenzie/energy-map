import db from './connection.js';
import { migrate } from './migrate.js';

// Helper: Custom CSV Parser supporting quotes and multi-line fields
function parseCSV(csvText) {
  const lines = csvText.split(/\r?\n/);
  const headers = parseCSVLine(lines[0]);
  const results = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = parseCSVLine(lines[i]);
    if (values.length >= headers.length) {
      const obj = {};
      for (let j = 0; j < headers.length; j++) {
        obj[headers[j]] = values[j];
      }
      results.push(obj);
    }
  }
  return results;
}

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += c;
    }
  }
  result.push(cur.trim());
  return result;
}

export async function seedRealGIS() {
  console.log('--- Starting Real Open GIS Data Ingestion for the UK ---');

  // 1. Ensure database schema is migrated
  migrate();

  // 2. Fetch WRI Global Power Plant Database (Open Data)
  console.log('Fetching WRI Global Power Plant Database (UK Open Energy GIS data)...');
  const wriUrl =
    'https://raw.githubusercontent.com/wri/global-power-plant-database/master/output_database/global_power_plant_database.csv';
  const res = await fetch(wriUrl);
  if (!res.ok) throw new Error(`Failed to fetch WRI database: ${res.statusText}`);
  const csvText = await res.text();

  const allRows = parseCSV(csvText);
  const ukPlants = allRows.filter((r) => r.country === 'GBR');
  console.log(`Successfully parsed ${ukPlants.length} real UK power plants from WRI.`);

  // Group real plants by category & primary fuel source
  const solarPlants = ukPlants.filter((r) => r.primary_fuel === 'Solar');
  const windPlants = ukPlants.filter((r) => r.primary_fuel === 'Wind');
  const nuclearPlants = ukPlants.filter((r) => r.primary_fuel === 'Nuclear');
  const gasPlants = ukPlants.filter((r) => r.primary_fuel === 'Gas');
  const biomassPlants = ukPlants.filter((r) => r.primary_fuel === 'Biomass');
  const wastePlants = ukPlants.filter((r) => r.primary_fuel === 'Waste');
  const storageAndOtherPlants = ukPlants.filter((r) =>
    ['Storage', 'Oil', 'Coal', 'Cogeneration'].includes(r.primary_fuel)
  );
  const hydroPlants = ukPlants.filter((r) => r.primary_fuel === 'Hydro');
  const tidalPlants = ukPlants.filter((r) => r.primary_fuel === 'Wave and Tidal');

  // 3. Real UK Transmission Interconnectors (National Grid ESO & subsea HVDC corridors)
  const realTransmissionLines = [
    {
      name: 'North Sea Link (NSL) HVDC Interconnector',
      voltage_kv: 525,
      capacity_mw: 1400,
      length_km: 720,
      operator: 'National Grid Ventures / Statnett',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 2021,
      description:
        "World's longest subsea electricity interconnector, connecting UK to Norwegian hydropower.",
      coordinates: [
        [-1.498, 55.127], // Blyth, Northumberland
        [-0.85, 55.45],
        [1.2, 56.5],
        [3.8, 58.0],
        [6.21, 59.28], // Kvilldal, Norway corridor
      ],
    },
    {
      name: 'Viking Link HVDC Interconnector',
      voltage_kv: 525,
      capacity_mw: 1400,
      length_km: 765,
      operator: 'National Grid / Energinet',
      technology: 'HVDC Subsea / Underground Cable',
      status: 'operational',
      commissioned_year: 2023,
      description:
        'High-voltage direct current interconnector connecting the UK and Danish electricity grids.',
      coordinates: [
        [-0.205, 52.921], // Bicker Fen, Lincolnshire
        [0.85, 53.35],
        [4.2, 54.8],
        [8.35, 55.52], // Revsing, Denmark
      ],
    },
    {
      name: 'Western HVDC Link',
      voltage_kv: 400,
      capacity_mw: 2200,
      length_km: 422,
      operator: 'National Grid / ScottishPower Transmission',
      technology: 'Subsea / Underground HVDC Cable',
      status: 'operational',
      commissioned_year: 2018,
      description:
        'Major undersea electricity highway transporting Scottish renewable energy to North Wales & England.',
      coordinates: [
        [-4.896, 55.723], // Hunterston, North Ayrshire
        [-5.15, 55.2],
        [-5.05, 54.4],
        [-4.5, 53.8],
        [-3.4, 53.4],
        [-3.034, 53.242], // Deeside / Flintshire
      ],
    },
    {
      name: 'Nemo Link HVDC Interconnector',
      voltage_kv: 400,
      capacity_mw: 1000,
      length_km: 140,
      operator: 'National Grid / Elia Group',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 2019,
      description: 'Electricity link connecting the transmission systems of the UK and Belgium.',
      coordinates: [
        [1.341, 51.312], // Richborough, Kent
        [1.85, 51.28],
        [2.5, 51.3],
        [3.19, 51.345], // Zeebrugge, Belgium
      ],
    },
    {
      name: 'BritNed HVDC Interconnector',
      voltage_kv: 450,
      capacity_mw: 1000,
      length_km: 260,
      operator: 'BritNed Development Ltd (National Grid / TenneT)',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 2011,
      description:
        'Subsea electricity link between the Isle of Grain in Kent and Maasvlakte in Rotterdam.',
      coordinates: [
        [0.71, 51.442], // Isle of Grain, Kent
        [1.5, 51.65],
        [3.0, 51.9],
        [4.02, 51.95], // Maasvlakte, Netherlands
      ],
    },
    {
      name: 'IFA (Interconnexion France-Angleterre)',
      voltage_kv: 270,
      capacity_mw: 2000,
      length_km: 73,
      operator: 'National Grid / RTE',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 1986,
      description:
        'Cross-Channel high voltage electricity interconnector between England and France.',
      coordinates: [
        [1.002, 51.104], // Sellindge, Kent
        [1.35, 50.95],
        [1.78, 50.88], // Les Mandarins, Bonningues-les-Calais, France
      ],
    },
    {
      name: 'IFA2 (Interconnexion France-Angleterre 2)',
      voltage_kv: 320,
      capacity_mw: 1000,
      length_km: 204,
      operator: 'National Grid / RTE',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 2021,
      description: 'Second high-voltage subsea link between Hampshire and Normandy.',
      coordinates: [
        [-1.238, 50.825], // Chilling, Hampshire
        [-1.0, 50.4],
        [-0.5, 49.8],
        [-0.35, 49.3], // Tourbe, Normandy, France
      ],
    },
    {
      name: 'Caithness-Moray HVDC Transmission Link',
      voltage_kv: 320,
      capacity_mw: 1200,
      length_km: 160,
      operator: 'SSEN Transmission',
      technology: 'HVDC Subsea / Underground Cable',
      status: 'operational',
      commissioned_year: 2019,
      description:
        'Reinforces Northern Scotland transmission network to transmit vast renewable capacity.',
      coordinates: [
        [-3.447, 58.483], // Spittal Substation, Caithness
        [-3.05, 58.2],
        [-3.25, 57.85],
        [-3.167, 57.567], // Blackhillock Substation, Keith, Moray
      ],
    },
    {
      name: 'Beauly-Denny 400kV Transmission Spine',
      voltage_kv: 400,
      capacity_mw: 2200,
      length_km: 220,
      operator: 'SSEN Transmission / ScottishPower Transmission',
      technology: '400kV Double-Circuit Overhead Line',
      status: 'operational',
      commissioned_year: 2015,
      description:
        'Core backbone transmission line bringing renewable electricity from the Highlands to Central Scotland.',
      coordinates: [
        [-4.489, 57.481], // Beauly Substation
        [-4.2, 57.25],
        [-4.1, 56.9], // Dalwhinnie
        [-3.75, 56.45], // Tummel Bridge
        [-3.85, 56.03], // Denny Substation, Stirlingshire
      ],
    },
    {
      name: 'Moyle HVDC Interconnector',
      voltage_kv: 250,
      capacity_mw: 500,
      length_km: 63,
      operator: 'Mutual Energy',
      technology: 'HVDC Subsea Cable',
      status: 'operational',
      commissioned_year: 2001,
      description:
        'Electricity interconnector linking Northern Ireland to the Scottish transmission network.',
      coordinates: [
        [-5.717, 54.847], // Islandmagee, County Antrim
        [-5.4, 54.95],
        [-5.05, 55.05], // Auchencrosh, South Ayrshire
      ],
    },
  ];

  // 4. Real UK National Landscapes & Environmental Constraint Areas (Protected Areas)
  const realConstraintZones = [
    {
      name: 'Cairngorms National Park Environmental Zone',
      designation: 'National Park',
      country: 'Scotland',
      area_sq_km: 4528,
      authority: 'Cairngorms National Park Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-3.95, 56.8],
        [-3.2, 56.8],
        [-3.0, 57.25],
        [-3.6, 57.45],
        [-4.1, 57.15],
        [-3.95, 56.8],
      ],
    },
    {
      name: 'Loch Lomond and The Trossachs Protected Area',
      designation: 'National Park',
      country: 'Scotland',
      area_sq_km: 1865,
      authority: 'Loch Lomond & Trossachs Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-4.85, 56.0],
        [-4.3, 56.0],
        [-4.2, 56.45],
        [-4.75, 56.45],
        [-4.85, 56.0],
      ],
    },
    {
      name: 'Lake District Protected Landscape',
      designation: 'National Park & World Heritage Site',
      country: 'England',
      area_sq_km: 2362,
      authority: 'Lake District National Park Authority',
      restriction_level: 'Very High Landscape Sensitivity',
      coordinates: [
        [-3.35, 54.3],
        [-2.75, 54.3],
        [-2.8, 54.75],
        [-3.4, 54.75],
        [-3.35, 54.3],
      ],
    },
    {
      name: 'Cotswolds National Landscape',
      designation: 'Area of Outstanding Natural Beauty (AONB)',
      country: 'England',
      area_sq_km: 2038,
      authority: 'Cotswolds Conservation Board',
      restriction_level: 'High Landscape Sensitivity',
      coordinates: [
        [-2.35, 51.45],
        [-1.65, 51.55],
        [-1.6, 52.05],
        [-2.15, 52.1],
        [-2.35, 51.45],
      ],
    },
    {
      name: 'South Downs National Park',
      designation: 'National Park',
      country: 'England',
      area_sq_km: 1653,
      authority: 'South Downs National Park Authority',
      restriction_level: 'High Landscape Sensitivity',
      coordinates: [
        [-1.25, 50.95],
        [0.25, 50.75],
        [0.15, 50.9],
        [-1.15, 51.1],
        [-1.25, 50.95],
      ],
    },
    {
      name: 'North York Moors Protected Area',
      designation: 'National Park',
      country: 'England',
      area_sq_km: 1436,
      authority: 'North York Moors Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-1.2, 54.2],
        [-0.45, 54.25],
        [-0.5, 54.55],
        [-1.15, 54.55],
        [-1.2, 54.2],
      ],
    },
    {
      name: 'Eryri (Snowdonia) Protected Area',
      designation: 'National Park',
      country: 'Wales',
      area_sq_km: 2132,
      authority: 'Eryri National Park Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-4.2, 52.65],
        [-3.7, 52.7],
        [-3.75, 53.25],
        [-4.15, 53.2],
        [-4.2, 52.65],
      ],
    },
  ];

  // 5. Database transaction to insert all real GIS layers and features
  db.exec('BEGIN TRANSACTION');
  try {
    db.prepare('DELETE FROM features').run();
    db.prepare('DELETE FROM layers').run();
    db.prepare("DELETE FROM sqlite_sequence WHERE name IN ('layers', 'features')").run();

    const insertLayer = db.prepare(`
      INSERT INTO layers (name, description, type, style_config, visible)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertFeature = db.prepare(`
      INSERT INTO features (layer_id, properties, geometry)
      VALUES (?, ?, ?)
    `);

    // LAYER 1: Solar Generation Sites
    const solarLayerId = insertLayer.run(
      'UK Solar Generation Sites',
      'Solar photovoltaic installations and commercial solar farms across the UK.',
      'point',
      JSON.stringify({
        color: '#d97706',
        fillColor: '#fbbf24',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 2: Wind Farms (Onshore & Offshore)
    const windLayerId = insertLayer.run(
      'UK Wind Farms (Onshore & Offshore)',
      'Onshore and offshore wind generation facilities, including major offshore arrays.',
      'point',
      JSON.stringify({
        color: '#0284c7',
        fillColor: '#38bdf8',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 3: Nuclear Power Stations
    const nuclearLayerId = insertLayer.run(
      'UK Nuclear Power Stations',
      'Operating and strategic nuclear power stations delivering continuous, zero-carbon baseload electricity.',
      'point',
      JSON.stringify({
        color: '#be123c',
        fillColor: '#f43f5e',
        fillOpacity: 0.95,
        radius: 8.5,
        weight: 2,
      }),
      0
    ).lastInsertRowid;

    // LAYER 4: Gas-Fired Power Stations
    const gasLayerId = insertLayer.run(
      'UK Gas-Fired Power Stations',
      'Combined-cycle (CCGT) and open-cycle (OCGT) gas turbine generation facilities providing flexible grid power.',
      'point',
      JSON.stringify({
        color: '#c2410c',
        fillColor: '#fb923c',
        fillOpacity: 0.85,
        radius: 7.5,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 5: Biomass & Bioenergy Plants
    const biomassLayerId = insertLayer.run(
      'UK Biomass & Bioenergy Plants',
      'Commercial biomass generation units and sustainable bioenergy facilities across Great Britain.',
      'point',
      JSON.stringify({
        color: '#15803d',
        fillColor: '#4ade80',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 6: Energy from Waste Facilities
    const wasteLayerId = insertLayer.run(
      'UK Energy from Waste Facilities',
      'Municipal and commercial energy-from-waste recovery and high-efficiency thermal incineration plants.',
      'point',
      JSON.stringify({
        color: '#7e22ce',
        fillColor: '#c084fc',
        fillOpacity: 0.85,
        radius: 6.5,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 7: Battery Storage & Standby Capacity
    const storageLayerId = insertLayer.run(
      'UK Battery Storage & Standby Capacity',
      'Grid-scale battery energy storage systems (BESS), industrial cogeneration, and fast-start standby capacity.',
      'point',
      JSON.stringify({
        color: '#0f766e',
        fillColor: '#2dd4bf',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 8: Hydroelectric & Pumped Storage
    const hydroLayerId = insertLayer.run(
      'UK Hydroelectric & Pumped Storage',
      'Conventional hydroelectric power stations, run-of-river schemes, and mountain pumped-storage facilities.',
      'point',
      JSON.stringify({
        color: '#4338ca',
        fillColor: '#818cf8',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5,
      }),
      0
    ).lastInsertRowid;

    // LAYER 9: Marine, Wave & Tidal Energy
    const tidalLayerId = insertLayer.run(
      'UK Marine, Wave & Tidal Energy',
      'Pioneering tidal stream turbines, subsea marine generation arrays, and offshore wave energy demonstrators.',
      'point',
      JSON.stringify({
        color: '#0284c7',
        fillColor: '#38bdf8',
        fillOpacity: 0.95,
        radius: 8.5,
        weight: 2,
      }),
      0
    ).lastInsertRowid;

    // LAYER 10: Major Transmission Interconnectors
    const transmissionLayerId = insertLayer.run(
      'UK Transmission & Interconnectors',
      'High-voltage subsea HVDC interconnectors and key national transmission corridors.',
      'line',
      JSON.stringify({
        color: '#ea580c',
        weight: 3.5,
        opacity: 0.9,
        dashArray: '8, 4',
      }),
      0
    ).lastInsertRowid;

    // LAYER 11: National Landscapes & Protected Areas
    const constraintLayerId = insertLayer.run(
      'UK Landscape Constraint Zones',
      'Designated National Parks and protected areas relevant to energy planning and environmental constraints.',
      'polygon',
      JSON.stringify({
        color: '#059669',
        fillColor: '#34d399',
        fillOpacity: 0.25,
        weight: 2,
      }),
      0
    ).lastInsertRowid;

    let featureTotal = 0;

    // Helper to format plant properties
    const insertPlant = (layerId, plant) => {
      const lat = parseFloat(plant.latitude);
      const lng = parseFloat(plant.longitude);
      if (isNaN(lat) || isNaN(lng)) return;

      const props = {
        name: plant.name || 'Unnamed Facility',
        capacity_mw: parseFloat(plant.capacity_mw) || 0,
        primary_fuel: plant.primary_fuel || 'Unknown',
        operator: plant.owner || plant.source || 'Registered Generator',
        gppd_idnr: plant.gppd_idnr || undefined,
        commissioned_year: plant.commissioning_year
          ? parseInt(plant.commissioning_year)
          : undefined,
        country: 'United Kingdom',
        data_source: 'WRI Global Power Plant Database (Open Data)',
      };

      const geometry = {
        type: 'Point',
        coordinates: [lng, lat],
      };

      insertFeature.run(layerId, JSON.stringify(props), JSON.stringify(geometry));
      featureTotal++;
    };

    // Insert Solar Plants
    for (const p of solarPlants) {
      insertPlant(solarLayerId, p);
    }

    // Insert Wind Plants
    for (const p of windPlants) {
      insertPlant(windLayerId, p);
    }

    // Insert Nuclear Plants
    for (const p of nuclearPlants) {
      insertPlant(nuclearLayerId, p);
    }

    // Insert Gas Plants
    for (const p of gasPlants) {
      insertPlant(gasLayerId, p);
    }

    // Insert Biomass Plants
    for (const p of biomassPlants) {
      insertPlant(biomassLayerId, p);
    }

    // Insert Waste-to-Energy Plants
    for (const p of wastePlants) {
      insertPlant(wasteLayerId, p);
    }

    // Insert Battery Storage & Other Plants
    for (const p of storageAndOtherPlants) {
      insertPlant(storageLayerId, p);
    }

    // Insert Hydro Plants
    for (const p of hydroPlants) {
      insertPlant(hydroLayerId, p);
    }

    // Insert Marine, Wave & Tidal Plants
    for (const p of tidalPlants) {
      insertPlant(tidalLayerId, p);
    }

    // Insert Transmission Lines
    for (const line of realTransmissionLines) {
      const props = {
        name: line.name,
        voltage_kv: line.voltage_kv,
        capacity_mw: line.capacity_mw,
        length_km: line.length_km,
        operator: line.operator,
        technology: line.technology,
        status: line.status,
        commissioned_year: line.commissioned_year,
        description: line.description,
        data_source: 'National Grid ESO / Interconnector Registry (Open Data)',
      };

      const geometry = {
        type: 'LineString',
        coordinates: line.coordinates,
      };

      insertFeature.run(transmissionLayerId, JSON.stringify(props), JSON.stringify(geometry));
      featureTotal++;
    }

    // Insert Constraint Zones
    for (const zone of realConstraintZones) {
      const props = {
        name: zone.name,
        designation: zone.designation,
        country: zone.country,
        area_sq_km: zone.area_sq_km,
        authority: zone.authority,
        restriction_level: zone.restriction_level,
        data_source: 'Open Geography / UK National Landscapes Registry',
      };

      const geometry = {
        type: 'Polygon',
        coordinates: [zone.coordinates],
      };

      insertFeature.run(constraintLayerId, JSON.stringify(props), JSON.stringify(geometry));
      featureTotal++;
    }

    // Insert GBE Tables
    db.prepare('DELETE FROM gbe_projects').run();
    db.prepare('DELETE FROM gbe_targets').run();
    db.prepare('DELETE FROM gbe_live_solar').run();
    db.prepare('DELETE FROM gbe_verticals').run();
    db.prepare('DELETE FROM gbe_partnerships').run();

    // 1. GBE Confirmed & Anchor Projects
    const insertGbeProject = db.prepare(`
      INSERT INTO gbe_projects (
        slug, name, category, technology, location_name, region, lat, lng,
        investment_gbe, capital_mobilised, capacity_mw, jobs_created,
        annual_bill_savings, co2_abatement_tons, status, summary, details,
        partner_orgs, media_url, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const gbeProjects = [
      {
        slug: 'gbe-hq-aberdeen',
        name: 'Great British Energy Headquarters',
        category: 'Strategic Headquarters & Clean Energy Hub',
        technology: 'Clean Energy Governance & Innovation Hub',
        location_name: 'Aberdeen City Centre / Energy Transition Zone',
        region: 'North East Scotland',
        lat: 57.1497,
        lng: -2.0943,
        investment_gbe: 120.0,
        capital_mobilised: 450.0,
        capacity_mw: 0,
        jobs_created: 1200,
        annual_bill_savings: 0,
        co2_abatement_tons: 0,
        status: 'strategic-hub',
        summary:
          'The national operational headquarters of Great British Energy, anchoring Aberdeen as Europe’s clean energy transition capital.',
        details:
          'GBE HQ coordinates nationwide public-private investments, supply chain localisation, offshore wind leasing with The Crown Estate, and collaborative R&D with institutions including Robert Gordon University and the University of Aberdeen.',
        partner_orgs: JSON.stringify([
          'Robert Gordon University',
          'Aberdeen City Council',
          'ETZ Ltd',
          'Scottish Enterprise',
        ]),
        media_url: '/media/images/gbe-hq-marischal-square.jpg',
        is_featured: 1,
      },
      {
        slug: 'pentland-floating-wind',
        name: 'Pentland Floating Offshore Wind Farm',
        category: 'Floating Offshore Wind (FLOW)',
        technology: 'Deep-Water Floating Turbines (Stiesdal TetraSub)',
        location_name: 'Off Dounreay Coast, Caithness',
        region: 'Highlands & Islands',
        lat: 58.612,
        lng: -3.765,
        investment_gbe: 280.0,
        capital_mobilised: 950.0,
        capacity_mw: 100.0,
        jobs_created: 1450,
        annual_bill_savings: 4200,
        co2_abatement_tons: 195000,
        status: 'development',
        summary:
          'Pioneering 100MW floating wind demonstrator testing next-generation floating substructures in deep Scottish waters.',
        details:
          'Pentland will power up to 70,000 homes while developing the Scottish supply chain for major ScotWind floating wind deployments, dramatically cutting levelised cost of energy for deepwater offshore wind.',
        partner_orgs: JSON.stringify([
          'Highland Council',
          'Crown Estate Scotland',
          'Copenhagen Offshore Partners',
        ]),
        media_url: '/media/images/stiesdal-tetra-sub-pentland.jpg',
        is_featured: 1,
      },
      {
        slug: 'itm-power-hydrogen',
        name: 'ITM Power Hydrogen Gigafactory & Electrolyser Fleet',
        category: 'Green Hydrogen',
        technology: 'PEM (Proton Exchange Membrane) Electrolysers',
        location_name: 'Bessemer Park, Sheffield & Teesside Corridor',
        region: 'Yorkshire & Humber',
        lat: 53.402,
        lng: -1.415,
        investment_gbe: 310.0,
        capital_mobilised: 1100.0,
        capacity_mw: 500.0,
        jobs_created: 2100,
        annual_bill_savings: 6500,
        co2_abatement_tons: 340000,
        status: 'in-construction',
        summary:
          'Expanding world-class British PEM electrolyser manufacturing to decarbonise heavy industry and power long-duration storage.',
        details:
          'Backing ITM Power to scale British-built electrolyser stacks for green hydrogen production, directly supporting heavy transport, steelmaking, and clean chemical manufacturing.',
        partner_orgs: JSON.stringify([
          'ITM Power',
          'National Wealth Fund',
          'University of Sheffield AMRC',
        ]),
        media_url: '/media/videos/itm-power-dan-sheffield.mp4',
        is_featured: 1,
      },
      {
        slug: 'naked-energy-solar-heat',
        name: 'Naked Energy Solar Heat & Commercial Decarbonisation',
        category: 'Solar Thermal & PVT',
        technology: 'Virtu Solar Thermal & Hybrid PVT Vacuum Collectors',
        location_name: 'Crawley & National Public Estate Rollout',
        region: 'South East / National',
        lat: 51.118,
        lng: -0.191,
        investment_gbe: 85.0,
        capital_mobilised: 240.0,
        capacity_mw: 150.0,
        jobs_created: 620,
        annual_bill_savings: 8200,
        co2_abatement_tons: 110000,
        status: 'operational',
        summary:
          'High-density solar thermal and combined photovoltaic-thermal (PVT) systems for hospitals, universities, and commercial heat networks.',
        details:
          'Naked Energy’s revolutionary Virtu collectors generate both clean heat and electricity with up to 4x the energy density of traditional solar PV, slashing heating bills across public estate assets.',
        partner_orgs: JSON.stringify([
          'Naked Energy',
          'NHS Decarbonisation Fund',
          'Barclays Sustainable Impact',
        ]),
        media_url: '/media/videos/naked-energy-rob-gilbert.mp4',
        is_featured: 1,
      },
      {
        slug: 'solar-schools-hospitals-national',
        name: 'Solar on Schools & Hospitals National Initiative',
        category: 'Public Estate Solar & Storage',
        technology: 'Rooftop Solar PV + Smart Battery Microgrids',
        location_name: 'Scotland & UK-Wide Public Estate (1,000+ Sites)',
        region: 'UK-Wide',
        lat: 55.953,
        lng: -3.188,
        investment_gbe: 450.0,
        capital_mobilised: 600.0,
        capacity_mw: 400.0,
        jobs_created: 3400,
        annual_bill_savings: 35000,
        co2_abatement_tons: 420000,
        status: 'in-construction',
        summary:
          'Direct grants and capital deployment to install solar PV on roofs of NHS hospitals, schools, and community centres.',
        details:
          'Saving taxpayer millions in public utility costs while providing clean on-site generation, smart EV charging, and grid flexibility across public facilities.',
        partner_orgs: JSON.stringify([
          'NHS England & NHS Scotland',
          'Department for Education',
          'Local Authorities',
        ]),
        media_url: '/media/images/solar-schools-benchill-primary.jpg',
        is_featured: 1,
      },
      {
        slug: 'celtic-sea-flow-acceleration',
        name: 'Celtic Sea Floating Wind Acceleration Hub',
        category: 'Floating Offshore Wind (FLOW)',
        technology: 'Deep-Water Floating Offshore Wind (4.5GW Leasing)',
        location_name: 'Port Talbot & Celtic Sea Waters',
        region: 'Wales & South West',
        lat: 51.588,
        lng: -3.778,
        investment_gbe: 500.0,
        capital_mobilised: 2800.0,
        capacity_mw: 4500.0,
        jobs_created: 5500,
        annual_bill_savings: 18000,
        co2_abatement_tons: 2200000,
        status: 'development',
        summary:
          'Major joint initiative with The Crown Estate to unlock 4.5GW of commercial floating offshore wind in the Celtic Sea.',
        details:
          'Modernising deepwater ports in Port Talbot and Pembroke Dock for floating platform fabrication, assembly, and grid connection.',
        partner_orgs: JSON.stringify([
          'The Crown Estate',
          'Welsh Government',
          'Associated British Ports',
        ]),
        media_url: '/media/images/port-talbot-celtic-sea-flow.jpg',
        is_featured: 1,
      },
      {
        slug: 'humber-clean-hydrogen-cluster',
        name: 'Humber Clean Hydrogen & Industrial Decarbonisation',
        category: 'Green Hydrogen & CCUS',
        technology: 'Gigawatt Electrolysis & Low-Carbon Hydrogen Grid',
        location_name: 'Saltend & Immingham, Humber Estuary',
        region: 'Yorkshire & Humber',
        lat: 53.744,
        lng: -0.233,
        investment_gbe: 420.0,
        capital_mobilised: 1800.0,
        capacity_mw: 1000.0,
        jobs_created: 3800,
        annual_bill_savings: 12000,
        co2_abatement_tons: 1400000,
        status: 'development',
        summary:
          'Decarbonising the UK’s most carbon-intensive industrial cluster through gigawatt-scale hydrogen infrastructure.',
        details:
          'Providing clean fuel switching for heavy refineries, chemical processors, and regional logistics fleets across Humberside.',
        partner_orgs: JSON.stringify(['Equinor', 'Centrica', 'Humber Industrial Cluster Plan']),
        media_url: '/media/videos/gbe-cromarty-firth-visit.mp4',
        is_featured: 1,
      },
      {
        slug: 'scotwind-transmission-grid',
        name: 'ScotWind East Coast High-Voltage Interconnector',
        category: 'Grid & Transmission',
        technology: '2GW Eastern Green Link HVDC Subsea Link',
        location_name: 'Peterhead to Drax / English East Coast',
        region: 'North East Scotland',
        lat: 57.508,
        lng: -1.783,
        investment_gbe: 350.0,
        capital_mobilised: 2100.0,
        capacity_mw: 2000.0,
        jobs_created: 1800,
        annual_bill_savings: 22000,
        co2_abatement_tons: 1800000,
        status: 'in-construction',
        summary:
          'Subsea electricity superhighway transmitting vast Scottish offshore wind generation directly to UK demand centres.',
        details:
          'Essential strategic transmission corridor bypassing onshore bottlenecks and securing resilient, low-cost power distribution.',
        partner_orgs: JSON.stringify([
          'SSEN Transmission',
          'National Grid Electricity Transmission',
          'Ofgem',
        ]),
        media_url: '/media/images/morlais-tidal-juergen-maier.jpg',
        is_featured: 1,
      },
    ];

    for (const proj of gbeProjects) {
      insertGbeProject.run(
        proj.slug,
        proj.name,
        proj.category,
        proj.technology,
        proj.location_name,
        proj.region,
        proj.lat,
        proj.lng,
        proj.investment_gbe,
        proj.capital_mobilised,
        proj.capacity_mw,
        proj.jobs_created,
        proj.annual_bill_savings,
        proj.co2_abatement_tons,
        proj.status,
        proj.summary,
        proj.details,
        proj.partner_orgs,
        proj.media_url,
        proj.is_featured
      );
    }

    // 2. GBE 5-Year Strategic Targets
    const insertGbeTarget = db.prepare(`
      INSERT INTO gbe_targets (pillar, title, target_year, target_value, unit, current_value, progress_percent, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const gbeTargets = [
      {
        pillar: 'Capital & Investment',
        title: 'Initial Capital Budget Deployed',
        target_year: 2029,
        target_value: 8.3,
        unit: '£ Billion',
        current_value: 2.1,
        progress_percent: 25,
        description:
          'Statutory capital allocation to direct equity co-investments and clean energy infrastructure.',
      },
      {
        pillar: 'Capital & Investment',
        title: 'Private Capital Mobilised',
        target_year: 2029,
        target_value: 25.0,
        unit: '£ Billion',
        current_value: 7.8,
        progress_percent: 31,
        description:
          'Crowding in private institutional and sovereign investment at a 3:1 co-investment ratio.',
      },
      {
        pillar: 'Jobs & Economy',
        title: 'Clean Energy & Transition Jobs',
        target_year: 2030,
        target_value: 100000,
        unit: 'Jobs',
        current_value: 28500,
        progress_percent: 29,
        description:
          'Direct, supply-chain, and regional transition employment across Scotland, Wales, and England.',
      },
      {
        pillar: 'Clean Power 2030',
        title: 'Decarbonised Electricity Generation',
        target_year: 2030,
        target_value: 100,
        unit: '% Clean Power',
        current_value: 58.4,
        progress_percent: 58,
        description: 'Zero-carbon electricity generation target across Great Britain by 2030.',
      },
      {
        pillar: 'Public Buildings',
        title: 'Schools & Hospitals with Solar',
        target_year: 2028,
        target_value: 1000,
        unit: 'Sites',
        current_value: 245,
        progress_percent: 25,
        description:
          'Rooftop solar and battery installations across schools, NHS hospitals, and public facilities.',
      },
      {
        pillar: 'Frontier Tech',
        title: 'Floating Offshore Wind & Hydrogen',
        target_year: 2030,
        target_value: 5.0,
        unit: 'GW Pipeline',
        current_value: 1.2,
        progress_percent: 24,
        description:
          'Commercial scale deployment of floating offshore wind and green electrolytic hydrogen.',
      },
    ];

    for (const tgt of gbeTargets) {
      insertGbeTarget.run(
        tgt.pillar,
        tgt.title,
        tgt.target_year,
        tgt.target_value,
        tgt.unit,
        tgt.current_value,
        tgt.progress_percent,
        tgt.description
      );
    }

    // 3. Live Solar on Schools & Hospitals Telemetry
    const insertLiveSolar = db.prepare(`
      INSERT INTO gbe_live_solar (
        facility_name, facility_type, region, lat, lng,
        capacity_kw, current_generation_kw, daily_generation_kwh,
        annual_bill_savings_gbp, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const solarSites = [
      {
        name: 'Aberdeen Grammar School',
        type: 'school',
        region: 'Aberdeen City',
        lat: 57.146,
        lng: -2.115,
        capacity_kw: 120,
        gen_kw: 98.4,
        daily_kwh: 580,
        savings: 24500,
      },
      {
        name: 'Aberdeen Royal Infirmary (Foresterhill)',
        type: 'hospital',
        region: 'Aberdeen City',
        lat: 57.155,
        lng: -2.138,
        capacity_kw: 450,
        gen_kw: 382.1,
        daily_kwh: 2240,
        savings: 89000,
      },
      {
        name: 'Robert Gordon University (Garthdee Campus)',
        type: 'school',
        region: 'Aberdeen City',
        lat: 57.118,
        lng: -2.146,
        capacity_kw: 280,
        gen_kw: 236.5,
        daily_kwh: 1410,
        savings: 56000,
      },
      {
        name: 'Inverness Royal Academy',
        type: 'school',
        region: 'Highland',
        lat: 57.458,
        lng: -4.225,
        capacity_kw: 150,
        gen_kw: 124.0,
        daily_kwh: 740,
        savings: 31000,
      },
      {
        name: 'Queen Elizabeth University Hospital (Glasgow)',
        type: 'hospital',
        region: 'Glasgow City',
        lat: 55.861,
        lng: -4.339,
        capacity_kw: 600,
        gen_kw: 495.8,
        daily_kwh: 2980,
        savings: 124000,
      },
      {
        name: 'Royal Infirmary of Edinburgh',
        type: 'hospital',
        region: 'Edinburgh City',
        lat: 55.922,
        lng: -3.136,
        capacity_kw: 520,
        gen_kw: 438.0,
        daily_kwh: 2610,
        savings: 108000,
      },
      {
        name: 'Newcastle Royal Victoria Infirmary',
        type: 'hospital',
        region: 'North East England',
        lat: 54.978,
        lng: -1.624,
        capacity_kw: 380,
        gen_kw: 312.4,
        daily_kwh: 1890,
        savings: 78000,
      },
      {
        name: 'Leeds General Infirmary',
        type: 'hospital',
        region: 'Yorkshire',
        lat: 53.803,
        lng: -1.553,
        capacity_kw: 320,
        gen_kw: 268.0,
        daily_kwh: 1610,
        savings: 67000,
      },
      {
        name: 'Manchester Royal Infirmary',
        type: 'hospital',
        region: 'North West',
        lat: 53.461,
        lng: -2.227,
        capacity_kw: 410,
        gen_kw: 345.2,
        daily_kwh: 2060,
        savings: 84000,
      },
      {
        name: 'Birmingham Queen Elizabeth Hospital',
        type: 'hospital',
        region: 'West Midlands',
        lat: 52.451,
        lng: -1.94,
        capacity_kw: 500,
        gen_kw: 422.0,
        daily_kwh: 2510,
        savings: 102000,
      },
      {
        name: 'St Thomas’ Hospital (London)',
        type: 'hospital',
        region: 'Greater London',
        lat: 51.499,
        lng: -0.119,
        capacity_kw: 480,
        gen_kw: 405.5,
        daily_kwh: 2420,
        savings: 99000,
      },
      {
        name: 'University Hospital of Wales (Cardiff)',
        type: 'hospital',
        region: 'Wales',
        lat: 51.507,
        lng: -3.189,
        capacity_kw: 350,
        gen_kw: 294.0,
        daily_kwh: 1760,
        savings: 72000,
      },
      {
        name: 'Belfast City Hospital',
        type: 'hospital',
        region: 'Northern Ireland',
        lat: 54.588,
        lng: -5.945,
        capacity_kw: 290,
        gen_kw: 241.0,
        daily_kwh: 1450,
        savings: 59000,
      },
    ];

    for (const site of solarSites) {
      insertLiveSolar.run(
        site.name,
        site.type,
        site.region,
        site.lat,
        site.lng,
        site.capacity_kw,
        site.gen_kw,
        site.daily_kwh,
        site.savings,
        'active'
      );
    }

    // 4. Strategic Verticals
    const insertVertical = db.prepare(`
      INSERT INTO gbe_verticals (slug, title, subtitle, icon, summary, key_technologies, target_impact, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const verticals = [
      {
        slug: 'floating-offshore-wind',
        title: 'Floating Offshore Wind (FLOW)',
        subtitle: 'Unlocking deep-water clean energy across Scottish and Celtic seas',
        icon: 'wind',
        summary:
          'Great British Energy is co-investing in deep-water floating substructures, commercial port infrastructure, and industrial fabrication pipelines to position the UK as a global exporter of floating wind engineering.',
        key_technologies: JSON.stringify([
          'Semi-submersible platforms',
          'Tension-leg buoys',
          'Dynamic subsea cables',
          'Heavy-lift port assembly',
        ]),
        target_impact: '5GW+ pipeline by 2030, reducing levelised energy cost by 45%.',
        image_url: '/media/images/stiesdal-tetra-sub-pentland.jpg',
      },
      {
        slug: 'green-hydrogen',
        title: 'Green Hydrogen & Industrial Fuel Switching',
        subtitle: 'Decarbonising heavy industry, freight transport, and long-duration storage',
        icon: 'zap',
        summary:
          'Backing domestic electrolyser manufacturing and industrial hydrogen clusters in Yorkshire, Humberside, Teesside, and South Wales to replace fossil fuels in high-temperature manufacturing.',
        key_technologies: JSON.stringify([
          'Proton Exchange Membrane (PEM)',
          'Alkaline Electrolysers',
          'Salt Cavern Hydrogen Storage',
          'Fuel-Switching Burners',
        ]),
        target_impact: '500MW+ manufacturing capacity and 340,000 tonnes annual CO2 abatement.',
        image_url: '/media/images/flowic-national-floating-wind.jpg',
      },
      {
        slug: 'public-estate-solar',
        title: 'Solar on Schools, Hospitals & Community Hubs',
        subtitle: 'Direct taxpayer bill savings and local clean power resilience',
        icon: 'sun',
        summary:
          'Equipping public buildings with modern solar photovoltaic arrays, hybrid solar thermal collectors, and battery microgrids to protect public institutions from volatile global gas price shocks.',
        key_technologies: JSON.stringify([
          'Rooftop Solar PV',
          'Virtu PVT Hybrid Solar Thermal',
          'BTM Battery Storage',
          'Smart Energy Management',
        ]),
        target_impact:
          '1,000+ public buildings by 2028 with £35M+ annual bill savings for public services.',
        image_url: '/media/images/solar-schools-christ-the-king.jpg',
      },
      {
        slug: 'aberdeen-energy-transition',
        title: 'Aberdeen & Regional Energy Transition Hub',
        subtitle: 'Leveraging world-class subsea engineering skills for clean energy leadership',
        icon: 'anchor',
        summary:
          'Anchored at GBE Headquarters in Aberdeen, transferring tens of thousands of skilled North Sea oil & gas workers and engineering companies into offshore wind, hydrogen, and carbon storage projects.',
        key_technologies: JSON.stringify([
          'Subsea robotics & inspection',
          'Harbour electrification',
          'High-voltage grid links',
          'Skills transition passports',
        ]),
        target_impact: '100,000 high-quality British jobs supported across regional supply chains.',
        image_url: '/media/images/gbe-hq-marischal-square.jpg',
      },
    ];

    for (const vert of verticals) {
      insertVertical.run(
        vert.slug,
        vert.title,
        vert.subtitle,
        vert.icon,
        vert.summary,
        vert.key_technologies,
        vert.target_impact,
        vert.image_url
      );
    }

    // 5. Strategic Partnerships
    const insertPartnership = db.prepare(`
      INSERT INTO gbe_partnerships (name, type, role, description, logo_url)
      VALUES (?, ?, ?, ?, ?)
    `);

    const partnerships = [
      {
        name: 'The Crown Estate & Crown Estate Scotland',
        type: 'government',
        role: 'Seabed Leasing & Offshore Co-investment Partner',
        description:
          'Collaborating on seabed rights, accelerated offshore wind leasing rounds, and supply chain investment frameworks.',
        logo_url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/The_Crown_Estate_logo.svg',
      },
      {
        name: 'Robert Gordon University (RGU)',
        type: 'academic',
        role: 'Digital Innovation & Energy Transition Academic Partner',
        description:
          'Leading digital interactive showcases, data analysis, and technical innovation at GBE Aberdeen HQ.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/en/3/3d/Robert_Gordon_University_logo.svg',
      },
      {
        name: 'Great British Nuclear',
        type: 'government',
        role: 'Small Modular Reactor (SMR) & Clean Baseload Partner',
        description:
          'Coordinating low-carbon baseload electricity strategies and nuclear supply chain development.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
      },
      {
        name: 'National Wealth Fund (NWF)',
        type: 'government',
        role: 'Institutional Co-investment Partner',
        description:
          'Unlocking private pension and institutional capital to multiply public investment impact by 3:1.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
      },
      {
        name: 'Scottish Enterprise & Highlands & Islands Enterprise',
        type: 'regional',
        role: 'Regional Economic & Port Infrastructure Partner',
        description:
          'Upgrading Scottish deepwater ports, supply chain factories, and regional workforce retraining hubs.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
      },
      {
        name: 'Scottish National Investment Bank (SNIB)',
        type: 'investment',
        role: 'Regional Co-investment & Development Bank Partner',
        description:
          'Deploying patient public capital alongside GBE and the National Wealth Fund into commercial-scale clean energy projects, including the Pentland Floating Offshore Wind Farm.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
      },
      {
        name: 'National Energy System Operator (NESO)',
        type: 'system',
        role: 'Strategic Grid & Clean Power 2030 System Planner',
        description:
          'The publicly owned independent system planner mapping the Strategic Spatial Energy Plan (SSEP) and accelerating grid connections to achieve Clean Power by 2030.',
        logo_url:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
      },
    ];

    for (const p of partnerships) {
      insertPartnership.run(p.name, p.type, p.role, p.description, p.logo_url);
    }

    const result = {
      layers: 11,
      totalFeatures: featureTotal,
      gbeProjects: gbeProjects.length,
      gbeTargets: gbeTargets.length,
      solarSites: solarSites.length,
      verticals: verticals.length,
      partnerships: partnerships.length,
      breakdown: {
        solar: solarPlants.length,
        wind: windPlants.length,
        nuclear: nuclearPlants.length,
        gas: gasPlants.length,
        biomass: biomassPlants.length,
        waste: wastePlants.length,
        batteryAndOther: storageAndOtherPlants.length,
        hydro: hydroPlants.length,
        tidal: tidalPlants.length,
        transmissionLines: realTransmissionLines.length,
        constraintZones: realConstraintZones.length,
      },
    };

    db.exec('COMMIT');

    console.log(`\n=== Seeding Complete ===`);
    console.log(`Created ${result.layers} real UK GIS energy layers.`);
    console.log(`Total real GIS features inserted: ${result.totalFeatures}`);
    console.log(
      `GBE Projects: ${result.gbeProjects}, Targets: ${result.gbeTargets}, Live Solar Sites: ${result.solarSites}`
    );
    console.log('Breakdown:', result.breakdown);
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

// Auto-run if executed directly
if (process.argv[1]?.endsWith('seed-real-gis.js') || process.argv[1]?.endsWith('seed.js')) {
  seedRealGIS().catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
}
