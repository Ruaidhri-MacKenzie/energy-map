import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const gbeDataDir = path.join(rootDir, 'client', 'static', 'data', 'gbe');
const gbeProjectsPath = path.join(gbeDataDir, 'projects.json');
const gbeVerticalsPath = path.join(gbeDataDir, 'verticals.json');

// Update verticals.json
const verticals = JSON.parse(fs.readFileSync(gbeVerticalsPath, 'utf-8'));
for (const v of verticals) {
  if (v.slug === 'floating-offshore-wind') {
    v.image_url = '/media/images/stiesdal-tetra-sub-pentland.jpg';
  } else if (v.slug === 'green-hydrogen') {
    v.image_url = '/media/images/flowic-national-floating-wind.jpg';
  } else if (v.slug === 'public-estate-solar') {
    v.image_url = '/media/images/solar-schools-christ-the-king.jpg';
  } else if (v.slug === 'aberdeen-energy-transition') {
    v.image_url = '/media/images/gbe-hq-marischal-square.jpg';
  }
}
fs.writeFileSync(gbeVerticalsPath, JSON.stringify(verticals, null, 2), 'utf-8');
console.log('✓ Updated verticals.json with local media URLs');

// Update projects.json
const updatedProjects = [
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
      'Located at 1 Marischal Square in Aberdeen city centre. GBE HQ coordinates nationwide public-private investments, supply chain localisation, offshore wind leasing with The Crown Estate, and collaborative R&D with Scottish universities and colleges.',
    partner_orgs: [
      'Robert Gordon University',
      'Aberdeen City Council',
      'ETZ Ltd',
      'North East Scotland College',
    ],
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
    geometry: { type: 'Point', coordinates: [-2.0943, 57.1497] },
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
    capital_mobilised: 0.0,
    capacity_mw: 100.0,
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
    geometry: { type: 'Point', coordinates: [-3.765, 58.612] },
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
    investment_gbe: 40.0,
    capital_mobilised: 32.0,
    capacity_mw: 0.0,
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
    geometry: { type: 'Point', coordinates: [-1.415, 53.402] },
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
    capacity_mw: 0.0,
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
    geometry: { type: 'Point', coordinates: [-0.187, 51.113] },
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
    investment_gbe: 450.0,
    capital_mobilised: 850.0,
    capacity_mw: 350.0,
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
    media_url: '/media/images/solar-schools-christ-the-king.jpg',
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
        url: '/media/images/solar-schools-st-boniface-plymouth.png',
        type: 'image',
        title: 'St Boniface’s Catholic College Solar Array, Plymouth',
      },
      {
        url: '/media/images/solar-schools-christ-the-king.jpg',
        type: 'image',
        title: 'Christ the King RC Primary School, Manchester',
      },
      {
        url: '/media/images/solar-schools-benchill-primary.jpg',
        type: 'image',
        title: 'Benchill Primary School Rooftop Solar, Manchester',
      },
    ],
    is_featured: 1,
    geometry: { type: 'Point', coordinates: [-1.9, 53.5] },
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
    investment_gbe: 260.0,
    capital_mobilised: 920.0,
    capacity_mw: 4500.0,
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
    geometry: { type: 'Point', coordinates: [-3.78, 51.58] },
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
    investment_gbe: 160.0,
    capital_mobilised: 520.0,
    capacity_mw: 120.0,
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
    geometry: { type: 'Point', coordinates: [-3.29, 58.96] },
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
    investment_gbe: 220.0,
    capital_mobilised: 850.0,
    capacity_mw: 0.0,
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
    geometry: { type: 'Point', coordinates: [-4.01, 57.69] },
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
    investment_gbe: 110.0,
    capital_mobilised: 380.0,
    capacity_mw: 240.0,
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
    geometry: { type: 'Point', coordinates: [-4.63, 53.3] },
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
    investment_gbe: 45.0,
    capital_mobilised: 110.0,
    capacity_mw: 25.0,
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
    geometry: { type: 'Point', coordinates: [-2.45, 57.38] },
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
    investment_gbe: 75.0,
    capital_mobilised: 210.0,
    capacity_mw: 35.0,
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
    geometry: { type: 'Point', coordinates: [-2.18, 57.2] },
  },
];

// Write GeoJSON FeatureCollection to projects.json
const geojsonFeatures = updatedProjects.map((p) => ({
  type: 'Feature',
  id: p.id,
  geometry: p.geometry,
  properties: { ...p },
}));

const geojsonCollection = {
  type: 'FeatureCollection',
  features: geojsonFeatures,
};

fs.writeFileSync(gbeProjectsPath, JSON.stringify(geojsonCollection, null, 2), 'utf-8');
console.log(
  `✓ Saved ${updatedProjects.length} projects to ${path.relative(rootDir, gbeProjectsPath)}`
);
