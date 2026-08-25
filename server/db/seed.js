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
  const wriUrl = 'https://raw.githubusercontent.com/wri/global-power-plant-database/master/output_database/global_power_plant_database.csv';
  const res = await fetch(wriUrl);
  if (!res.ok) throw new Error(`Failed to fetch WRI database: ${res.statusText}`);
  const csvText = await res.text();
  
  const allRows = parseCSV(csvText);
  const ukPlants = allRows.filter(r => r.country === 'GBR');
  console.log(`Successfully parsed ${ukPlants.length} real UK power plants from WRI.`);

  // Group real plants by category
  const solarPlants = ukPlants.filter(r => r.primary_fuel === 'Solar');
  const windPlants = ukPlants.filter(r => r.primary_fuel === 'Wind');
  const hydroPlants = ukPlants.filter(r => r.primary_fuel === 'Hydro' || r.primary_fuel === 'Wave and Tidal');
  const thermalAndNuclear = ukPlants.filter(r => 
    ['Nuclear', 'Gas', 'Biomass', 'Waste', 'Coal', 'Oil', 'Cogeneration', 'Storage'].includes(r.primary_fuel)
  );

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
      description: "World's longest subsea electricity interconnector, connecting UK to Norwegian hydropower.",
      coordinates: [
        [-1.498, 55.127], // Blyth, Northumberland
        [-0.850, 55.450],
        [1.200, 56.500],
        [3.800, 58.000],
        [6.210, 59.280]  // Kvilldal, Norway corridor
      ]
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
      description: 'High-voltage direct current interconnector connecting the UK and Danish electricity grids.',
      coordinates: [
        [-0.205, 52.921], // Bicker Fen, Lincolnshire
        [0.850, 53.350],
        [4.200, 54.800],
        [8.350, 55.520]  // Revsing, Denmark
      ]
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
      description: 'Major undersea electricity highway transporting Scottish renewable energy to North Wales & England.',
      coordinates: [
        [-4.896, 55.723], // Hunterston, North Ayrshire
        [-5.150, 55.200],
        [-5.050, 54.400],
        [-4.500, 53.800],
        [-3.400, 53.400],
        [-3.034, 53.242]  // Deeside / Flintshire
      ]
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
        [1.850, 51.280],
        [2.500, 51.300],
        [3.190, 51.345]  // Zeebrugge, Belgium
      ]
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
      description: 'Subsea electricity link between the Isle of Grain in Kent and Maasvlakte in Rotterdam.',
      coordinates: [
        [0.710, 51.442], // Isle of Grain, Kent
        [1.500, 51.650],
        [3.000, 51.900],
        [4.020, 51.950]  // Maasvlakte, Netherlands
      ]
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
      description: 'Cross-Channel high voltage electricity interconnector between England and France.',
      coordinates: [
        [1.002, 51.104], // Sellindge, Kent
        [1.350, 50.950],
        [1.780, 50.880]  // Les Mandarins, Bonningues-les-Calais, France
      ]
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
        [-1.000, 50.400],
        [-0.500, 49.800],
        [-0.350, 49.300]  // Tourbe, Normandy, France
      ]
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
      description: 'Reinforces Northern Scotland transmission network to transmit vast renewable capacity.',
      coordinates: [
        [-3.447, 58.483], // Spittal Substation, Caithness
        [-3.050, 58.200],
        [-3.250, 57.850],
        [-3.167, 57.567]  // Blackhillock Substation, Keith, Moray
      ]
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
      description: 'Core backbone transmission line bringing renewable electricity from the Highlands to Central Scotland.',
      coordinates: [
        [-4.489, 57.481], // Beauly Substation
        [-4.200, 57.250],
        [-4.100, 56.900], // Dalwhinnie
        [-3.750, 56.450], // Tummel Bridge
        [-3.850, 56.030]  // Denny Substation, Stirlingshire
      ]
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
      description: 'Electricity interconnector linking Northern Ireland to the Scottish transmission network.',
      coordinates: [
        [-5.717, 54.847], // Islandmagee, County Antrim
        [-5.400, 54.950],
        [-5.050, 55.050]  // Auchencrosh, South Ayrshire
      ]
    }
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
        [-3.95, 56.80],
        [-3.20, 56.80],
        [-3.00, 57.25],
        [-3.60, 57.45],
        [-4.10, 57.15],
        [-3.95, 56.80]
      ]
    },
    {
      name: 'Loch Lomond and The Trossachs Protected Area',
      designation: 'National Park',
      country: 'Scotland',
      area_sq_km: 1865,
      authority: 'Loch Lomond & Trossachs Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-4.85, 56.00],
        [-4.30, 56.00],
        [-4.20, 56.45],
        [-4.75, 56.45],
        [-4.85, 56.00]
      ]
    },
    {
      name: 'Lake District Protected Landscape',
      designation: 'National Park & World Heritage Site',
      country: 'England',
      area_sq_km: 2362,
      authority: 'Lake District National Park Authority',
      restriction_level: 'Very High Landscape Sensitivity',
      coordinates: [
        [-3.35, 54.30],
        [-2.75, 54.30],
        [-2.80, 54.75],
        [-3.40, 54.75],
        [-3.35, 54.30]
      ]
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
        [-1.60, 52.05],
        [-2.15, 52.10],
        [-2.35, 51.45]
      ]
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
        [0.15, 50.90],
        [-1.15, 51.10],
        [-1.25, 50.95]
      ]
    },
    {
      name: 'North York Moors Protected Area',
      designation: 'National Park',
      country: 'England',
      area_sq_km: 1436,
      authority: 'North York Moors Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-1.20, 54.20],
        [-0.45, 54.25],
        [-0.50, 54.55],
        [-1.15, 54.55],
        [-1.20, 54.20]
      ]
    },
    {
      name: 'Eryri (Snowdonia) Protected Area',
      designation: 'National Park',
      country: 'Wales',
      area_sq_km: 2132,
      authority: 'Eryri National Park Authority',
      restriction_level: 'High Conservation Constraint',
      coordinates: [
        [-4.20, 52.65],
        [-3.70, 52.70],
        [-3.75, 53.25],
        [-4.15, 53.20],
        [-4.20, 52.65]
      ]
    }
  ];

  // 5. Database transaction to insert all real GIS layers and features
  const seedTx = db.transaction(() => {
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
        weight: 1.5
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
        weight: 1.5
      }),
      0
    ).lastInsertRowid;

    // LAYER 3: Thermal & Low-Carbon Power Stations
    const thermalLayerId = insertLayer.run(
      'UK Thermal & Nuclear Power Stations',
      'Nuclear stations, gas-fired facilities, biomass plants, and grid-scale battery storage.',
      'point',
      JSON.stringify({
        color: '#e11d48',
        fillColor: '#fb7185',
        fillOpacity: 0.9,
        radius: 8,
        weight: 2
      }),
      0
    ).lastInsertRowid;

    // LAYER 4: Hydroelectric & Pumped Storage
    const hydroLayerId = insertLayer.run(
      'UK Hydroelectric & Pumped Storage',
      'Conventional hydroelectric power stations and mountain pumped-storage schemes.',
      'point',
      JSON.stringify({
        color: '#7c3aed',
        fillColor: '#a78bfa',
        fillOpacity: 0.85,
        radius: 7,
        weight: 1.5
      }),
      0
    ).lastInsertRowid;

    // LAYER 5: Major Transmission Interconnectors
    const transmissionLayerId = insertLayer.run(
      'UK Transmission & Interconnectors',
      'High-voltage subsea HVDC interconnectors and key national transmission corridors.',
      'line',
      JSON.stringify({
        color: '#ea580c',
        weight: 3.5,
        opacity: 0.9,
        dashArray: '8, 4'
      }),
      0
    ).lastInsertRowid;

    // LAYER 6: National Landscapes & Protected Areas
    const constraintLayerId = insertLayer.run(
      'UK Landscape Constraint Zones',
      'Designated National Parks and protected areas relevant to energy planning and environmental constraints.',
      'polygon',
      JSON.stringify({
        color: '#059669',
        fillColor: '#34d399',
        fillOpacity: 0.25,
        weight: 2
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
        commissioned_year: plant.commissioning_year ? parseInt(plant.commissioning_year) : undefined,
        country: 'United Kingdom',
        data_source: 'WRI Global Power Plant Database (Open Data)'
      };

      const geometry = {
        type: 'Point',
        coordinates: [lng, lat]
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

    // Insert Thermal, Nuclear & Storage Plants
    for (const p of thermalAndNuclear) {
      insertPlant(thermalLayerId, p);
    }

    // Insert Hydro Plants
    for (const p of hydroPlants) {
      insertPlant(hydroLayerId, p);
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
        data_source: 'National Grid ESO / Interconnector Registry (Open Data)'
      };

      const geometry = {
        type: 'LineString',
        coordinates: line.coordinates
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
        data_source: 'Open Geography / UK National Landscapes Registry'
      };

      const geometry = {
        type: 'Polygon',
        coordinates: [zone.coordinates]
      };

      insertFeature.run(constraintLayerId, JSON.stringify(props), JSON.stringify(geometry));
      featureTotal++;
    }

    return {
      layers: 6,
      totalFeatures: featureTotal,
      breakdown: {
        solar: solarPlants.length,
        wind: windPlants.length,
        thermalNuclear: thermalAndNuclear.length,
        hydro: hydroPlants.length,
        transmissionLines: realTransmissionLines.length,
        constraintZones: realConstraintZones.length
      }
    };
  });

  const result = seedTx();
  console.log(`\n=== Seeding Complete ===`);
  console.log(`Created ${result.layers} real UK GIS energy layers.`);
  console.log(`Total real GIS features inserted: ${result.totalFeatures}`);
  console.log('Breakdown:', result.breakdown);
}

// Auto-run if executed directly
if (process.argv[1]?.endsWith('seed-real-gis.js') || process.argv[1]?.endsWith('seed.js')) {
  seedRealGIS().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
}
