import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const gbeDataTsPath = path.join(rootDir, 'client', 'src', 'lib', 'utils', 'gbeData.ts');
const projectsJsonPath = path.join(rootDir, 'client', 'static', 'data', 'gbe', 'projects.json');
const verticalsJsonPath = path.join(rootDir, 'client', 'static', 'data', 'gbe', 'verticals.json');

const projectsData = JSON.parse(fs.readFileSync(projectsJsonPath, 'utf-8')).features.map(
  (f) => f.properties
);
const verticalsData = JSON.parse(fs.readFileSync(verticalsJsonPath, 'utf-8'));

const tsContent = `export interface GbeMediaItem {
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

export const FALLBACK_GBE_PROJECTS: GbeProject[] = ${JSON.stringify(projectsData, null, 2)};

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

export const FALLBACK_GBE_VERTICALS: GbeVertical[] = ${JSON.stringify(verticalsData, null, 2)};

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
`;

fs.writeFileSync(gbeDataTsPath, tsContent, 'utf-8');
console.log('✓ Updated client/src/lib/utils/gbeData.ts with new types and projects');
