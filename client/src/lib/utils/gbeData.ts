export interface GbeProject {
  id: number;
  slug: string;
  name: string;
  category: string;
  technology: string;
  location_name: string;
  region: string;
  lat: number;
  lng: number;
  investment_gbe: number;
  capital_mobilised: number;
  capacity_mw: number;
  jobs_created: number;
  annual_bill_savings: number;
  co2_abatement_tons: number;
  status: 'operational' | 'in-construction' | 'development' | 'strategic-hub';
  summary: string;
  details: string;
  partner_orgs: string[];
  media_url: string;
  is_featured: number;
  geometry?: {
    type: 'Point';
    coordinates: [number, number];
  };
}

export interface GbeTarget {
  id: number;
  pillar: string;
  title: string;
  target_year: number;
  target_value: number;
  unit: string;
  current_value: number;
  progress_percent: number;
  description: string;
}

export interface GbeLiveSolarSite {
  id: number;
  facility_name: string;
  facility_type: 'school' | 'hospital' | 'community-hub';
  region: string;
  lat: number;
  lng: number;
  capacity_kw: number;
  current_generation_kw: number;
  daily_generation_kwh: number;
  annual_bill_savings_gbp: number;
  status: string;
}

export interface GbeVertical {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  summary: string;
  key_technologies: string[];
  target_impact: string;
  image_url: string;
}

export interface GbePartnership {
  id: number;
  name: string;
  type: string;
  role: string;
  description: string;
  logo_url: string;
}

export const FALLBACK_GBE_PROJECTS: GbeProject[] = [
  {
    id: 1,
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
    summary: 'The national operational headquarters of Great British Energy, anchoring Aberdeen as Europe’s clean energy transition capital.',
    details: 'GBE HQ coordinates nationwide public-private investments, supply chain localisation, offshore wind leasing with The Crown Estate, and collaborative R&D with institutions including Robert Gordon University and the University of Aberdeen.',
    partner_orgs: ['Robert Gordon University', 'Aberdeen City Council', 'ETZ Ltd', 'Scottish Enterprise'],
    media_url: 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-2.0943, 57.1497] }
  },
  {
    id: 2,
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
    summary: 'Pioneering 100MW floating wind demonstrator testing next-generation floating substructures in deep Scottish waters.',
    details: 'Pentland will power up to 70,000 homes while developing the Scottish supply chain for major ScotWind floating wind deployments, dramatically cutting levelised cost of energy for deepwater offshore wind.',
    partner_orgs: ['Highland Council', 'Crown Estate Scotland', 'Copenhagen Offshore Partners'],
    media_url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-3.765, 58.612] }
  },
  {
    id: 3,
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
    summary: 'Expanding world-class British PEM electrolyser manufacturing to decarbonise heavy industry and power long-duration storage.',
    details: 'Backing ITM Power to scale British-built electrolyser stacks for green hydrogen production, directly supporting heavy transport, steelmaking, and clean chemical manufacturing.',
    partner_orgs: ['ITM Power', 'National Wealth Fund', 'University of Sheffield AMRC'],
    media_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-1.415, 53.402] }
  },
  {
    id: 4,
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
    summary: 'High-density solar thermal and combined photovoltaic-thermal (PVT) systems for hospitals, universities, and commercial heat networks.',
    details: 'Naked Energy’s revolutionary Virtu collectors generate both clean heat and electricity with up to 4x the energy density of traditional solar PV, slashing heating bills across public estate assets.',
    partner_orgs: ['Naked Energy', 'NHS Decarbonisation Fund', 'Barclays Sustainable Impact'],
    media_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-0.191, 51.118] }
  },
  {
    id: 5,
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
    summary: 'Direct grants and capital deployment to install solar PV on roofs of NHS hospitals, schools, and community centres.',
    details: 'Saving taxpayer millions in public utility costs while providing clean on-site generation, smart EV charging, and grid flexibility across public facilities.',
    partner_orgs: ['NHS England & NHS Scotland', 'Department for Education', 'Local Authorities'],
    media_url: 'https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-3.188, 55.953] }
  },
  {
    id: 6,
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
    summary: 'Major joint initiative with The Crown Estate to unlock 4.5GW of commercial floating offshore wind in the Celtic Sea.',
    details: 'Modernising deepwater ports in Port Talbot and Pembroke Dock for floating platform fabrication, assembly, and grid connection.',
    partner_orgs: ['The Crown Estate', 'Welsh Government', 'Associated British Ports'],
    media_url: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-3.778, 51.588] }
  },
  {
    id: 7,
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
    summary: 'Decarbonising the UK’s most carbon-intensive industrial cluster through gigawatt-scale hydrogen infrastructure.',
    details: 'Providing clean fuel switching for heavy refineries, chemical processors, and regional logistics fleets across Humberside.',
    partner_orgs: ['Equinor', 'Centrica', 'Humber Industrial Cluster Plan'],
    media_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-0.233, 53.744] }
  },
  {
    id: 8,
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
    summary: 'Subsea electricity superhighway transmitting vast Scottish offshore wind generation directly to UK demand centres.',
    details: 'Essential strategic transmission corridor bypassing onshore bottlenecks and securing resilient, low-cost power distribution.',
    partner_orgs: ['SSEN Transmission', 'National Grid Electricity Transmission', 'Ofgem'],
    media_url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-1.783, 57.508] }
  }
];

export const FALLBACK_GBE_TARGETS: GbeTarget[] = [
  {
    id: 1,
    pillar: 'Capital & Investment',
    title: 'Initial Capital Budget Deployed',
    target_year: 2029,
    target_value: 8.3,
    unit: '£ Billion',
    current_value: 2.1,
    progress_percent: 25,
    description: 'Statutory capital allocation to direct equity co-investments and clean energy infrastructure.'
  },
  {
    id: 2,
    pillar: 'Capital & Investment',
    title: 'Private Capital Mobilised',
    target_year: 2029,
    target_value: 25.0,
    unit: '£ Billion',
    current_value: 7.8,
    progress_percent: 31,
    description: 'Crowding in private institutional and sovereign investment at a 3:1 co-investment ratio.'
  },
  {
    id: 3,
    pillar: 'Jobs & Economy',
    title: 'Clean Energy & Transition Jobs',
    target_year: 2030,
    target_value: 100000,
    unit: 'Jobs',
    current_value: 28500,
    progress_percent: 29,
    description: 'Direct, supply-chain, and regional transition employment across Scotland, Wales, and England.'
  },
  {
    id: 4,
    pillar: 'Clean Power 2030',
    title: 'Decarbonised Electricity Generation',
    target_year: 2030,
    target_value: 100,
    unit: '% Clean Power',
    current_value: 58.4,
    progress_percent: 58,
    description: 'Zero-carbon electricity generation target across Great Britain by 2030.'
  },
  {
    id: 5,
    pillar: 'Public Buildings',
    title: 'Schools & Hospitals with Solar',
    target_year: 2028,
    target_value: 1000,
    unit: 'Sites',
    current_value: 245,
    progress_percent: 25,
    description: 'Rooftop solar and battery installations across schools, NHS hospitals, and public facilities.'
  },
  {
    id: 6,
    pillar: 'Frontier Tech',
    title: 'Floating Offshore Wind & Hydrogen',
    target_year: 2030,
    target_value: 5.0,
    unit: 'GW Pipeline',
    current_value: 1.2,
    progress_percent: 24,
    description: 'Commercial scale deployment of floating offshore wind and green electrolytic hydrogen.'
  }
];

export const FALLBACK_GBE_SOLAR_SITES: GbeLiveSolarSite[] = [
  { id: 1, facility_name: 'Aberdeen Grammar School', facility_type: 'school', region: 'Aberdeen City', lat: 57.146, lng: -2.115, capacity_kw: 120, current_generation_kw: 98.4, daily_generation_kwh: 580, annual_bill_savings_gbp: 24500, status: 'active' },
  { id: 2, facility_name: 'Aberdeen Royal Infirmary (Foresterhill)', facility_type: 'hospital', region: 'Aberdeen City', lat: 57.155, lng: -2.138, capacity_kw: 450, current_generation_kw: 382.1, daily_generation_kwh: 2240, annual_bill_savings_gbp: 89000, status: 'active' },
  { id: 3, facility_name: 'Robert Gordon University (Garthdee Campus)', facility_type: 'school', region: 'Aberdeen City', lat: 57.118, lng: -2.146, capacity_kw: 280, current_generation_kw: 236.5, daily_generation_kwh: 1410, annual_bill_savings_gbp: 56000, status: 'active' },
  { id: 4, facility_name: 'Inverness Royal Academy', facility_type: 'school', region: 'Highland', lat: 57.458, lng: -4.225, capacity_kw: 150, current_generation_kw: 124.0, daily_generation_kwh: 740, annual_bill_savings_gbp: 31000, status: 'active' },
  { id: 5, facility_name: 'Queen Elizabeth University Hospital (Glasgow)', facility_type: 'hospital', region: 'Glasgow City', lat: 55.861, lng: -4.339, capacity_kw: 600, current_generation_kw: 495.8, daily_generation_kwh: 2980, annual_bill_savings_gbp: 124000, status: 'active' },
  { id: 6, facility_name: 'Royal Infirmary of Edinburgh', facility_type: 'hospital', region: 'Edinburgh City', lat: 55.922, lng: -3.136, capacity_kw: 520, current_generation_kw: 438.0, daily_generation_kwh: 2610, annual_bill_savings_gbp: 108000, status: 'active' },
  { id: 7, facility_name: 'Newcastle Royal Victoria Infirmary', facility_type: 'hospital', region: 'North East England', lat: 54.978, lng: -1.624, capacity_kw: 380, current_generation_kw: 312.4, daily_generation_kwh: 1890, annual_bill_savings_gbp: 78000, status: 'active' },
  { id: 8, facility_name: 'Leeds General Infirmary', facility_type: 'hospital', region: 'Yorkshire', lat: 53.803, lng: -1.553, capacity_kw: 320, current_generation_kw: 268.0, daily_generation_kwh: 1610, annual_bill_savings_gbp: 67000, status: 'active' },
  { id: 9, facility_name: 'Manchester Royal Infirmary', facility_type: 'hospital', region: 'North West', lat: 53.461, lng: -2.227, capacity_kw: 410, current_generation_kw: 345.2, daily_generation_kwh: 2060, annual_bill_savings_gbp: 84000, status: 'active' },
  { id: 10, facility_name: 'Birmingham Queen Elizabeth Hospital', facility_type: 'hospital', region: 'West Midlands', lat: 52.451, lng: -1.940, capacity_kw: 500, current_generation_kw: 422.0, daily_generation_kwh: 2510, annual_bill_savings_gbp: 102000, status: 'active' },
  { id: 11, facility_name: 'St Thomas’ Hospital (London)', facility_type: 'hospital', region: 'Greater London', lat: 51.499, lng: -0.119, capacity_kw: 480, current_generation_kw: 405.5, daily_generation_kwh: 2420, annual_bill_savings_gbp: 99000, status: 'active' },
  { id: 12, facility_name: 'University Hospital of Wales (Cardiff)', facility_type: 'hospital', region: 'Wales', lat: 51.507, lng: -3.189, capacity_kw: 350, current_generation_kw: 294.0, daily_generation_kwh: 1760, annual_bill_savings_gbp: 72000, status: 'active' },
  { id: 13, facility_name: 'Belfast City Hospital', facility_type: 'hospital', region: 'Northern Ireland', lat: 54.588, lng: -5.945, capacity_kw: 290, current_generation_kw: 241.0, daily_generation_kwh: 1450, annual_bill_savings_gbp: 59000, status: 'active' }
];

export const FALLBACK_GBE_VERTICALS: GbeVertical[] = [
  {
    id: 1,
    slug: 'floating-offshore-wind',
    title: 'Floating Offshore Wind (FLOW)',
    subtitle: 'Unlocking deep-water clean energy across Scottish and Celtic seas',
    icon: 'wind',
    summary: 'Great British Energy is co-investing in deep-water floating substructures, commercial port infrastructure, and industrial fabrication pipelines to position the UK as a global exporter of floating wind engineering.',
    key_technologies: ['Semi-submersible platforms', 'Tension-leg buoys', 'Dynamic subsea cables', 'Heavy-lift port assembly'],
    target_impact: '5GW+ pipeline by 2030, reducing levelised energy cost by 45%.',
    image_url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    slug: 'green-hydrogen',
    title: 'Green Hydrogen & Industrial Fuel Switching',
    subtitle: 'Decarbonising heavy industry, freight transport, and long-duration storage',
    icon: 'zap',
    summary: 'Backing domestic electrolyser manufacturing and industrial hydrogen clusters in Yorkshire, Humberside, Teesside, and South Wales to replace fossil fuels in high-temperature manufacturing.',
    key_technologies: ['Proton Exchange Membrane (PEM)', 'Alkaline Electrolysers', 'Salt Cavern Hydrogen Storage', 'Fuel-Switching Burners'],
    target_impact: '500MW+ manufacturing capacity and 340,000 tonnes annual CO2 abatement.',
    image_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 3,
    slug: 'public-estate-solar',
    title: 'Solar on Schools, Hospitals & Community Hubs',
    subtitle: 'Direct taxpayer bill savings and local clean power resilience',
    icon: 'sun',
    summary: 'Equipping public buildings with modern solar photovoltaic arrays, hybrid solar thermal collectors, and battery microgrids to protect public institutions from volatile global gas price shocks.',
    key_technologies: ['Rooftop Solar PV', 'Virtu PVT Hybrid Solar Thermal', 'BTM Battery Storage', 'Smart Energy Management'],
    target_impact: '1,000+ public buildings by 2028 with £35M+ annual bill savings for public services.',
    image_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 4,
    slug: 'aberdeen-energy-transition',
    title: 'Aberdeen & Regional Energy Transition Hub',
    subtitle: 'Leveraging world-class subsea engineering skills for clean energy leadership',
    icon: 'anchor',
    summary: 'Anchored at GBE Headquarters in Aberdeen, transferring tens of thousands of skilled North Sea oil & gas workers and engineering companies into offshore wind, hydrogen, and carbon storage projects.',
    key_technologies: ['Subsea robotics & inspection', 'Harbour electrification', 'High-voltage grid links', 'Skills transition passports'],
    target_impact: '100,000 high-quality British jobs supported across regional supply chains.',
    image_url: 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?auto=format&fit=crop&w=1200&q=80'
  }
];

export const FALLBACK_GBE_PARTNERSHIPS: GbePartnership[] = [
  {
    id: 1,
    name: 'The Crown Estate & Crown Estate Scotland',
    type: 'government',
    role: 'Seabed Leasing & Offshore Co-investment Partner',
    description: 'Collaborating on seabed rights, accelerated offshore wind leasing rounds, and supply chain investment frameworks.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/The_Crown_Estate_logo.svg'
  },
  {
    id: 2,
    name: 'Robert Gordon University (RGU)',
    type: 'academic',
    role: 'Digital Innovation & Energy Transition Academic Partner',
    description: 'Leading digital interactive showcases, data analysis, skills mapping, and technical innovation at GBE Aberdeen HQ.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/en/3/3d/Robert_Gordon_University_logo.svg'
  },
  {
    id: 3,
    name: 'Great British Nuclear',
    type: 'government',
    role: 'Small Modular Reactor (SMR) & Clean Baseload Partner',
    description: 'Coordinating low-carbon baseload electricity strategies and nuclear supply chain development.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png'
  },
  {
    id: 4,
    name: 'National Wealth Fund (NWF)',
    type: 'government',
    role: 'Institutional Co-investment Partner',
    description: 'Unlocking private pension and institutional capital to multiply public investment impact by 3:1.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png'
  },
  {
    id: 5,
    name: 'Scottish Enterprise & Highlands & Islands Enterprise',
    type: 'regional',
    role: 'Regional Economic & Port Infrastructure Partner',
    description: 'Upgrading Scottish deepwater ports, supply chain factories, and regional workforce retraining hubs.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png'
  }
];
