import { browser } from '$app/environment';
import { base } from '$app/paths';

export interface GbeMediaItem {
  url: string;
  type: 'video' | 'image';
  title: string;
}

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
  video_url?: string;
  media_gallery?: GbeMediaItem[];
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
  created_at?: string;
}

export interface GbePartnership {
  id: number;
  name: string;
  type: string;
  role: string;
  description: string;
  logo_url: string;
}

export interface GbeCommsItem {
  id: string;
  location: string;
  category: string;
  itemType: string;
  title: string;
  description: string;
  speaker: string;
  mediaType: 'video' | 'image';
  mediaUrl: string;
  linkedinUrl: string;
  projectSlug?: string;
  featured?: boolean;
}

export const FALLBACK_GBE_PROJECTS: GbeProject[] = [
  {
    id: 1,
    slug: 'gbe-hq-aberdeen',
    name: 'Great British Energy Headquarters',
    category: 'Strategic Headquarters & Clean Energy Hub',
    technology: 'Clean Energy Governance & Innovation Hub',
    location_name: 'Aberdeen City Centre / Marischal Square',
    region: 'North East Scotland',
    lat: 57.1497,
    lng: -2.0943,
    investment_gbe: 120,
    capital_mobilised: 450,
    capacity_mw: 0,
    jobs_created: 1200,
    annual_bill_savings: 0,
    co2_abatement_tons: 0,
    status: 'strategic-hub',
    summary:
      'The national operational headquarters of Great British Energy, anchoring Aberdeen as Europe’s clean energy transition capital.',
    details:
      'Located at 1 Marischal Square in Aberdeen city centre. GBE HQ coordinates nationwide public-private investments, supply chain localisation, offshore wind leasing with The Crown Estate, and collaborative R&D with Scottish universities and colleges.',
    partner_orgs: [],
    media_url: '/media/images/gbe-hq-marischal-square.jpg',
    media_gallery: [
      {
        url: '/media/images/gbe-hq-marischal-square.jpg',
        type: 'image',
        title: 'Marischal Square National Headquarters, Aberdeen',
      },
      {
        url: '/media/videos/gbe-1year-anniversary.mp4',
        type: 'video',
        title: 'Great British Energy: Year One Milestones',
      },
      {
        url: '/media/images/gbe-recruitment-event.jpg',
        type: 'image',
        title: 'Inaugural Aberdeen Clean Energy Recruitment Day',
      },
      {
        url: '/media/videos/gbe-aberdeen-half-marathon.mp4',
        type: 'video',
        title: 'GBE Aberdeen Half Marathon Partnership',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-2.0943, 57.1497],
    },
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
    investment_gbe: 27.9,
    capital_mobilised: 0,
    capacity_mw: 100,
    jobs_created: 1100,
    annual_bill_savings: 4200,
    co2_abatement_tons: 195000,
    status: 'development',
    summary:
      'Pioneering 100MW floating wind demonstrator testing next-generation floating substructures in deep Scottish waters.',
    details:
      'Highland Wind Ltd tests the Stiesdal TetraSub industrialized floating foundation off Caithness. Backed by £27.9M GBE co-investment, it will power up to 70,000 homes while developing the Scottish fabrication supply chain for major ScotWind floating wind deployments.',
    partner_orgs: [
      'Highland Wind Ltd',
      'Highland Council',
      'Crown Estate Scotland',
      'Copenhagen Offshore Partners',
      'Stiesdal Offshore',
    ],
    media_url: '/media/images/stiesdal-tetra-sub-pentland.jpg',
    media_gallery: [
      {
        url: '/media/images/stiesdal-tetra-sub-pentland.jpg',
        type: 'image',
        title: 'Stiesdal TetraSub Modular Deep-Water Turbine',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-3.765, 58.612],
    },
  },
  {
    id: 3,
    slug: 'itm-power-hydrogen',
    name: 'ITM Power Hydrogen Gigafactory',
    category: 'Green Hydrogen',
    technology: 'PEM (Proton Exchange Membrane) Electrolysers',
    location_name: '3 Bessemer Pk, Shepcote Ln, Sheffield S9 1DZ',
    region: 'Yorkshire & Humber',
    lat: 53.402,
    lng: -1.415,
    investment_gbe: 40,
    capital_mobilised: 32,
    capacity_mw: 0,
    jobs_created: 400,
    annual_bill_savings: 6500,
    co2_abatement_tons: 340000,
    status: 'in-construction',
    summary:
      'Expanding world-class British PEM electrolyser manufacturing to decarbonise heavy industry and power long-duration storage.',
    details:
      'Based at 3 Bessemer Park in Sheffield, ITM Power manufactures high-efficiency PEM electrolysers. GBE provides £40M investment alongside £32M 3rd-party capital mobilised, supporting 400 direct high-value engineering jobs.',
    partner_orgs: [
      'ITM Power plc',
      'University of Sheffield AMRC',
      'South Yorkshire Mayoral Authority',
    ],
    media_url: '/media/videos/itm-power-dan-sheffield.mp4',
    video_url: '/media/videos/itm-power-dan-sheffield.mp4',
    media_gallery: [
      {
        url: '/media/videos/itm-power-dan-sheffield.mp4',
        type: 'video',
        title: 'Dan McGrail Inside ITM Power Sheffield Gigafactory',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-1.415, 53.402],
    },
  },
  {
    id: 4,
    slug: 'naked-energy-solar-heat',
    name: 'Naked Energy Solar Thermal & Decarbonisation',
    category: 'Public Estate Solar & Heat',
    technology: 'Virtu Hybrid Solar PV & Thermal (PVT)',
    location_name: 'Innovation Centre, Fleming Way, Crawley RH10 9QL',
    region: 'South East',
    lat: 51.113,
    lng: -0.187,
    investment_gbe: 7.5,
    capital_mobilised: 2.5,
    capacity_mw: 0,
    jobs_created: 40,
    annual_bill_savings: 2100,
    co2_abatement_tons: 68000,
    status: 'operational',
    summary:
      'British engineered high-density hybrid solar collectors generating simultaneous zero-carbon electricity and hot water for commercial and public buildings.',
    details:
      'Naked Energy designs Virtu solar vacuum tubes that generate up to 3x more energy per square metre than conventional solar PV, dramatically accelerating decarbonisation of NHS hospitals and schools.',
    partner_orgs: ['Naked Energy Ltd', 'Barclays Sustainable Impact Capital', 'Innovate UK'],
    media_url: '/media/videos/naked-energy-rob-gilbert.mp4',
    video_url: '/media/videos/naked-energy-rob-gilbert.mp4',
    media_gallery: [
      {
        url: '/media/videos/naked-energy-rob-gilbert.mp4',
        type: 'video',
        title: 'Rob Gilbert Inspects Naked Energy Manufacturing Facility',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-0.187, 51.113],
    },
  },
  {
    id: 5,
    slug: 'solar-schools-hospitals-national',
    name: 'Solar on Schools & Hospitals National Rollout',
    category: 'Local Solar & Public Buildings',
    technology: 'Rooftop Solar PV Arrays & Smart Energy Storage',
    location_name: 'Bradford, Manchester, Plymouth & Nationwide',
    region: 'UK Wide',
    lat: 53.5,
    lng: -1.9,
    investment_gbe: 450,
    capital_mobilised: 850,
    capacity_mw: 350,
    jobs_created: 3200,
    annual_bill_savings: 35000,
    co2_abatement_tons: 220000,
    status: 'in-construction',
    summary:
      'Flagship community initiative equipping over 1,000 state schools, colleges, and NHS hospitals with on-site solar arrays to permanently reduce operating bills.',
    details:
      'Active pilot installations include Feversham Primary Academy in Bradford, Ladybarn Primary School and Christ the King RC Primary in Manchester, and St Boniface’s Catholic College in Plymouth. Direct energy savings are reinvested into classroom teaching and NHS clinical care.',
    partner_orgs: [
      'Department for Energy Security & Net Zero',
      'Bradford Metropolitan District Council',
      'Manchester City Council',
      'NHS England',
    ],
    media_url: '/media/images/solar-schools-benchill-primary.jpg',
    video_url: '/media/videos/solar-schools-bradford-feversham.mp4',
    media_gallery: [
      {
        url: '/media/videos/solar-schools-bradford-feversham.mp4',
        type: 'video',
        title: 'Helen Seagrave at Feversham Primary Academy, Bradford',
      },
      {
        url: '/media/videos/solar-schools-manchester-ladybarn.mp4',
        type: 'video',
        title: 'Dan McGrail at Ladybarn Primary School, Manchester',
      },
      {
        url: '/media/images/solar-schools-benchill-primary.jpg',
        type: 'image',
        title: 'Benchill Primary School Rooftop Solar, Manchester',
      },
      {
        url: '/media/images/solar-schools-st-boniface-plymouth.png',
        type: 'image',
        title: 'St Boniface’s Catholic College Solar Array, Plymouth',
      },
      {
        url: '/media/images/solar-schools-christ-the-king.jpg',
        type: 'image',
        title: 'Christ the King RC Primary School, Manchester',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-1.9, 53.5],
    },
  },
  {
    id: 6,
    slug: 'celtic-sea-flow-acceleration',
    name: 'Celtic Sea Floating Offshore Wind Hub',
    category: 'Floating Offshore Wind (FLOW)',
    technology: 'Deepwater Port Infrastructure & FLOW Assembly',
    location_name: 'Port Talbot & Pembroke Dock',
    region: 'South Wales',
    lat: 51.58,
    lng: -3.78,
    investment_gbe: 260,
    capital_mobilised: 920,
    capacity_mw: 4500,
    jobs_created: 2800,
    annual_bill_savings: 7800,
    co2_abatement_tons: 420000,
    status: 'development',
    summary:
      'Backing South Wales deepwater ports to become Britain’s premier assembly and deployment hub for 4.5GW of floating wind across the Celtic Sea.',
    details:
      'Port Talbot will be transformed into a heavy-lift manufacturing and integration port capable of marshaling 15MW+ floating wind turbines for Crown Estate Celtic Sea leasing rounds, establishing enduring industrial supply chains across Wales.',
    partner_orgs: [
      'Associated British Ports (ABP)',
      'Welsh Government',
      'The Crown Estate',
      'Celtic Offshore Wind Alliance',
    ],
    media_url: '/media/images/port-talbot-celtic-sea-flow.jpg',
    media_gallery: [
      {
        url: '/media/images/port-talbot-celtic-sea-flow.jpg',
        type: 'image',
        title: 'Port Talbot Industrial Deepwater FLOW Harbour',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-3.78, 51.58],
    },
  },
  {
    id: 7,
    slug: 'orkney-marine-wind-hub',
    name: 'Orkney Clean Energy & Marine Hub',
    category: 'Marine Energy & Community Power',
    technology: 'Tidal Stream, Wave Energy (EMEC) & Island Microgrids',
    location_name: 'Stromness & Scapa Flow, Orkney',
    region: 'Highlands & Islands',
    lat: 58.96,
    lng: -3.29,
    investment_gbe: 160,
    capital_mobilised: 520,
    capacity_mw: 120,
    jobs_created: 650,
    annual_bill_savings: 3400,
    co2_abatement_tons: 140000,
    status: 'operational',
    summary:
      'Partnering with the European Marine Energy Centre (EMEC) and island community trusts to commercialise tidal and wave energy arrays backed by subsea transmission links.',
    details:
      'CEO Dan McGrail visited Orkney to review tidal stream development with Neil Kermode at EMEC, meet community trusts generating surplus clean power, and inspect the SSEN Transmission subsea cable project unlocking island electricity exports to the national grid.',
    partner_orgs: [
      'European Marine Energy Centre (EMEC)',
      'Orkney Islands Council',
      'SSEN Transmission',
      'Community Energy Scotland',
    ],
    media_url: '/media/videos/orkney-emec-neil-kermode.mp4',
    video_url: '/media/videos/orkney-emec-neil-kermode.mp4',
    media_gallery: [
      {
        url: '/media/videos/orkney-emec-neil-kermode.mp4',
        type: 'video',
        title: 'Dan McGrail & Neil Kermode at EMEC, Orkney',
      },
      {
        url: '/media/videos/orkney-ssen-interconnector.mp4',
        type: 'video',
        title: 'SSEN Transmission Orkney Subsea Interconnector',
      },
      {
        url: '/media/videos/orkney-dan-beach-ptc.mp4',
        type: 'video',
        title: 'Dan McGrail on Island Energy Transition',
      },
      {
        url: '/media/videos/orkney-stakeholder-contributions.mp4',
        type: 'video',
        title: 'Orkney Community Leaders & Energy Stakeholders',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-3.29, 58.96],
    },
  },
  {
    id: 8,
    slug: 'cromarty-firth-supply-chain',
    name: 'Cromarty Firth Offshore Wind Hub & Green Freeport',
    category: 'Supply Chain & Manufacturing',
    technology: 'Port of Nigg, Kishorn Drydock & Subsea HVDC Cables',
    location_name: 'Invergordon & Port of Nigg, Cromarty Firth',
    region: 'Scottish Highlands',
    lat: 57.69,
    lng: -4.01,
    investment_gbe: 220,
    capital_mobilised: 850,
    capacity_mw: 0,
    jobs_created: 1800,
    annual_bill_savings: 4500,
    co2_abatement_tons: 280000,
    status: 'in-construction',
    summary:
      'Backing major Scottish Highland industrial ports, Kishorn drydock, and Sumitomo subsea cable manufacturing to anchor domestic offshore wind fabrication.',
    details:
      'Great British Energy is backing the Inverness and Cromarty Firth Green Freeport, facilitating heavy-lift quayside marshalling at the Port of Nigg and high-voltage transmission cable production at Sumitomo’s state-of-the-art Highland factory.',
    partner_orgs: [
      'Port of Cromarty Firth',
      'Global Energy Group (Nigg)',
      'Sumitomo Electric Industries',
      'Highlands and Islands Enterprise',
    ],
    media_url: '/media/videos/gbe-cromarty-firth-visit.mp4',
    video_url: '/media/videos/gbe-cromarty-firth-visit.mp4',
    media_gallery: [
      {
        url: '/media/videos/gbe-cromarty-firth-visit.mp4',
        type: 'video',
        title: 'Great British Energy Leadership Cromarty Firth Port Tour',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-4.01, 57.69],
    },
  },
  {
    id: 9,
    slug: 'morlais-tidal-array',
    name: 'Morlais Tidal Demonstration Array',
    category: 'Marine, Wave & Tidal',
    technology: '240MW Tidal Stream Turbine Array (Menter Môn)',
    location_name: 'Holy Island, Anglesey',
    region: 'North Wales',
    lat: 53.3,
    lng: -4.63,
    investment_gbe: 110,
    capital_mobilised: 380,
    capacity_mw: 240,
    jobs_created: 520,
    annual_bill_savings: 2800,
    co2_abatement_tons: 130000,
    status: 'in-construction',
    summary:
      'Community-driven tidal stream development off Anglesey providing grid connection and infrastructure for multiple commercial tidal turbine developers.',
    details:
      'GB Energy Chair Juergen Maier met with the Menter Môn Morlais team on Holy Island to inspect the onshore substation and subsea tidal seabed array that will generate clean, predictable power for over 180,000 homes.',
    partner_orgs: [
      'Menter Môn Morlais Ltd',
      'Isle of Anglesey County Council',
      'Welsh Government',
      'Marine Energy Wales',
    ],
    media_url: '/media/images/morlais-tidal-juergen-maier.jpg',
    media_gallery: [
      {
        url: '/media/images/morlais-tidal-juergen-maier.jpg',
        type: 'image',
        title: 'Juergen Maier with Morlais Tidal Energy Team, Holy Island',
      },
      {
        url: '/media/images/marine-energy-council-taskforce.png',
        type: 'image',
        title: 'Marine Energy Taskforce Meeting, Edinburgh',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-4.63, 53.3],
    },
  },
  {
    id: 10,
    slug: 'aberdeenshire-community-wind',
    name: 'Aberdeenshire Community Eco-Wind Hubs',
    category: 'Local Power Plan',
    technology: 'Community-Owned Wind Turbines (Udny & Huntly Trusts)',
    location_name: 'Tillymaud & Huntly, Aberdeenshire',
    region: 'North East Scotland',
    lat: 57.38,
    lng: -2.45,
    investment_gbe: 45,
    capital_mobilised: 110,
    capacity_mw: 25,
    jobs_created: 140,
    annual_bill_savings: 1600,
    co2_abatement_tons: 55000,
    status: 'operational',
    summary:
      'Pioneering community-owned wind power generating local clean electricity and returning 100% of net profits back into local community facilities.',
    details:
      'Visits by CEO Dan McGrail to the Udny Community Trust’s Tillymaud wind turbine and Chair Juergen Maier to the Huntly Development Trust highlight how GBE’s Local Power Plan scales local ownership of energy generation.',
    partner_orgs: [
      'Udny Community Trust',
      'Huntly Development Trust',
      'Aberdeenshire Council',
      'Community Energy Scotland',
    ],
    media_url: '/media/videos/aberdeen-udny-community-wind.mp4',
    video_url: '/media/videos/aberdeen-udny-community-wind.mp4',
    media_gallery: [
      {
        url: '/media/videos/aberdeen-udny-community-wind.mp4',
        type: 'video',
        title: 'Dan McGrail at Udny Community Trust Wind Turbine',
      },
      {
        url: '/media/videos/huntly-community-wind-juergen.mp4',
        type: 'video',
        title: 'Juergen Maier at Huntly Community Trust Eco-Wind',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-2.45, 57.38],
    },
  },
  {
    id: 11,
    slug: 'verlume-flowic-aberdeen',
    name: 'Aberdeen Clean Tech & Subsea Innovation',
    category: 'Battery Storage & Offshore Wind Tech',
    technology: 'Subsea Halo Battery Systems & Dynamic Cable Testing',
    location_name: 'Dyce & Altens, Aberdeen',
    region: 'North East Scotland',
    lat: 57.2,
    lng: -2.18,
    investment_gbe: 75,
    capital_mobilised: 210,
    capacity_mw: 35,
    jobs_created: 380,
    annual_bill_savings: 1900,
    co2_abatement_tons: 42000,
    status: 'operational',
    summary:
      'Supporting cutting-edge Aberdeen engineering innovators: Verlume underwater battery storage and the National Floating Wind Innovation Centre (FLOWIC).',
    details:
      'Dan McGrail inspected Verlume’s Halo subsea battery storage technology while Juergen Maier toured FLOWIC at Altens, validating dynamic mooring systems and subsea electrical architectures that unlock reliable deepwater wind farms.',
    partner_orgs: [
      'Verlume Ltd',
      'ORE Catapult (FLOWIC)',
      'Energy Transition Zone (ETZ Ltd)',
      'Scottish Enterprise',
    ],
    media_url: '/media/videos/verlume-subsea-battery.mp4',
    video_url: '/media/videos/verlume-subsea-battery.mp4',
    media_gallery: [
      {
        url: '/media/videos/verlume-subsea-battery.mp4',
        type: 'video',
        title: 'Dan McGrail at Verlume Subsea Battery Testing Facility',
      },
      {
        url: '/media/images/flowic-national-floating-wind.jpg',
        type: 'image',
        title: 'Juergen Maier at National Floating Wind Innovation Centre (FLOWIC)',
      },
      {
        url: '/media/videos/nescol-skills-transition-juergen.mp4',
        type: 'video',
        title: 'Juergen Maier at NESCol Energy Transition Skills Hub',
      },
    ],
    is_featured: 1,
    geometry: {
      type: 'Point',
      coordinates: [-2.18, 57.2],
    },
  },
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
    description:
      'Statutory capital allocation to direct equity co-investments and clean energy infrastructure.',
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
    description:
      'Crowding in private institutional and sovereign investment at a 3:1 co-investment ratio.',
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
    description:
      'Direct, supply-chain, and regional transition employment across Scotland, Wales, and England.',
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
    description: 'Zero-carbon electricity generation target across Great Britain by 2030.',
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
    description:
      'Rooftop solar and battery installations across schools, NHS hospitals, and public facilities.',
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
    description:
      'Commercial scale deployment of floating offshore wind and green electrolytic hydrogen.',
  },
];

export const FALLBACK_GBE_VERTICALS: GbeVertical[] = [
  {
    id: 17,
    slug: 'floating-offshore-wind',
    title: 'Floating Offshore Wind (FLOW)',
    subtitle: 'Unlocking deep-water clean energy across Scottish and Celtic seas',
    icon: 'wind',
    summary:
      'Great British Energy is co-investing in deep-water floating substructures, commercial port infrastructure, and industrial fabrication pipelines to position the UK as a global exporter of floating wind engineering.',
    key_technologies: [
      'Semi-submersible platforms',
      'Tension-leg buoys',
      'Dynamic subsea cables',
      'Heavy-lift port assembly',
    ],
    target_impact: '5GW+ pipeline by 2030, reducing levelised energy cost by 45%.',
    image_url: '/media/images/stiesdal-tetra-sub-pentland.jpg',
    created_at: '2026-08-31 23:16:17',
  },
  {
    id: 18,
    slug: 'green-hydrogen',
    title: 'Green Hydrogen & Industrial Fuel Switching',
    subtitle: 'Decarbonising heavy industry, freight transport, and long-duration storage',
    icon: 'zap',
    summary:
      'Backing domestic electrolyser manufacturing and industrial hydrogen clusters in Yorkshire, Humberside, Teesside, and South Wales to replace fossil fuels in high-temperature manufacturing.',
    key_technologies: [
      'Proton Exchange Membrane (PEM)',
      'Alkaline Electrolysers',
      'Salt Cavern Hydrogen Storage',
      'Fuel-Switching Burners',
    ],
    target_impact: '500MW+ manufacturing capacity and 340,000 tonnes annual CO2 abatement.',
    image_url: '/media/images/flowic-national-floating-wind.jpg',
    created_at: '2026-08-31 23:16:17',
  },
  {
    id: 19,
    slug: 'public-estate-solar',
    title: 'Solar on Schools, Hospitals & Community Hubs',
    subtitle: 'Direct taxpayer bill savings and local clean power resilience',
    icon: 'sun',
    summary:
      'Equipping public buildings with modern solar photovoltaic arrays, hybrid solar thermal collectors, and battery microgrids to protect public institutions from volatile global gas price shocks.',
    key_technologies: [
      'Rooftop Solar PV',
      'Virtu PVT Hybrid Solar Thermal',
      'BTM Battery Storage',
      'Smart Energy Management',
    ],
    target_impact:
      '1,000+ public buildings by 2028 with £35M+ annual bill savings for public services.',
    image_url: '/media/images/solar-schools-benchill-primary.jpg',
    created_at: '2026-08-31 23:16:17',
  },
  {
    id: 20,
    slug: 'aberdeen-energy-transition',
    title: 'Aberdeen & Regional Energy Transition Hub',
    subtitle: 'Leveraging world-class subsea engineering skills for clean energy leadership',
    icon: 'anchor',
    summary:
      'Anchored at GBE Headquarters in Aberdeen, transferring tens of thousands of skilled North Sea oil & gas workers and engineering companies into offshore wind, hydrogen, and carbon storage projects.',
    key_technologies: [
      'Subsea robotics & inspection',
      'Harbour electrification',
      'High-voltage grid links',
      'Skills transition passports',
    ],
    target_impact: '100,000 high-quality British jobs supported across regional supply chains.',
    image_url: '/media/images/gbe-hq-marischal-square.jpg',
    created_at: '2026-08-31 23:16:17',
  },
];

export const FALLBACK_GBE_PARTNERSHIPS: GbePartnership[] = [
  {
    id: 1,
    name: 'The Crown Estate & Crown Estate Scotland',
    type: 'government',
    role: 'Seabed Leasing & Offshore Co-investment Partner',
    description:
      'Collaborating on seabed rights, accelerated offshore wind leasing rounds, and supply chain investment frameworks.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/The_Crown_Estate_logo.svg',
  },
  {
    id: 2,
    name: 'Robert Gordon University (RGU)',
    type: 'academic',
    role: 'Digital Innovation & Energy Transition Academic Partner',
    description:
      'Leading digital interactive showcases, data analysis, and technical innovation at GBE Aberdeen HQ.',
    logo_url: 'https://upload.wikimedia.org/wikipedia/en/3/3d/Robert_Gordon_University_logo.svg',
  },
  {
    id: 3,
    name: 'Great British Nuclear',
    type: 'government',
    role: 'Small Modular Reactor (SMR) & Clean Baseload Partner',
    description:
      'Coordinating low-carbon baseload electricity strategies and nuclear supply chain development.',
    logo_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
  },
  {
    id: 4,
    name: 'National Wealth Fund (NWF)',
    type: 'government',
    role: 'Institutional Co-investment Partner',
    description:
      'Unlocking private pension and institutional capital to multiply public investment impact by 3:1.',
    logo_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
  },
  {
    id: 5,
    name: 'Scottish Enterprise & Highlands & Islands Enterprise',
    type: 'regional',
    role: 'Regional Economic & Port Infrastructure Partner',
    description:
      'Upgrading Scottish deepwater ports, supply chain factories, and regional workforce retraining hubs.',
    logo_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
  },
  {
    id: 6,
    name: 'Scottish National Investment Bank (SNIB)',
    type: 'investment',
    role: 'Regional Co-investment & Development Bank Partner',
    description:
      'Deploying patient public capital alongside GBE and the National Wealth Fund into commercial-scale clean energy projects, including the Pentland Floating Offshore Wind Farm.',
    logo_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
  },
  {
    id: 7,
    name: 'National Energy System Operator (NESO)',
    type: 'system',
    role: 'Strategic Grid & Clean Power 2030 System Planner',
    description:
      'The publicly owned independent system planner mapping the Strategic Spatial Energy Plan (SSEP) and accelerating grid connections to achieve Clean Power by 2030.',
    logo_url:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Crown_Copyright_crest.svg/240px-Crown_Copyright_crest.svg.png',
  },
];

/**
 * Helper to resolve media thumbnails.
 * If mediaUrl is an MP4/WebM video, returns its pre-generated thumbnail image.
 */
export function getVideoThumbnail(mediaUrl?: string): string {
  if (!mediaUrl) return '';
  if (mediaUrl.includes('unsplash.com')) {
    return `${base}/media/images/gbe-hq-marischal-square.jpg`;
  }
  if (!mediaUrl.endsWith('.mp4') && !mediaUrl.endsWith('.webm')) {
    if (mediaUrl.startsWith('/') && !mediaUrl.startsWith(`${base}/`)) {
      return `${base}${mediaUrl}`;
    }
    return mediaUrl;
  }
  const filename =
    mediaUrl
      .split('/')
      .pop()
      ?.replace(/\.(mp4|webm)$/, '') || '';
  return `${base}/media/thumbnails/${filename}.jpg`;
}

/**
 * Resolves video URLs based on deployment environment:
 * - On localhost / local network (e.g. Android 43" touchscreen display): serves the original master video.
 * - On a hosted website: automatically serves the web-compressed version from /media/videos/web/.
 */
export function resolveVideoUrl(mediaUrl?: string): string {
  if (!mediaUrl) return '';
  if (
    mediaUrl.startsWith('http://') ||
    mediaUrl.startsWith('https://') ||
    mediaUrl.startsWith('data:') ||
    mediaUrl.startsWith('blob:')
  ) {
    return mediaUrl;
  }

  const clean = mediaUrl.startsWith('/') ? mediaUrl : `/${mediaUrl}`;

  if (browser && typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    const isLocal =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '' ||
      hostname.endsWith('.local') ||
      hostname.startsWith('192.168.') ||
      hostname.startsWith('10.') ||
      hostname.startsWith('172.');

    if (!isLocal && clean.startsWith('/media/videos/') && !clean.startsWith('/media/videos/web/')) {
      return `${base}${clean.replace('/media/videos/', '/media/videos/web/')}`;
    }
  }

  return `${base}${clean}`;
}
