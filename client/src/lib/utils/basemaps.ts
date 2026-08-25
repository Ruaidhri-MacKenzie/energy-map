export interface BasemapOption {
  id: string;
  name: string;
  description: string;
  url: string;
  attribution: string;
  maxZoom: number;
  maxNativeZoom?: number;
  subdomains?: string[];
  background: string;
  icon: string;
}

export const BASEMAPS: Record<string, BasemapOption> = {
  default: {
    id: 'default',
    name: 'Default (Auto)',
    description: 'Adapts to system color scheme (OSM Light / Carto Dark)',
    url: '', // Dynamic based on system theme
    attribution: '',
    maxZoom: 19,
    maxNativeZoom: 19,
    background: '#e5e3df',
    icon: 'auto'
  },
  osm: {
    id: 'osm',
    name: 'OpenStreetMap',
    description: 'Detailed roads, towns, and terrain features',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 19,
    maxNativeZoom: 19,
    subdomains: ['a', 'b', 'c', 'd'],
    background: '#e5e3df',
    icon: 'street'
  },
  satellite: {
    id: 'satellite',
    name: 'Satellite Aerial',
    description: 'High-resolution satellite imagery from space',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 19,
    maxNativeZoom: 18,
    background: '#1a2218',
    icon: 'satellite'
  },
  carto_light: {
    id: 'carto_light',
    name: 'Carto Positron',
    description: 'Light minimalist basemap for high-contrast data visualization',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 19,
    maxNativeZoom: 19,
    subdomains: ['a', 'b', 'c', 'd'],
    background: '#eaeaea',
    icon: 'light'
  },
  carto_dark: {
    id: 'carto_dark',
    name: 'Carto Dark Matter',
    description: 'Dark theme basemap highlighting illuminated energy assets',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 19,
    maxNativeZoom: 19,
    subdomains: ['a', 'b', 'c', 'd'],
    background: '#12161a',
    icon: 'dark'
  },
  topo: {
    id: 'topo',
    name: 'Topographic',
    description: 'Elevation contours and physical terrain relief',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Style: &copy; OpenTopoMap',
    maxZoom: 17,
    maxNativeZoom: 17,
    background: '#e0dfdb',
    icon: 'terrain'
  }
};

export const BASEMAP_LIST = Object.values(BASEMAPS);
