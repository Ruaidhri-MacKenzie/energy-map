import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const sourceDir = path.join(rootDir, 'gbe-data');
const targetMediaDir = path.join(rootDir, 'client', 'static', 'media');
const targetVideosDir = path.join(targetMediaDir, 'videos');
const targetImagesDir = path.join(targetMediaDir, 'images');
const targetDataDir = path.join(rootDir, 'client', 'static', 'data', 'gbe');

fs.mkdirSync(targetVideosDir, { recursive: true });
fs.mkdirSync(targetImagesDir, { recursive: true });
fs.mkdirSync(targetDataDir, { recursive: true });

// Complete mapping of all 34 rows from "HQ digital display - comms content.xlsx"
const commsItems = [
  {
    id: 'orkney-emec-neil-kermode',
    location: 'Orkney',
    category: 'Community Wind & Marine Energy',
    itemType: 'Video - Community Wind',
    ref: 'GBE_Ork_6_cut1mp4',
    sourceFile: 'GBE_Ork_6_cut1mp4.mp4',
    targetFile: 'orkney-emec-neil-kermode.mp4',
    mediaType: 'video',
    title: 'European Marine Energy Centre Partnership',
    description:
      'Dan McGrail meeting with Neil Kermode from European Marine Energy Centre in Orkney, exploring tidal and wave energy integration.',
    speaker: 'Dan McGrail & Neil Kermode',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7470823890307604481',
    projectSlug: 'orkney-marine-wind-hub',
    featured: true,
  },
  {
    id: 'orkney-dan-beach-ptc',
    location: 'Orkney',
    category: 'Community Wind',
    itemType: 'Video - Community Wind',
    ref: 'GBE_Ork_8cut1',
    sourceFile: 'GBE_Ork_8cut1.mp4',
    targetFile: 'orkney-dan-beach-ptc.mp4',
    mediaType: 'video',
    title: 'Island Energy Transition & Local Power',
    description:
      'Dan McGrail piece to camera on the Orkney coast on community-owned energy and Scotland’s world-leading renewable resources.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7470031850414133248',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-ssen-interconnector',
    location: 'Orkney',
    category: 'Transmission & Interconnectors',
    itemType: 'Video - Interconnector',
    ref: 'GBE_Ork_7_cut1',
    sourceFile: 'GBE_Ork_7_cut1.mp4',
    targetFile: 'orkney-ssen-interconnector.mp4',
    mediaType: 'video',
    title: 'SSEN Transmission Interconnector',
    description:
      'Dan McGrail at SSEN Transmission reviewing the Orkney subsea transmission link unlocking gigawatts of renewable island power.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7467558448654733313',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-dan-coast-ptc',
    location: 'Orkney',
    category: 'Community Self-Reliance',
    itemType: 'Video - Community self reliance',
    ref: 'GBE_Ork_3_JB FIN',
    sourceFile: 'GBE_Ork_3_JB FIN.mp4',
    targetFile: 'orkney-dan-coast-ptc.mp4',
    mediaType: 'video',
    title: 'Community Self-Reliance in Orkney',
    description:
      'Dan McGrail piece to camera on how Orkney communities generate more clean electricity than they consume.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7466090123399565312',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-dan-broll',
    location: 'Orkney',
    category: 'B-roll',
    itemType: 'Video - B roll',
    ref: 'GBE_Ork_4_cut1_1',
    sourceFile: 'GBE_Ork_4_cut1_1.mp4',
    targetFile: 'orkney-dan-broll.mp4',
    mediaType: 'video',
    title: 'Orkney Renewable Infrastructure Footage',
    description:
      'Cinematic B-roll of Orkney wind turbines, coastal waters, and grid infrastructure.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7462806334435086337',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-community-self-reliance-broll',
    location: 'Orkney',
    category: 'Community Self-Reliance',
    itemType: 'Video - Community self reliance',
    ref: 'GBE_Ork_2._cut1mp4',
    sourceFile: 'GBE_Ork_2._cut1mp4.mp4',
    targetFile: 'orkney-community-self-reliance-broll.mp4',
    mediaType: 'video',
    title: 'Local Energy Autonomy & Storage',
    description:
      'Footage showcasing community battery storage and local microgrid resilience across the Orkney archipelago.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7459914272760885248',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-stakeholder-contributions',
    location: 'Orkney',
    category: 'Community Wind',
    itemType: 'Video - Community Wind',
    ref: 'GBE_Ork_10Contribs_1.15',
    sourceFile: 'GBE_Ork_10Contribs_1.15.mp4',
    targetFile: 'orkney-stakeholder-contributions.mp4',
    mediaType: 'video',
    title: 'Orkney Community Voices & Stakeholders',
    description:
      'Interviews with local island leaders and engineers on how community energy dividends fund local social services.',
    speaker: 'Orkney Stakeholders',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7472597500500189185',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'orkney-homegrown-clean-energy',
    location: 'Orkney',
    category: 'Clean Energy',
    itemType: 'Video - home grown clean energy',
    ref: 'GBE_Ork_5_cut1',
    sourceFile: 'GBE_Ork_5_cut1.mp4',
    targetFile: 'orkney-homegrown-clean-energy.mp4',
    mediaType: 'video',
    title: 'Homegrown British Clean Energy',
    description:
      'B-roll footage illustrating the UK’s homegrown wind and marine generation potential in northern waters.',
    speaker: 'Dan McGrail',
    linkedinUrl: '',
    projectSlug: 'orkney-marine-wind-hub',
  },
  {
    id: 'solar-schools-bradford-feversham',
    location: 'Bradford',
    category: 'Local Solar Rollout',
    itemType: 'Video - Local solar rollout',
    ref: 'GBE solar on schools edit(1)',
    sourceFile: 'GBE solar on schools edit_v1 (1).mp4',
    targetFile: 'solar-schools-bradford-feversham.mp4',
    mediaType: 'video',
    title: 'Solar on Schools: Feversham Primary Academy',
    description:
      'Helen Seagrave visits Feversham Primary Academy in Bradford to inspect the newly installed rooftop solar PV array and talk with students and teachers.',
    speaker: 'Helen Seagrave',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7465356175765716992',
    projectSlug: 'solar-schools-hospitals-national',
    featured: true,
  },
  {
    id: 'solar-schools-manchester-ladybarn',
    location: 'Manchester',
    category: 'Local Solar Rollout',
    itemType: 'Video - Local solar rollout',
    ref: 'Vid373_cut2',
    sourceFile: 'Vid373_cut2_v1.mp4',
    targetFile: 'solar-schools-manchester-ladybarn.mp4',
    mediaType: 'video',
    title: 'Solar on Schools: Ladybarn Primary School',
    description:
      'Dan McGrail visits Ladybarn Primary in Manchester celebrating rooftop solar installation lowering school operating costs.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7477695085309239296',
    projectSlug: 'solar-schools-hospitals-national',
    featured: true,
  },
  {
    id: 'solar-schools-st-boniface-plymouth',
    location: 'Plymouth',
    category: 'Local Solar Rollout',
    itemType: 'Photo - local solar rollout',
    ref: 'St Boniface',
    sourceFile: 'st boniface.png',
    targetFile: 'solar-schools-st-boniface-plymouth.png',
    mediaType: 'image',
    title: 'St Boniface’s Catholic College Solar Array',
    description:
      'Rooftop solar panel installation at St Boniface’s Catholic College in Plymouth, delivering clean power and bill reductions.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'solar-schools-hospitals-national',
  },
  {
    id: 'solar-schools-christ-the-king',
    location: 'Manchester',
    category: 'Local Solar Rollout',
    itemType: 'Photo - local solar rollout',
    ref: 'CTK_IMAGE_5154',
    sourceFile: 'CTK IMG_5154.jpeg',
    targetFile: 'solar-schools-christ-the-king.jpg',
    mediaType: 'image',
    title: 'Christ the King RC Primary School Solar',
    description:
      'Rooftop solar PV installation at Christ the King RC Primary School in Manchester.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'solar-schools-hospitals-national',
  },
  {
    id: 'solar-schools-benchill-primary',
    location: 'Manchester',
    category: 'Local Solar Rollout',
    itemType: 'Photo - local solar rollout',
    ref: 'IMG_5267',
    sourceFile: 'IMG_5267.jpeg',
    targetFile: 'solar-schools-benchill-primary.jpg',
    mediaType: 'image',
    title: 'Benchill Primary School Solar Generation',
    description:
      'Commercial rooftop solar installation at Benchill Primary School in Manchester generating clean local power.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'solar-schools-hospitals-national',
  },
  {
    id: 'ace-donside-strategy-launch',
    location: 'Aberdeen',
    category: 'Strategic Vision & Community Power',
    itemType: 'Video - Strategy Launch',
    ref: 'ACE Donside visit - 4 Dec 2025',
    sourceFile: 'ACE Donside visit - 4 Dec 2025.mp4',
    targetFile: 'ace-donside-strategy-launch.mp4',
    mediaType: 'video',
    title: 'GBE Strategy Launch at ACE Donside Hydro',
    description:
      'Dan McGrail visits Aberdeen Community Energy (ACE) Donside Community Hydro Scheme and meets Sinclair Laing.',
    speaker: 'Dan McGrail & Sinclair Laing',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7405154518323187713',
    projectSlug: 'gbe-hq-aberdeen',
    featured: true,
  },
  {
    id: 'aberdeen-udny-community-wind',
    location: 'Aberdeen',
    category: 'Community Wind',
    itemType: 'Video - Community Wind',
    ref: 'Aberdeen1_1 (1)',
    sourceFile: 'Aberdeen1_1_v1 (2).mp4',
    targetFile: 'aberdeen-udny-community-wind.mp4',
    mediaType: 'video',
    title: 'Udny Community Trust Wind Turbine Visit',
    description:
      'Dan McGrail meets the Udny Community Trust at Tillymaud wind turbine to discuss community energy ownership and local wealth building.',
    speaker: 'Dan McGrail & Udny Trust',
    linkedinUrl:
      'https://www.linkedin.com/posts/gbegovuk_our-ceo-dan-mcgrail-fei-visited-the-tillymaud-activity-7496099035855044608-GZLI?utm_source=share&utm_medium=member_desktop&rcm=ACoAABbpr68B1euS4QbVSTH-1mgPOZBCyhcj-LY',
    projectSlug: 'udny-community-wind',
    featured: true,
  },
  {
    id: 'verlume-subsea-battery',
    location: 'Aberdeen',
    category: 'Battery Storage & Subsea Innovation',
    itemType: 'Video - Battery',
    ref: 'Gbe334_Verlume_2_v2(2)',
    sourceFile: 'Gbe334_Verlume_2_v2 (2).mp4',
    targetFile: 'verlume-subsea-battery.mp4',
    mediaType: 'video',
    title: 'Verlume Subsea Battery Storage Facility',
    description:
      'Dan McGrail meets the Verlume engineering team in Aberdeen inspecting cutting-edge underwater battery systems for offshore wind.',
    speaker: 'Dan McGrail & Verlume Team',
    linkedinUrl: 'https://lnkd.in/p/eWKmmqgK',
    projectSlug: 'verlume-subsea-battery-storage',
    featured: true,
  },
  {
    id: 'stiesdal-tetra-sub-pentland',
    location: 'Caithness',
    category: 'Floating Offshore Wind',
    itemType: 'Photo of turbine to be used on Pentland Floating Offshore Wind project',
    ref: 'Stiesdal_FloatingOffshore_Park_Front_02[1]',
    sourceFile: 'Stiesdal_FloatingOffshore_Park_Front_02[1].jpg',
    targetFile: 'stiesdal-tetra-sub-pentland.jpg',
    mediaType: 'image',
    title: 'Stiesdal TetraSub Deep-Water Floating Turbine',
    description:
      'The industrialised modular TetraSub floating offshore wind turbine selected for the 100MW Pentland Floating Offshore Wind Farm off the Caithness coast.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'pentland-floating-wind',
    featured: true,
  },
  {
    id: 'naked-energy-rob-gilbert',
    location: 'Sussex',
    category: 'Solar Heat & Commercial Decarbonisation',
    itemType: 'Video - B-roll',
    ref: 'Naked Energy Investment',
    sourceFile: 'Naked Energy investment.mp4',
    targetFile: 'naked-energy-rob-gilbert.mp4',
    mediaType: 'video',
    title: 'Naked Energy High-Efficiency Solar Thermal',
    description:
      'Rob Gilbert visits Naked Energy’s facility in Sussex showcasing Virtu solar thermal collectors co-funded by Great British Energy.',
    speaker: 'Rob Gilbert',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7491026445079662592',
    projectSlug: 'naked-energy-solar-heat',
    featured: true,
  },
  {
    id: 'itm-power-dan-sheffield',
    location: 'Sheffield',
    category: 'Green Hydrogen Manufacturing',
    itemType: 'Video - Manufacturing',
    ref: 'FINAL_GBE_Dan_Sheffield(1)',
    sourceFile: 'FINAL_GBE_Dan_Sheffield (1).mp4',
    targetFile: 'itm-power-dan-sheffield.mp4',
    mediaType: 'video',
    title: 'ITM Power Hydrogen Gigafactory Tour',
    description:
      'Dan McGrail piece to camera inside ITM Power’s Bessemer Park gigafactory in Sheffield, demonstrating British PEM electrolysers scaling to 5GW capacity.',
    speaker: 'Dan McGrail',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7448287519558823936',
    projectSlug: 'itm-power-hydrogen',
    featured: true,
  },
  {
    id: 'gbe-cromarty-firth-visit',
    location: 'Cromarty Firth',
    category: 'Offshore Wind Supply Chain',
    itemType: 'Video - Supply Chain visit',
    ref: 'GBE Cromarty Firth visit',
    sourceFile: 'GBE Cromarty Firth visit_v4.mp4',
    targetFile: 'gbe-cromarty-firth-visit.mp4',
    mediaType: 'video',
    title: 'Cromarty Firth Green Freeport & Nigg Port',
    description:
      'Great British Energy leadership tour of Port of Nigg, Kishorn Drydock, and Sumitomo subsea cable factory in the Cromarty Firth.',
    speaker: 'GBE Leadership & Port Partners',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7432815844574859264',
    projectSlug: 'cromarty-firth-supply-chain',
    featured: true,
  },
  {
    id: 'flowic-national-floating-wind',
    location: 'Aberdeen',
    category: 'Floating Offshore Wind Innovation',
    itemType: 'Photo - Innovation',
    ref: 'FLOWIC',
    sourceFile: 'FLOWIC.jpg',
    targetFile: 'flowic-national-floating-wind.jpg',
    mediaType: 'image',
    title: 'National Floating Wind Innovation Centre (FLOWIC)',
    description:
      'GB Energy Chair Juergen Maier visits FLOWIC in Aberdeen, the UK’s premier testing facility for dynamic cables and mooring systems.',
    speaker: 'Juergen Maier',
    linkedinUrl: '',
    projectSlug: 'flowic-innovation-centre',
    featured: true,
  },
  {
    id: 'nescol-skills-transition-juergen',
    location: 'Aberdeen',
    category: 'Skills Transition & Youth Training',
    itemType: 'Video - skills transition',
    ref: 'Vid325-Jugenyouthtraining.1',
    sourceFile: 'Vid325-Jugenyouthtraining.1_v1.mp4',
    targetFile: 'nescol-skills-transition-juergen.mp4',
    mediaType: 'video',
    title: 'Energy Transition Skills Hub at NESCol',
    description:
      'Juergen Maier meets apprentices and students at the North East Scotland College Energy Transition Skills Hub.',
    speaker: 'Juergen Maier',
    linkedinUrl: 'https://lnkd.in/p/eZjgJsS3',
    projectSlug: 'nescol-skills-hub',
    featured: true,
  },
  {
    id: 'huntly-community-wind-juergen',
    location: 'Huntly',
    category: 'Community Wind',
    itemType: 'Video - Community Wind',
    ref: 'JugenEcocommunity_(2)_v2',
    sourceFile: 'JugenEcocommunity_(2)_v2.mp4',
    targetFile: 'huntly-community-wind-juergen.mp4',
    mediaType: 'video',
    title: 'Huntly Development Trust Eco-Community Wind',
    description:
      'Juergen Maier visits Huntly Community Trust to celebrate community-owned wind and local green energy revenue retention.',
    speaker: 'Juergen Maier',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7463160957863841792',
    projectSlug: 'huntly-community-wind',
    featured: true,
  },
  {
    id: 'gbe-hq-marischal-square',
    location: 'Aberdeen',
    category: 'Strategic Headquarters',
    itemType: 'Photo - HQ announcement',
    ref: 'ACC-00372',
    sourceFile: 'ACC-00372.JPG',
    targetFile: 'gbe-hq-marischal-square.jpg',
    mediaType: 'image',
    title: 'Great British Energy HQ: Marischal Square',
    description:
      'Official view of 1 Marischal Square in Aberdeen city centre, the national operational headquarters of Great British Energy.',
    speaker: '',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7442534979625996288',
    projectSlug: 'gbe-hq-aberdeen',
    featured: true,
  },
  {
    id: 'eeuk-glasgow-rob-gilbert',
    location: 'Glasgow conference',
    category: 'Industry Engagement',
    itemType: 'Photo - EEUK',
    ref: 'eeuk rob',
    sourceFile: 'eeuk rob.png',
    targetFile: 'eeuk-glasgow-rob-gilbert.png',
    mediaType: 'image',
    title: 'Energy Economics UK Conference Glasgow',
    description:
      'Rob Gilbert speaks at the Energy Economics UK conference in Glasgow on public-private co-investment structures.',
    speaker: 'Rob Gilbert',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7405199100003954689',
    projectSlug: 'gbe-hq-aberdeen',
  },
  {
    id: 'ballymacash-sports-academy-helen',
    location: 'Northern Ireland',
    category: 'Local Energy Plan',
    itemType: 'Photo - Local Energy',
    ref: '77723-helen-BSA',
    sourceFile: '77723-helen-BSA.jpg',
    targetFile: 'ballymacash-sports-academy-helen.jpg',
    mediaType: 'image',
    title: 'Ballymacash Community Sports Solar, Lisburn',
    description:
      'Helen Seagrave at Ballymacash Sports Academy in Lisburn, Northern Ireland, reviewing community solar microgrid implementation.',
    speaker: 'Helen Seagrave',
    linkedinUrl: '',
    projectSlug: 'northern-ireland-local-energy',
  },
  {
    id: 'drumlin-wind-energy-helen',
    location: 'Northern Ireland',
    category: 'Local Energy Plan',
    itemType: 'Photo - Local Energy',
    ref: '95354-HELEN-DRUMLIN',
    sourceFile: '95354-HELEN-DRUMLIN.jpg',
    targetFile: 'drumlin-wind-energy-helen.jpg',
    mediaType: 'image',
    title: 'Drumlin Wind Energy Co-op, Northern Ireland',
    description:
      'Helen Seagrave visiting Drumlin Wind Energy co-operative turbines empowering rural Northern Ireland communities.',
    speaker: 'Helen Seagrave',
    linkedinUrl: '',
    projectSlug: 'northern-ireland-local-energy',
  },
  {
    id: 'morlais-tidal-juergen-maier',
    location: 'Holy Island, Wales',
    category: 'Marine, Wave & Tidal',
    itemType: 'Photo - Community tidal',
    ref: 'menter-mon-morlais-photo-of-the-team-with-gb-energy-chair-juergen-maier',
    sourceFile: 'menter-mon-morlais-photo-of-the-team-with-gb-energy-chair-juergen-maier.jpg',
    targetFile: 'morlais-tidal-juergen-maier.jpg',
    mediaType: 'image',
    title: 'Morlais Tidal Energy Array, Anglesey',
    description:
      'GB Energy Chair Juergen Maier meeting the Menter Môn Morlais team on Holy Island, Anglesey, co-developing 240MW tidal stream infrastructure.',
    speaker: 'Juergen Maier & Morlais Team',
    linkedinUrl: '',
    projectSlug: 'morlais-tidal-array',
    featured: true,
  },
  {
    id: 'port-talbot-celtic-sea-flow',
    location: 'Port Talbot, Wales',
    category: 'Floating Offshore Wind',
    itemType: 'Photo - potential for FLOW',
    ref: 'port talbot',
    sourceFile: 'port talbot.jpg',
    targetFile: 'port-talbot-celtic-sea-flow.jpg',
    mediaType: 'image',
    title: 'Port Talbot Dedicated FLOW Port Hub',
    description:
      'Port Talbot industrial deepwater harbour, selected as the premier port hub for 4.5GW of floating wind across the Celtic Sea.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'celtic-sea-flow-acceleration',
    featured: true,
  },
  {
    id: 'marine-energy-council-taskforce',
    location: 'Edinburgh',
    category: 'Marine Energy Collaboration',
    itemType: 'Photo - collaboration',
    ref: 'marine energy council',
    sourceFile: 'marine energy council.png',
    targetFile: 'marine-energy-council-taskforce.png',
    mediaType: 'image',
    title: 'Marine Energy Taskforce Meeting, Edinburgh',
    description:
      'Juergen Maier joins the Marine Energy Taskforce in Edinburgh to accelerate British wave and tidal stream commercialisation.',
    speaker: 'Juergen Maier',
    linkedinUrl: '',
    projectSlug: 'morlais-tidal-array',
  },
  {
    id: 'gbe-recruitment-event',
    location: 'Aberdeen',
    category: 'Workforce & Jobs',
    itemType: 'Photo - GBE jobs',
    ref: 'GBE recruitment event (2)',
    sourceFile: 'GBE recruitment event (2).jpg',
    targetFile: 'gbe-recruitment-event.jpg',
    mediaType: 'image',
    title: 'Great British Energy Aberdeen Recruitment Day',
    description:
      'Hundreds of clean energy professionals attending Great British Energy’s inaugural recruitment event in Aberdeen.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'gbe-hq-aberdeen',
  },
  {
    id: 'techfest-wind-challenge',
    location: 'Aberdeen',
    category: 'Education & STEM',
    itemType: 'Photo - working with education',
    ref: 'techfest 1\ntechfest 2',
    sourceFile: 'techfest 1.jpg',
    targetFile: 'techfest-wind-challenge-1.jpg',
    additionalFiles: ['techfest-wind-challenge-2.jpg'],
    mediaType: 'image',
    title: 'TechFest STEM Wind Energy Challenge',
    description:
      'School pupils competing in the primary and secondary Wind Energy Challenge delivered by TechFest and supported by GBE.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'gbe-hq-aberdeen',
  },
  {
    id: 'gbe-aberdeen-half-marathon',
    location: 'Aberdeen',
    category: 'Social Responsibility',
    itemType: 'Video - social responsibility',
    ref: 'GBEEnergyHalfMarathon(2)',
    sourceFile: 'GBEnergyHalfMarathon (2).mp4',
    targetFile: 'gbe-aberdeen-half-marathon.mp4',
    mediaType: 'video',
    title: 'Great British Energy Aberdeen Half Marathon',
    description:
      'Highlights from the Aberdeen Half Marathon sponsored by Great British Energy, connecting with the north east community.',
    speaker: '',
    linkedinUrl: '',
    projectSlug: 'gbe-hq-aberdeen',
  },
  {
    id: 'gbe-1year-anniversary',
    location: 'Aberdeen',
    category: 'Anniversary & Milestone',
    itemType: 'Video - one year celebrations',
    ref: 'GBE_1year_16x9-anim-added',
    sourceFile: 'GBE_1year_16x9-anim-added.mp4',
    targetFile: 'gbe-1year-anniversary.mp4',
    mediaType: 'video',
    title: 'Great British Energy: Year One Milestones',
    description:
      'Celebrating one year of Great British Energy: establishing the Aberdeen HQ, co-funding gigawatts of clean power, and backing British communities.',
    speaker: 'GBE Milestones Montage',
    linkedinUrl: '',
    projectSlug: 'gbe-hq-aberdeen',
    featured: true,
  },
];

console.log('Copying media files to client/static/media...');

let copyCount = 0;
for (const item of commsItems) {
  const isVideo = item.mediaType === 'video';
  const targetDir = isVideo ? targetVideosDir : targetImagesDir;
  const srcPath = path.join(sourceDir, item.sourceFile);
  const dstPath = path.join(targetDir, item.targetFile);

  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, dstPath);
    copyCount++;
    console.log(
      `✓ Copied [${item.mediaType}] ${item.sourceFile} -> ${path.relative(rootDir, dstPath)}`
    );
  } else {
    console.error(`✗ Source not found: ${srcPath}`);
  }

  // Handle techfest additional photo
  if (item.id === 'techfest-wind-challenge') {
    const extraSrc = path.join(sourceDir, 'techfest 2.jpg');
    const extraDst = path.join(targetImagesDir, 'techfest-wind-challenge-2.jpg');
    if (fs.existsSync(extraSrc)) {
      fs.copyFileSync(extraSrc, extraDst);
      copyCount++;
      console.log(`✓ Copied [image] techfest 2.jpg -> ${path.relative(rootDir, extraDst)}`);
    }
  }
}

// Generate enriched comms.json with client URLs
const outputComms = commsItems.map((item) => {
  const isVideo = item.mediaType === 'video';
  const relativeUrl = `/media/${isVideo ? 'videos' : 'images'}/${item.targetFile}`;
  return {
    id: item.id,
    location: item.location,
    category: item.category,
    itemType: item.itemType,
    title: item.title,
    description: item.description,
    speaker: item.speaker,
    mediaType: item.mediaType,
    mediaUrl: relativeUrl,
    linkedinUrl: item.linkedinUrl,
    projectSlug: item.projectSlug,
    featured: !!item.featured,
  };
});

const commsJsonPath = path.join(targetDataDir, 'comms.json');
fs.writeFileSync(commsJsonPath, JSON.stringify(outputComms, null, 2), 'utf-8');
console.log(
  `✓ Saved ${outputComms.length} comms items to ${path.relative(rootDir, commsJsonPath)}`
);
console.log(`Media migration finished. ${copyCount} files processed.`);
